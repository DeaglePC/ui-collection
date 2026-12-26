import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const items = JSON.parse(readFileSync(join(root, "src/data/items.json"), "utf8"));

const EXTRA_SOURCES = ["mekai", "crucible", "cuekit", "voiceorbs"];

function posix(p) {
  return p.split("\\").join("/");
}

function relImport(fromFile, target) {
  const fromDir = posix(dirname(fromFile));
  let rel = posix(relative(fromDir, target));
  if (!rel.startsWith(".")) rel = `./${rel}`;
  return rel;
}

function exportName(source) {
  const fnMatch = [...source.matchAll(/export\s+(?:default\s+)?function\s+([A-Z][A-Za-z0-9]*)/g)].map((m) => m[1]);
  if (fnMatch.length) return { name: fnMatch[0], isDefault: new RegExp(`export\\s+default\\s+function\\s+${fnMatch[0]}\\b`).test(source) };
  const constMatch = [...source.matchAll(/export\s+const\s+([A-Z][A-Za-z0-9]*)\s*=/g)]
    .map((m) => m[1])
    .filter((n) => /[a-z]/.test(n));
  if (constMatch.length) return { name: constMatch[0], isDefault: false };
  if (/export\s+default\s+/.test(source)) return { name: "Mounted", isDefault: true };
  return { name: "", isDefault: false };
}

function stageHtml(id) {
  return `<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${id}</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/${id}-src/stage.tsx"></script>
  </body>
</html>
`;
}

function stageCss(id) {
  const extraTheme = id === "mekai" ? `@import "../src/vendor/mekai/theme.css";\n` : "";
  return `@import "tailwindcss" source(none);
@source "./components";
@source "./mounts";
@source "./shims";
${extraTheme}
:root {
  color-scheme: dark;
  --background: #0c0b09;
  --foreground: #f4efe6;
  --muted: #1b1814;
  --muted-foreground: #9a9186;
  --border: rgba(244, 239, 230, 0.14);
  --primary: #e08a45;
  --primary-foreground: #140f0a;
  --accent: #24201b;
  --accent-foreground: #f4efe6;
  --card: #14120f;
  --card-foreground: #f4efe6;
}
html, body, #root { margin: 0; width: 100%; min-height: 100%; background: var(--background); color: var(--foreground); font-family: "Noto Sans SC", ui-sans-serif, system-ui, sans-serif; }
.stage { min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 28px 20px; box-sizing: border-box; position: relative; overflow: hidden; }
.stage > * { max-width: 100%; }
.stage-bg { position: relative; width: 100%; min-height: 100vh; display: flex; align-items: center; justify-content: center; }
.stage-error { margin: 0; padding: 24px; font: 14px/1.6 ui-sans-serif, sans-serif; color: #c9c2b6; }
`;
}

function stageTsx(id) {
  return `import { Component, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./stage.css";

const loaders = import.meta.glob("./mounts/*.tsx");

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-${id}="error">这个组件没有跑起来：{this.state.error.message}</p>;
    }
    return this.props.children;
  }
}

function setupFit(fit: boolean) {
  if (!fit) return;
  const style = document.createElement("style");
  style.textContent = "html,body,#root{overflow:hidden!important;height:100%!important;scrollbar-width:none!important}.stage{min-height:100vh!important;padding:12px 14px!important}";
  document.head.appendChild(style);
  const rescale = () => {
    const body = document.body;
    const stage = document.querySelector<HTMLElement>(".stage");
    if (!body || !stage) return;
    body.style.zoom = "1";
    const vw = window.innerWidth || 1;
    const vh = window.innerHeight || 1;
    const sw = Math.max(stage.scrollWidth, body.scrollWidth, 1);
    const sh = Math.max(stage.scrollHeight, body.scrollHeight, 1);
    const scale = Math.max(0.42, Math.min(1, vw / sw, vh / sh));
    if (scale < 0.99) body.style.zoom = scale.toFixed(3);
  };
  window.addEventListener("resize", rescale);
  setTimeout(() => { rescale(); requestAnimationFrame(rescale); setTimeout(rescale, 240); }, 40);
}

async function boot() {
  const rootEl = document.getElementById("root");
  if (!rootEl) return;
  const sp = new URLSearchParams(location.search);
  const name = sp.get("name") || "";
  setupFit(sp.get("fit") === "1");
  enableStageEn(rootEl);
  const load = loaders[\`./mounts/\${name}.tsx\`];
  if (!name || !load) {
    createRoot(rootEl).render(<p className="stage-error" data-${id}="error">没有找到「{name || "未命名"}」的预览。</p>);
    return;
  }
  try {
    const mod = (await load()) as { default: () => ReactNode };
    const Mount = mod.default;
    createRoot(rootEl).render(
      <Boundary>
        <div data-${id}="ok" style={{ minHeight: "100%", width: "100%" }}><Mount /></div>
      </Boundary>,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "未知错误";
    createRoot(rootEl).render(<p className="stage-error" data-${id}="error">这个组件没有跑起来：{message}</p>);
  }
}

void boot();
`;
}

// Shared shims
const UTILS_SHIM = `import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
`;

const LENIS_SHIM = `export default class Lenis {
  constructor(_opts?: Record<string, unknown>) {}
  raf(_time: number) {}
  on(_ev: string, _fn: (...a: unknown[]) => void) {}
  destroy() {}
}
`;

const NEXT_DYNAMIC_SHIM = `import { lazy, Suspense, type ComponentType } from "react";
export default function dynamic<P extends object>(
  loader: () => Promise<{ default: ComponentType<P> } | ComponentType<P>>,
  _opts?: Record<string, unknown>,
) {
  const Lazy = lazy(async () => {
    const mod = await loader();
    return "default" in mod ? mod : { default: mod };
  });
  return function DynamicComponent(props: P) {
    return (
      <Suspense fallback={null}>
        <Lazy {...props} />
      </Suspense>
    );
  };
}
`;

const PAPER_SHADERS_SHIM = `import { useEffect, useRef, type CSSProperties } from "react";

interface ShaderShimProps {
  colors?: string[];
  colorBack?: string;
  colorFront?: string;
  speed?: number;
  style?: CSSProperties;
  className?: string;
  width?: number | string;
  height?: number | string;
  [key: string]: unknown;
}

function AnimatedOrbShader({
  variant,
  colors = ["#e08a45", "#f0c37a", "#5b6eff", "#14120f"],
  colorBack = "#0a0908",
  colorFront = "#f0c37a",
  speed = 1,
  style,
  className = "",
}: ShaderShimProps & { variant: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    const t0 = performance.now();
    const palette = colors && colors.length ? colors : [colorFront, "#e08a45", "#5b6eff", colorBack];

    const render = (now: number) => {
      const w = canvas.width = Math.max(1, canvas.clientWidth || 240);
      const h = canvas.height = Math.max(1, canvas.clientHeight || 240);
      const t = ((now - t0) / 1000) * Math.max(0.25, Number(speed) || 1);

      ctx.fillStyle = colorBack || "#0a0908";
      ctx.fillRect(0, 0, w, h);

      if (variant === "dither" || variant === "dot") {
        const step = variant === "dot" ? 14 : 8;
        for (let y = step / 2; y < h; y += step) {
          for (let x = step / 2; x < w; x += step) {
            const nx = (x - w / 2) / (w * 0.45);
            const ny = (y - h / 2) / (h * 0.45);
            const d = Math.hypot(nx, ny);
            const wave = Math.sin(d * 5.2 - t * 2.2 + Math.atan2(ny, nx) * 2) * 0.5 + 0.5;
            const r = Math.max(0.5, (1 - d * 0.65) * wave * (step * 0.42));
            if (r > 0.6) {
              ctx.fillStyle = palette[Math.floor(wave * (palette.length - 1)) % palette.length];
              ctx.globalAlpha = Math.max(0.15, Math.min(0.95, 1 - d * 0.7));
              ctx.beginPath();
              ctx.arc(x, y, r, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
        ctx.globalAlpha = 1;
      } else {
        for (let i = 0; i < Math.min(palette.length, 4); i++) {
          const angle = t * (0.6 + i * 0.25) + i * 1.9;
          const cx = w * 0.5 + Math.cos(angle) * w * 0.22;
          const cy = h * 0.5 + Math.sin(angle * 0.85) * h * 0.22;
          const rad = Math.min(w, h) * (0.48 + 0.1 * Math.sin(t + i));
          const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
          g.addColorStop(0, palette[i]);
          g.addColorStop(1, "transparent");
          ctx.globalCompositeOperation = i === 0 ? "source-over" : "screen";
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        }
        ctx.globalCompositeOperation = "source-over";
      }
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [variant, colorBack, colorFront, speed, JSON.stringify(colors)]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ width: "100%", height: "100%", display: "block", ...style }}
    />
  );
}

export const Dithering = (p: ShaderShimProps) => <AnimatedOrbShader variant="dither" {...p} />;
export const DotOrbit = (p: ShaderShimProps) => <AnimatedOrbShader variant="dot" {...p} />;
export const GrainGradient = (p: ShaderShimProps) => <AnimatedOrbShader variant="grain" {...p} />;
export const LiquidMetal = (p: ShaderShimProps) => <AnimatedOrbShader variant="metal" {...p} />;
export const MeshGradient = (p: ShaderShimProps) => <AnimatedOrbShader variant="mesh" {...p} />;
export const StaticRadialGradient = (p: ShaderShimProps) => <AnimatedOrbShader variant="radial" {...p} />;
`;

// Build sample props tailored to each component signature
// These demos need structured data, named slots or element refs. Supplying
// generic "items"/"lines" props to them breaks their public component API.
const previewBodies = {
  "mekai-typewriter": '<Typewriter phrases={["设计", "工程", "源集 · 实时预览"]} className="text-3xl font-semibold" />',
  "mekai-avatar-stack": '<AvatarStack size={56} people={[{name:"林夏"}, {name:"周宁"}, {name:"阿禾"}, {name:"Mika"}, {name:"Rio"}]} />',
  "mekai-before-after": '<BeforeAfter className="w-full max-w-lg" before={{src:"./previews/fx-a.svg", label:"调整前"}} after={{src:"./previews/fx-b.svg", label:"调整后"}} />',
  "mekai-highlighter-text": '<HighlighterText text="设计 让操作更清晰" highlight={["设计"]} className="text-2xl" />',
  "mekai-logo-marquee": '<LogoMarquee items={["Mekai", "Yuanji", "Arc", "Peel", "Radiant"]} className="w-full text-2xl font-semibold" />',
  "mekai-orbit": '<Orbit center="UI" rings={[{radius:82, speed:16, items:[{icon:"☼", label:"设计"}, {icon:"◈", label:"工程"}, {icon:"✦", label:"动效"}]}]} />',
  "cue-tabs-pill": '<PillTabs tabs={["概览", "参数", "日志"]} />',
  "crucible-semaphore": '<Semaphore segments={Array.from({length: 36}, (_, i) => ({status: i === 12 ? "incident" : i % 13 === 9 ? "degraded" : "operational"}))} />',
  "crucible-placard": '<Placard content="源集 · 实时预览"><button className="rounded-xl border border-white/25 px-5 py-3">悬停查看提示</button></Placard>',
  "crucible-telegraph": '<Telegraph title="~/yuanji" lines={[{kind:"command",content:"npm run build"}, {kind:"output",content:"构建完成"}, {kind:"output",content:"预览已经可以打开。"}]} className="w-full max-w-md" />',
  "crucible-conduit": `<div ref={box} className="relative flex w-full max-w-md items-center justify-between p-5">
        <span ref={from} className="rounded-lg border border-white/30 bg-black p-4">A</span>
        <Conduit containerRef={box} fromRef={from} toRef={to} />
        <span ref={to} className="rounded-lg border border-white/30 bg-black p-4">B</span>
      </div>`,
};

function buildPropsExpr(sourceId, slug, sourceCode, compName) {
  if (sourceId === "voiceorbs") {
    return `state="listening" size={184}`;
  }
  const props = [];
  const has = (re) => re.test(sourceCode);

  if (has(/\bitems\s*[:?]/)) {
    props.push(
      `items={[
        { id: "1", title: "快速上手", label: "概览", value: "1", content: "第一段交互内容预览。", description: "轻量、流畅、无多余依赖。", name: "林夏" },
        { id: "2", title: "动效细节", label: "动效", value: "2", content: "弹簧阻尼曲线平滑过渡。", description: "遵循物理运动节奏。", name: "周宁" },
        { id: "3", title: "开源可追溯", label: "源码", value: "3", content: "所有代码保留完整 MIT 声明。", description: "一键复制到项目中。", name: "阿禾" },
      ]}`,
    );
  }
  if (has(/\btabs\s*[:?]/)) {
    props.push(
      `tabs={[
        { id: "a", value: "a", label: "概览", content: "第一页标签内容" },
        { id: "b", value: "b", label: "参数", content: "第二页参数配置" },
        { id: "c", value: "c", label: "日志", content: "第三页更新记录" },
      ]}`,
    );
  }
  if (has(/\boptions\s*[:?]/)) {
    props.push(`options={[{ label: "默认方案", value: "a" }, { label: "专业方案", value: "b" }, { label: "极简模式", value: "c" }]}`);
  }
  if (has(/\bsteps\s*[:?]/)) {
    props.push(`steps={[{ id: "1", title: "准备", label: "准备" }, { id: "2", title: "构建", label: "构建" }, { id: "3", title: "完成", label: "完成" }]}`);
  }
  if (has(/\bwords\s*[:?]/)) {
    props.push(`words={["克制", "锋利", "流畅", "开源"]}`);
  }
  if (has(/\btexts\s*[:?]/)) {
    props.push(`texts={["源集开源组件库", "触感交互体验", "零冗余高性能"]}`);
  }
  if (has(/\blines\s*[:?]/)) {
    props.push(`lines={["设计是克制的艺术", "每一帧都恰到好处"]}`);
  }
  if (has(/\btext\s*:/)) {
    props.push(`text="源集 · 开源 UI 美学"`);
  }
  if (has(/\bvalue\s*:\s*number/)) {
    props.push(`value={72}`);
  } else if (has(/\bto\s*:\s*number/)) {
    props.push(`to={1280}`);
  } else if (has(/\btarget\s*:\s*number/)) {
    props.push(`target={2048}`);
  }
  if (has(/\bcount\s*:\s*number/)) {
    props.push(`count={42}`);
  }
  if (has(/\bmax\s*:/)) {
    props.push(`max={100}`);
  }
  if (has(/\btitle\s*:/)) {
    props.push(`title="源集组件预览"`);
  }
  if (has(/\blabel\s*:/)) {
    props.push(`label="交互示例"`);
  }
  if (has(/\bname\s*:/)) {
    props.push(`name="preview_task"`);
  }
  if (has(/\bplaceholder\s*:/)) {
    props.push(`placeholder="输入关键词…"`);
  }
  if (has(/\bdata\s*:/)) {
    props.push(`data={[18, 34, 28, 52, 46, 68, 61, 84]}`);
  }
  if (has(/\bsegments\s*:/)) {
    props.push(`segments={[{ label: "系统", value: 24, color: "#e08a45" }, { label: "工具", value: 38, color: "#f0c37a" }, { label: "对话", value: 28, color: "#7aa2ff" }]}`);
  }
  if (has(/\bimages\s*:/)) {
    props.push(`images={["./previews/fx-a.svg", "./previews/fx-b.svg"]}`);
  }

  return props.join(" ");
}

function needsChildren(sourceCode) {
  return /\bchildren\b/.test(sourceCode);
}

function isBackgroundComponent(item, filePath) {
  return item.category === "背景/Shader" || /backgrounds?\//.test(filePath || "");
}

// 1. Initialize dirs
for (const id of EXTRA_SOURCES) {
  const dir = join(root, `${id}-src`);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(join(dir, "components"), { recursive: true });
  mkdirSync(join(dir, "mounts"), { recursive: true });
  mkdirSync(join(dir, "shims"), { recursive: true });
  writeFileSync(join(dir, "stage.css"), stageCss(id));
  writeFileSync(join(dir, "stage.tsx"), stageTsx(id));
  writeFileSync(join(root, `${id}-stage.html`), stageHtml(id));
}

// Write shims
writeFileSync(join(root, "crucible-src/shims/utils.ts"), UTILS_SHIM);
writeFileSync(join(root, "cuekit-src/shims/lenis.ts"), LENIS_SHIM);
writeFileSync(join(root, "voiceorbs-src/shims/paper-shaders.tsx"), PAPER_SHADERS_SHIM);
writeFileSync(join(root, "voiceorbs-src/shims/next-dynamic.tsx"), NEXT_DYNAMIC_SHIM);

// Build crucible file index for internal cross-references (@/components/crucible/<name>)
const crucibleCompMap = new Map();
for (const item of items) {
  if (item.sourceId !== "crucible") continue;
  for (const f of item.files || []) {
    const base = f.path.split("/").pop().replace(/\.tsx?$/, "");
    crucibleCompMap.set(base, `components/${f.path}`);
  }
}

// Write ALL crucible files first so cross-component imports resolve
for (const item of items) {
  if (item.sourceId !== "crucible") continue;
  for (const f of item.files || []) {
    if (!f.content) continue;
    if (/from\s+["'](ogl|Save view)["']/.test(f.content)) continue;
    const relDest = `components/${f.path}`;
    const dest = join(root, "crucible-src", relDest);
    mkdirSync(dirname(dest), { recursive: true });
    let code = f.content.replace(/^["']use client["'];?\s*/m, "");
    code = code.replace(/(from\s+)(["'])@\/([^"']+)\2/g, (all, lead, quote, spec) => {
      const tail = spec.split("/").pop();
      if (tail === "utils" || tail === "cn") return `${lead}${quote}${relImport(relDest, "shims/utils")}${quote}`;
      // Resolve the real hooks from the registry too. useVisibilityPause
      // supplies a ref and owns the animation loop, including offscreen pauses.
      if (crucibleCompMap.has(tail)) {
        const target = crucibleCompMap.get(tail).replace(/\.tsx?$/, "");
        return `${lead}${quote}${relImport(relDest, target)}${quote}`;
      }
      return all;
    });
    writeFileSync(dest, code);
  }
}

let counts = { mekai: 0, crucible: 0, cuekit: 0, voiceorbs: 0 };

for (const item of items) {
  if (!EXTRA_SOURCES.includes(item.sourceId)) continue;
  if (item.preview !== "code") continue;
  const files = item.files || [];
  if (!files.length) continue;

  const srcId = item.sourceId;
  const prefix = `${srcId}-`;
  const slug = item.id.startsWith(prefix) ? item.id.slice(prefix.length) : item.id;
  const baseDir = join(root, `${srcId}-src`);

  // Skip items with missing/unsupported packages or unbundled sibling imports
  const allCode = files.map((f) => f.content || "").join("\n");
  if (srcId === "crucible" && /from\s+["'](ogl|Save view)["']|ogl-canvas/.test(allCode)) continue;
  if (srcId === "cuekit" && /@testing-library\/react|from\s+["']\.\/(ArcCarousel|EdgeDistortionGallery|CueBenefits|TruusFooter|ServicesAboutPage|SyntXPlayer)["']/.test(allCode)) continue;

  const primary = files.find((f) => f.path.endsWith(".tsx") && !f.path.endsWith("index.tsx")) || files.find((f) => f.path.endsWith(".tsx"));
  if (!primary || !primary.content) continue;

  if (srcId !== "crucible") {
    for (const f of files) {
      if (!f.content) continue;
      const relDest = `components/${f.path}`;
      const dest = join(baseDir, relDest);
      mkdirSync(dirname(dest), { recursive: true });
      let code = f.content.replace(/^["']use client["'];?\s*/m, "");
      if (srcId === "cuekit") {
        code = code.replace(/from\s+["']lenis["']/g, `from "${relImport(relDest, "shims/lenis")}"`);
        code = code.replace(/from\s+["']framer-motion["']/g, `from "motion/react"`);
      }
      if (srcId === "voiceorbs") {
        code = code.replace(/from\s+["']@paper-design\/shaders-react["']/g, `from "${relImport(relDest, "shims/paper-shaders")}"`);
        code = code.replace(/from\s+["']next\/dynamic["']/g, `from "${relImport(relDest, "shims/next-dynamic")}"`);
        code = code.replace(/(from\s+)(["'])(?:@\/registry\/lib\/|\.\.\/\.\.\/lib\/)([^"']+)\2/g, (_all, lead, quote, spec) => {
          return `${lead}${quote}@/vendor/voiceorbs/lib/${spec}${quote}`;
        });
      }
      writeFileSync(dest, code);
    }
  }

  const exp = exportName(primary.content);
  if (!exp.name) continue;

  const relPrimary = `components/${primary.path}`.replace(/\.tsx?$/, "");
  const importPath = relImport(`mounts/${slug}.tsx`, relPrimary);
  const importStmt = exp.isDefault
    ? `import ${exp.name} from "${importPath}";`
    : `import { ${exp.name} } from "${importPath}";`;

  const propStr = buildPropsExpr(srcId, slug, primary.content, exp.name);
  const hasKids = srcId !== "voiceorbs" && needsChildren(primary.content);
  const isBg = isBackgroundComponent(item, primary.path);

  const inner = hasKids
    ? isBg
      ? `<${exp.name}${propStr ? ` ${propStr}` : ""} className="absolute inset-0 h-full w-full"><div className="relative z-10 text-center"><p className="text-xl font-medium">${item.nameZh}</p><p className="mt-1 text-xs text-white/60">${item.name}</p></div></${exp.name}>`
      : `<${exp.name}${propStr ? ` ${propStr}` : ""}>源集 · 实时预览</${exp.name}>`
    : isBg
      ? `<div className="relative h-[420px] w-full max-w-[680px] overflow-hidden rounded-2xl border border-white/10"><${exp.name}${propStr ? ` ${propStr}` : ""} className="h-full w-full" /></div>`
      : `<${exp.name}${propStr ? ` ${propStr}` : ""} />`;

  const conduit = item.id === "crucible-conduit";
  const mountCode = `${importStmt}
${conduit ? 'import { useRef } from "react";' : ""}
export default function Mount() {
  ${conduit ? "const box = useRef(null), from = useRef(null), to = useRef(null);" : ""}
  return (
    <div className="${isBg ? "stage-bg" : "stage"}">
      ${previewBodies[item.id] ?? inner}
    </div>
  );
}
`;

  writeFileSync(join(baseDir, "mounts", `${slug}.tsx`), mountCode);
  counts[srcId]++;
}

console.log("extra stages generated:", counts);
