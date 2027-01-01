/**
 * Generate isolated preview stages for the 3 Jan-01 MIT sources:
 *   - auraclash (12 zero-dependency WebGL2 + Canvas2D fighting-game VFX Web Components)
 *   - mose      (95 standalone Shadow DOM Web Components with lazy per-element loading + bilingual preview i18n)
 *   - firstpouf (71 claymorphism shadcn registry items: style, 2 libs, 40 UI components, 28 complete blocks)
 *
 * All component sources are extracted directly from src/data/items.json so CI builds are
 * 100% reproducible without network access.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const items = JSON.parse(readFileSync(join(root, "src/data/items.json"), "utf8"));

function stageHtml(id, title, extraHead = "") {
  return `<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
    <title>${title}</title>${extraHead}
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/${id}-src/stage.tsx"></script>
  </body>
</html>
`;
}

function writeOut(baseDir, relPath, content) {
  const full = join(baseDir, relPath);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content);
}

/* ============================================================================
 * 1. AURA CLASH UI STAGE (12 items)
 * ============================================================================ */
const AURA_MARKUP = {
  button: `<aura-button id="el" label="Unleash" demo status></aura-button>`,
  slider: `<aura-slider id="el" value="50" label="Balance" demo status></aura-slider>`,
  meter: `<aura-meter id="el" value="0" label="Upload" demo status></aura-meter>`,
  checkbox: `<aura-checkbox id="el" items="Lint|Test|Ship" demo status></aura-checkbox>`,
  toggle: `<aura-toggle id="el" label="Turbo" demo status></aura-toggle>`,
  tabs: `<aura-tabs id="el" tabs="Overview|Specs|Reviews" panels="First panel text|Second|Third" demo status></aura-tabs>`,
  input: `<aura-input id="el" placeholder="Type a command" label="Command" demo status></aura-input>`,
  radio: `<aura-radio id="el" value="Volt" demo status></aura-radio>`,
  hold: `<aura-hold id="el" label="Hold to delete" demo status></aura-hold>`,
  toast: `<aura-toast id="el" heading="Saved" demo status></aura-toast>`,
  dropzone: `<aura-dropzone id="el" label="Drop your build" accept=".zip" demo status></aura-dropzone>`,
  copy: `<aura-copy id="el" text="gh repo clone finktheartist/aura-clash-ui" demo status></aura-copy>`,
};

const AURA_STAGE_CSS = `html, body, #root {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #f6f1e7;
  color: #17121f;
  font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
}

:root[data-aura-theme="dark"],
:root[data-aura-theme="dark"] body,
:root[data-aura-theme="dark"] #root {
  background: #0b0d17;
  color: #eef1ff;
}

.aura-stage-shell {
  position: relative;
  width: 100vw;
  height: 100vh;
  display: grid;
  place-items: center;
  overflow: hidden;
  background:
    radial-gradient(rgba(23, 18, 31, 0.08) 1px, transparent 1px) 0 0 / 20px 20px,
    linear-gradient(180deg, #faf6ee 0%, #f1eadc 100%);
}

:root[data-aura-theme="dark"] .aura-stage-shell {
  background:
    radial-gradient(rgba(145, 165, 255, 0.09) 1px, transparent 1px) 0 0 / 20px 20px,
    linear-gradient(180deg, #0d1020 0%, #090b14 100%);
}

.aura-fit-box {
  width: min(560px, calc(100vw - 32px));
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: center;
  gap: 12px;
  padding: 20px 24px;
  transform-origin: center center;
  will-change: transform;
}

html[data-fit="1"] .aura-fit-box {
  width: 520px;
  padding: 14px 18px;
}

.aura-host {
  width: 100%;
  min-height: 220px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.aura-host > * {
  width: 100%;
}

.aura-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.aura-bar button {
  padding: 4px 10px;
  border-radius: 999px;
  border: 1.5px solid rgba(23, 18, 31, 0.2);
  background: rgba(255, 255, 255, 0.72);
  color: #17121f;
  font: 700 11px/1.3 system-ui, sans-serif;
  cursor: pointer;
}

.aura-bar button[aria-pressed="true"] {
  background: #17121f;
  color: #f6f1e7;
  border-color: #17121f;
}

:root[data-aura-theme="dark"] .aura-bar button {
  background: rgba(21, 25, 43, 0.85);
  color: #eef1ff;
  border-color: rgba(186, 206, 255, 0.24);
}

:root[data-aura-theme="dark"] .aura-bar button[aria-pressed="true"] {
  background: #eef1ff;
  color: #0b0d17;
  border-color: #eef1ff;
}

html[data-fit="1"] .aura-bar {
  display: none;
}

.stage-error {
  margin: 0;
  padding: 24px;
  font: 14px/1.6 ui-sans-serif, sans-serif;
  color: #17121f;
}
`;

const AURA_RUNNER_TSX = `import { useEffect, useRef, useState } from "react";

const ELEMENTS = ["arcane", "flame", "thunder", "frost"] as const;

export function AuraDemo({
  slug,
  markup,
  loadControl,
}: {
  slug: string;
  markup: string;
  loadControl: () => Promise<unknown>;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [elKey, setElKey] = useState<(typeof ELEMENTS)[number]>("arcane");
  const [dark, setDark] = useState(false);
  const fit = document.documentElement.dataset.fit === "1";

  useEffect(() => {
    let cancelled = false;
    loadControl()
      .then(() => {
        if (!cancelled) setReady(true);
      })
      .catch((e) => {
        if (!cancelled) setErr(e instanceof Error ? e.message : "Load error");
      });
    return () => {
      cancelled = true;
    };
  }, [slug, loadControl]);

  useEffect(() => {
    if (!ready) return;
    const host = hostRef.current;
    if (!host) return;
    host.innerHTML = markup;
  }, [ready, markup]);

  useEffect(() => {
    if (!ready) return;
    const box = boxRef.current;
    if (!box) return;
    const updateScale = () => {
      box.style.transform = "none";
      const rect = box.getBoundingClientRect();
      const vw = window.innerWidth - (fit ? 12 : 24);
      const vh = window.innerHeight - (fit ? 12 : 24);
      if (rect.width > 0 && rect.height > 0) {
        const scale = Math.min(1, vw / rect.width, vh / rect.height);
        box.style.transform = scale < 0.99 ? \`scale(\${scale.toFixed(3)})\` : "none";
      }
    };
    const ro = new ResizeObserver(updateScale);
    ro.observe(box);
    window.addEventListener("resize", updateScale);
    const raf = requestAnimationFrame(updateScale);
    const t = window.setTimeout(updateScale, 180);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateScale);
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, [ready, slug, fit]);

  const applyElement = (next: (typeof ELEMENTS)[number]) => {
    setElKey(next);
    document.documentElement.dataset.auraElement = next;
    (window as any).AuraClash?.setElement?.(next);
  };

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.auraTheme = next ? "dark" : "light";
    (window as any).AuraClash?.setTheme?.(next ? "dark" : "light");
  };

  if (err) {
    return <p className="stage-error" data-auraclash="error">{err}</p>;
  }

  return (
    <div ref={boxRef} className="aura-fit-box" data-auraclash={ready ? "ok" : "loading"}>
      {!fit && (
        <div className="aura-bar" role="toolbar" aria-label="Aura Clash controls">
          {ELEMENTS.map((k) => (
            <button key={k} type="button" aria-pressed={elKey === k} onClick={() => applyElement(k)}>
              {k.toUpperCase()}
            </button>
          ))}
          <button type="button" aria-pressed={dark} onClick={toggleTheme}>
            {dark ? "LIGHT" : "DARK"}
          </button>
        </div>
      )}
      <div ref={hostRef} className="aura-host" />
    </div>
  );
}
`;

const AURA_STAGE_TSX = `import { Component, Suspense, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./stage.css";

const loaders = import.meta.glob("./mounts/*.tsx");

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-auraclash="error">Preview error: {this.state.error.message}</p>;
    }
    return this.props.children;
  }
}

async function boot() {
  const rootEl = document.getElementById("root");
  if (!rootEl) return;
  const sp = new URLSearchParams(location.search);
  const name = sp.get("name") || "";
  if (sp.get("fit") === "1") {
    document.documentElement.dataset.fit = "1";
  }
  enableStageEn(rootEl);
  const load = loaders[\`./mounts/\${name}.tsx\`];
  if (!name || !load) {
    createRoot(rootEl).render(<p className="stage-error" data-auraclash="error">Preview not found: {name || "unnamed"}</p>);
    return;
  }
  try {
    const mod = (await load()) as { default: () => ReactNode };
    const Mount = mod.default;
    createRoot(rootEl).render(
      <Boundary>
        <div className="aura-stage-shell">
          <Suspense fallback={null}>
            <Mount />
          </Suspense>
        </div>
      </Boundary>,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    createRoot(rootEl).render(<p className="stage-error" data-auraclash="error">Preview error: {message}</p>);
  }
}

void boot();
`;

function generateAuraClash() {
  const stageDir = join(root, "auraclash-src");
  rmSync(stageDir, { recursive: true, force: true });
  mkdirSync(stageDir, { recursive: true });

  const auraItems = items.filter((i) => i.sourceId === "auraclash");
  if (!auraItems.length) throw new Error("No auraclash items found in items.json");

  for (const item of auraItems) {
    for (const f of item.files || []) {
      if (!f.path.startsWith("src/")) continue;
      let content = f.content;
      const rel = f.path.slice("src/".length);
      if (rel === "runtime.js") {
        // Vite inline CSS string import + remove external WAV base path
        content = content
          .replace(/import css from ['"]\.\/styles\.css['"];?/, "import css from './styles.css?inline';")
          .replace(/sound\.base\s*=\s*new URL\(SOUNDS,\s*import\.meta\.url\);?/, "// procedural Web Audio fallback (no external WAV files)");
      } else if (rel === "engine/sound.js") {
        // Keep zero-latency procedural Web Audio synthesis without firing 404 WAV fetches
        content = content.replace("this._loading = false;", "this._loading = true;");
      }
      writeOut(stageDir, rel, content);
    }
  }

  writeOut(stageDir, "stage.css", AURA_STAGE_CSS);
  writeOut(stageDir, "runner.tsx", AURA_RUNNER_TSX);
  writeOut(stageDir, "stage.tsx", AURA_STAGE_TSX);
  writeFileSync(join(root, "auraclash-stage.html"), stageHtml("auraclash", "Aura Clash UI 预览舞台"));

  for (const item of auraItems) {
    const slug = item.id.slice("auraclash-".length);
    const markup = AURA_MARKUP[slug] || `<aura-${slug} demo status></aura-${slug}>`;
    writeOut(
      stageDir,
      `mounts/${slug}.tsx`,
      `import { AuraDemo } from "../runner";

const loadControl = () => import("../controls/${slug}.js");

export default function Mount() {
  return <AuraDemo slug=${JSON.stringify(slug)} markup={${JSON.stringify(markup)}} loadControl={loadControl} />;
}
`,
    );
  }
  return auraItems.length;
}

/* ============================================================================
 * 2. MOSE STAGE (95 items)
 * ============================================================================ */
const MOSE_STAGE_HTML_HEAD = `
    <style>
      @font-face { font-family: "Inter Tight"; src: url("./mose/media/inter.woff2") format("woff2"); font-weight: 100 900; font-display: swap; }
      @font-face { font-family: "Inter"; src: url("./mose/media/inter.woff2") format("woff2"); font-weight: 100 900; font-display: swap; }
      @font-face { font-family: "JetBrains Mono"; src: url("./mose/media/jetbrains-mono.woff2") format("woff2"); font-weight: 100 900; font-display: swap; }
    </style>`;

const MOSE_STAGE_CSS = `html, body, #root {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #f5f5f7;
  color: #1d1d1f;
  font-family: "Inter Tight", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}

.mose-stage-shell {
  position: relative;
  width: 100vw;
  height: 100vh;
  display: grid;
  place-items: center;
  overflow: hidden;
  background:
    radial-gradient(rgba(29, 29, 31, 0.05) 1px, transparent 1px) 0 0 / 20px 20px,
    linear-gradient(180deg, #f8f8fa 0%, #f1f2f6 100%);
}

.mose-stage-shell[data-widget="tide-slider"] {
  background: #333333;
}

.mose-stage-shell[data-widget="comet-rating"] {
  background: #ffffff;
}

.mose-stage-shell[data-widget="type-stretch"] {
  background: #ececeb;
}

.mose-fit-box {
  display: grid;
  place-items: center;
  padding: 20px;
  transform-origin: center center;
  will-change: transform;
}

html[data-fit="1"] .mose-fit-box {
  padding: 10px;
}

.mose-fit-box.mose-full {
  width: 100vw;
  height: 100vh;
  padding: 0;
}

.mose-host {
  display: grid;
  place-items: center;
  min-width: 340px;
}

.mose-fit-box.mose-full .mose-host {
  width: 100%;
  height: 100%;
  min-width: 0;
}

.stage-error {
  margin: 0;
  padding: 24px;
  font: 14px/1.6 ui-sans-serif, sans-serif;
  color: #1d1d1f;
}
`;

const MOSE_PREVIEW_I18N_JSON = JSON.stringify(
  {
    labels: {
      "小红书": "Xiaohongshu",
      "翻转名片": "Flip business card",
      "纸张色样": "Paper swatches",
      "移除最后一件": "Remove last item",
      "购物袋数量": "Items in bag",
      "商品颜色": "Product color",
      "按压或拖动风景，产生玻璃旋涡，松开复原": "Press or drag the landscape to create a glass vortex. Release to restore.",
      "播放": "Play",
      "暂停": "Pause",
      "切换静音": "Toggle mute",
      "重置": "Reset",
      "拖到下方或点击导入示例照片": "Drag down or click to import sample photos",
      "导入进度": "Import progress",
      "取消导入": "Cancel import",
      "重新选择": "Choose again",
      "切换流体色彩": "Switch fluid colors",
      "拖动或按方向键旋转视图": "Drag or use the arrow keys to rotate the view",
      "向左上拖动撕开纸箱，也可点击逐条打开": "Drag up and left to tear open the box, or click to open one strip at a time",
      "向右下拖动封回纸箱": "Drag down and right to reseal the box",
      "Halo Vinyl，滑动光源观察唱片刻纹": "Halo Vinyl, move the light to see the grooves",
      "冷暖玻璃球，拖动合并或分离": "Warm and cool glass spheres. Drag to merge or separate.",
      "显示密码": "Show password",
      "隐藏密码": "Hide password",
      "Lens Mosaic，移动指针照亮棱面并扭动镜片": "Lens Mosaic, move the pointer to light the facets and twist the lenses",
      "固定磁吸点": "Pin magnetic point",
      "释放磁吸点": "Release magnetic point",
      "项目空间，拖动或滚动浏览，点击图片查看项目": "Project gallery. Drag or scroll to browse and click an image to view the project.",
      "切换明暗背景": "Toggle light and dark backgrounds",
      "切换星形插画，可拖动或用左右键旋转卡片": "Toggle the star illustration. Drag or use the left and right arrow keys to rotate the cards.",
      "收起回应": "Collapse reactions",
      "Pixel Garden，靠近花苞使花瓣展开，移开收拢": "Pixel Garden, approach the buds to open the petals and move away to close them",
      "锁定透镜": "Lock lens",
      "解锁透镜": "Unlock lens",
      "Print Folio，移动指针改变花朵姿态和开合度": "Print Folio, move the pointer to turn, open and close the flower",
      "调整左右分栏宽度": "Resize the left and right columns",
      "表情滚筒": "Emoji reel",
      "拖动玻璃球，或用方向键移动，回车居中": "Drag the glass sphere or move it with the arrow keys. Press Enter to center.",
      "切换心率卡片大小": "Change heart rate card size",
      "蓝调区域": "Cool blue region",
      "音乐播放器": "Music player",
      "播放进度": "Playback progress",
      "静音": "Mute",
      "后退 5 秒": "Back 5 seconds",
      "前进 5 秒": "Forward 5 seconds",
      "单曲循环": "Repeat track",
      "展开播放器": "Expand player",
      "收起播放器": "Collapse player",
      "书架": "Bookshelf",
      "下一件作品": "Next project",
      "依次完成所有任务": "Complete all tasks in sequence",
      "重置任务": "Reset tasks",
      "展开页脚": "Reveal footer",
      "摄影转盘，拖动或用左右方向键浏览": "Photo carousel. Drag or use the left and right arrow keys to browse.",
      "选择本地音频或视频": "Choose local audio or video",
      "上一首": "Previous track",
      "下一首": "Next track",
      "文件无法播放，点击屏幕重新选择": "Cannot play this file. Click the screen to choose another.",
      "组件库": "Component library",
      "收藏夹": "Saved",
      "请求组件": "Request a component",
      "隐私政策": "Privacy policy",
      "回到顶部 ↑": "Back to top ↑",
      "关闭": "Close",
    },
    patterns: [
      ["^打开 ", "Open "],
      ["^关闭 ", "Close "],
      ["^选择回应 · ", "Choose reaction · "],
      ["^弹动软糖 (\\d+)$", "Bounce candy $1"],
      ["^照片 (\\d+)$", "Photo $1"],
      ["^逐个拖回箱内，还剩 (\\d+) 个。按回车可收回一个$", "Drag back into the box one by one. $1 left. Press Enter to return one."],
      ["^向左上拖动，撕开第 (\\d+) 条封口$", "Drag up and left to tear strip $1"],
    ],
  },
  null,
  2,
);

const MOSE_PREVIEW_I18N_TS = `import i18nData from "./preview-i18n.json";

const LABELS: Record<string, string> = i18nData.labels;
const PATTERNS: Array<[RegExp, string]> = i18nData.patterns.map(([src, rep]) => [new RegExp(src), rep]);

function translate(value: string): string {
  if (Object.prototype.hasOwnProperty.call(LABELS, value)) return LABELS[value];
  let out = value;
  for (const [re, rep] of PATTERNS) out = out.replace(re, rep);
  return out;
}

const TEXT_SELECTORS: Record<string, string> = {
  "motion-tide-slider": "nav a, nav .back",
  "motion-type-stretch": ".caption strong",
  "motion-arc-letter": "b",
};

export function localizeMoseHost(host: HTMLElement): () => void {
  const isEn = new URLSearchParams(location.search).get("lang") === "en";
  if (!isEn || !host.shadowRoot) return () => {};
  const sr = host.shadowRoot;

  const updateNode = (node: Element | Text, attr?: string) => {
    const val = attr ? (node as Element).getAttribute(attr) : (node as Text).data;
    if (!val || !/[\\u4e00-\\u9fff]/.test(val)) return;
    const en = translate(val);
    if (en === val) return;
    if (attr) (node as Element).setAttribute(attr, en);
    else (node as Text).data = en;
  };

  const refresh = () => {
    sr.querySelectorAll("[aria-label],[title]").forEach((el) => {
      updateNode(el, "aria-label");
      updateNode(el, "title");
    });
    const sel = TEXT_SELECTORS[host.localName];
    if (sel) {
      sr.querySelectorAll(sel).forEach((el) => {
        el.childNodes.forEach((child) => {
          if (child.nodeType === Node.TEXT_NODE) updateNode(child as Text);
        });
      });
    }
  };

  refresh();
  const obs = new MutationObserver(() => refresh());
  obs.observe(sr, { subtree: true, attributes: true, attributeFilter: ["aria-label", "title"], childList: true });
  return () => obs.disconnect();
}
`;

const MOSE_RUNNER_TSX = `import { useEffect, useRef, useState } from "react";
import { localizeMoseHost } from "./preview-i18n";

const FULL_WIDGETS = new Set(["tide-slider", "poster-fold"]);
const scriptPromises = new Map<string, Promise<void>>();

function loadMoseScript(slug: string): Promise<void> {
  const existing = scriptPromises.get(slug);
  if (existing) return existing;
  const promise = new Promise<void>((resolve, reject) => {
    if (customElements.get(\`motion-\${slug}\`)) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.dataset.mose = slug;
    script.src = \`./mose/components/\${slug}.js\`;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(\`Failed to load mose/components/\${slug}.js\`));
    document.head.appendChild(script);
  });
  scriptPromises.set(slug, promise);
  return promise;
}

export function MoseDemo({ slug }: { slug: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const fit = document.documentElement.dataset.fit === "1";
  const isFull = FULL_WIDGETS.has(slug);

  useEffect(() => {
    let cancelled = false;
    loadMoseScript(slug)
      .then(() => {
        if (!cancelled) setReady(true);
      })
      .catch((e) => {
        if (!cancelled) setErr(e instanceof Error ? e.message : "Load error");
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  useEffect(() => {
    if (!ready) return;
    const host = hostRef.current;
    if (!host) return;
    host.innerHTML = "";
    const el = document.createElement(\`motion-\${slug}\`);
    host.appendChild(el);
    const stopI18n = localizeMoseHost(el);
    return () => {
      stopI18n();
      host.innerHTML = "";
    };
  }, [ready, slug]);

  useEffect(() => {
    if (!ready || isFull) return;
    const box = boxRef.current;
    if (!box) return;
    const updateScale = () => {
      box.style.transform = "none";
      const rect = box.getBoundingClientRect();
      const vw = window.innerWidth - (fit ? 10 : 24);
      const vh = window.innerHeight - (fit ? 10 : 24);
      if (rect.width > 0 && rect.height > 0) {
        const scale = Math.min(1, vw / rect.width, vh / rect.height);
        box.style.transform = scale < 0.99 ? \`scale(\${scale.toFixed(3)})\` : "none";
      }
    };
    const ro = new ResizeObserver(updateScale);
    ro.observe(box);
    window.addEventListener("resize", updateScale);
    const raf = requestAnimationFrame(updateScale);
    const t1 = window.setTimeout(updateScale, 120);
    const t2 = window.setTimeout(updateScale, 420);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateScale);
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [ready, slug, fit, isFull]);

  if (err) {
    return <p className="stage-error" data-mose="error">{err}</p>;
  }

  return (
    <div ref={boxRef} className={\`mose-fit-box\${isFull ? " mose-full" : ""}\`} data-mose={ready ? "ok" : "loading"}>
      <div ref={hostRef} className="mose-host" />
    </div>
  );
}
`;

const MOSE_STAGE_TSX = `import { Component, Suspense, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { installMoseSurface } from "./finish";
import "./stage.css";

installMoseSurface();

const loaders = import.meta.glob("./mounts/*.tsx");

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-mose="error">Preview error: {this.state.error.message}</p>;
    }
    return this.props.children;
  }
}

async function boot() {
  const rootEl = document.getElementById("root");
  if (!rootEl) return;
  const sp = new URLSearchParams(location.search);
  const name = sp.get("name") || "";
  if (sp.get("fit") === "1") {
    document.documentElement.dataset.fit = "1";
  }
  const load = loaders[\`./mounts/\${name}.tsx\`];
  if (!name || !load) {
    createRoot(rootEl).render(<p className="stage-error" data-mose="error">Preview not found: {name || "unnamed"}</p>);
    return;
  }
  try {
    const mod = (await load()) as { default: () => ReactNode };
    const Mount = mod.default;
    createRoot(rootEl).render(
      <Boundary>
        <div className="mose-stage-shell" data-widget={name}>
          <Suspense fallback={null}>
            <Mount />
          </Suspense>
        </div>
      </Boundary>,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    createRoot(rootEl).render(<p className="stage-error" data-mose="error">Preview error: {message}</p>);
  }
}

void boot();
`;

function generateMose() {
  const stageDir = join(root, "mose-src");
  const pubCompDir = join(root, "public/mose/components");
  rmSync(stageDir, { recursive: true, force: true });
  rmSync(pubCompDir, { recursive: true, force: true });
  mkdirSync(stageDir, { recursive: true });
  mkdirSync(pubCompDir, { recursive: true });

  const moseItems = items.filter((i) => i.sourceId === "mose");
  if (!moseItems.length) throw new Error("No mose items found in items.json");

  let finishCode = "";
  for (const item of moseItems) {
    const slug = item.id.slice("mose-".length);
    for (const f of item.files || []) {
      if (f.path === "finish.js") {
        finishCode = f.content;
      } else if (f.path === `components/${slug}.js`) {
        // Wrap attachShadow with window.moseSurface (no leading paren so ASI after super() never breaks)
        // and guard uninitialized this.last in halo-vinyl / lens-mosaic + rewrite relative media/ paths
        const runtimeJs = f.content
          .replace(/this\.attachShadow\(\{[^}]*\}\)/g, (m) => `window.moseSurface(${m})`)
          .replace(/\(now-this\.last\)/g, "(now-(this.last||0))")
          .replace(/(["'(])media\/([\w.-]+)/g, "$1./mose/media/$2");
        writeFileSync(join(pubCompDir, `${slug}.js`), runtimeJs);
      }
    }
    writeOut(
      stageDir,
      `mounts/${slug}.tsx`,
      `import { MoseDemo } from "../runner";

export default function Mount() {
  return <MoseDemo slug=${JSON.stringify(slug)} />;
}
`,
    );
  }

  writeOut(
    stageDir,
    "finish.ts",
    `// @ts-nocheck
${finishCode}
export function installMoseSurface() {
  (window as any).moseSurface = moseSurface;
}
`,
  );
  writeOut(stageDir, "preview-i18n.json", MOSE_PREVIEW_I18N_JSON);
  writeOut(stageDir, "preview-i18n.ts", MOSE_PREVIEW_I18N_TS);
  writeOut(stageDir, "stage.css", MOSE_STAGE_CSS);
  writeOut(stageDir, "runner.tsx", MOSE_RUNNER_TSX);
  writeOut(stageDir, "stage.tsx", MOSE_STAGE_TSX);
  writeFileSync(join(root, "mose-stage.html"), stageHtml("mose", "Mose 预览舞台", MOSE_STAGE_HTML_HEAD));

  return moseItems.length;
}

/* ============================================================================
 * 3. 1ST-POUF STAGE (71 items)
 * ============================================================================ */
const POUF_STAGE_CSS = `@import "@fontsource-variable/nunito";
@import "./pouf/pouf.css";

html, body, #root {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: var(--color-bg, #f0e9ff);
  color: var(--color-ink, #3a2e5c);
  font-family: "Nunito Variable", "Nunito", ui-rounded, system-ui, -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
}

.pouf-stage-shell {
  position: relative;
  width: 100vw;
  height: 100vh;
  display: grid;
  place-items: center;
  overflow: hidden;
  background:
    radial-gradient(circle at 18% 18%, rgba(255, 179, 209, 0.32), transparent 46%),
    radial-gradient(circle at 82% 84%, rgba(168, 240, 208, 0.34), transparent 48%),
    var(--color-bg, #f0e9ff);
}

.pouf-fit-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;
  padding: 28px;
  transform-origin: center center;
  will-change: transform;
}

html[data-fit="1"] .pouf-fit-box {
  padding: 16px;
}

.pouf-block-frame {
  width: 1080px;
  padding: 24px;
  border-radius: 32px;
  background: var(--color-bg, #f0e9ff);
}

.pouf-block-frame.compact {
  width: 680px;
}

.pouf-ui-frame {
  min-width: 320px;
  max-width: 780px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
}

.pouf-ui-frame.wide {
  width: 760px;
}

.stage-error {
  margin: 0;
  padding: 24px;
  font: 14px/1.6 ui-sans-serif, sans-serif;
  color: #3a2e5c;
}
`;

const POUF_WRAPPER_TSX = `import { useEffect, useRef, type ReactNode } from "react";
import { TooltipProvider } from "./pouf/controls";
import { Toaster } from "./pouf/toaster";

export function PoufStage({
  mode = "ui",
  wide = false,
  compact = false,
  children,
}: {
  mode?: "ui" | "block";
  wide?: boolean;
  compact?: boolean;
  children: ReactNode;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const fit = document.documentElement.dataset.fit === "1";

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const updateScale = () => {
      box.style.transform = "none";
      const rect = box.getBoundingClientRect();
      const vw = window.innerWidth - (fit ? 14 : 28);
      const vh = window.innerHeight - (fit ? 14 : 28);
      if (rect.width > 0 && rect.height > 0) {
        const scale = Math.min(1, vw / rect.width, vh / rect.height);
        box.style.transform = scale < 0.99 ? \`scale(\${scale.toFixed(3)})\` : "none";
      }
    };
    const ro = new ResizeObserver(updateScale);
    ro.observe(box);
    window.addEventListener("resize", updateScale);
    const raf = requestAnimationFrame(updateScale);
    const t1 = window.setTimeout(updateScale, 120);
    const t2 = window.setTimeout(updateScale, 420);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateScale);
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [fit, mode, wide, compact]);

  const frameClass =
    mode === "block"
      ? \`pouf-block-frame\${compact ? " compact" : ""}\`
      : \`pouf-ui-frame\${wide ? " wide" : ""}\`;

  return (
    <TooltipProvider>
      <div ref={boxRef} className="pouf-fit-box" data-firstpouf="ok">
        <div className={frameClass}>{children}</div>
      </div>
      <Toaster />
    </TooltipProvider>
  );
}
`;

const POUF_STAGE_TSX = `import { Component, Suspense, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./stage.css";

const loaders = import.meta.glob("./mounts/*.tsx");

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-firstpouf="error">Preview error: {this.state.error.message}</p>;
    }
    return this.props.children;
  }
}

async function boot() {
  const rootEl = document.getElementById("root");
  if (!rootEl) return;
  const sp = new URLSearchParams(location.search);
  const name = sp.get("name") || "";
  if (sp.get("fit") === "1") {
    document.documentElement.dataset.fit = "1";
  }
  enableStageEn(rootEl);
  const load = loaders[\`./mounts/\${name}.tsx\`];
  if (!name || !load) {
    createRoot(rootEl).render(<p className="stage-error" data-firstpouf="error">Preview not found: {name || "unnamed"}</p>);
    return;
  }
  try {
    const mod = (await load()) as { default: () => ReactNode };
    const Mount = mod.default;
    createRoot(rootEl).render(
      <Boundary>
        <div className="pouf-stage-shell">
          <Suspense fallback={null}>
            <Mount />
          </Suspense>
        </div>
      </Boundary>,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    createRoot(rootEl).render(<p className="stage-error" data-firstpouf="error">Preview error: {message}</p>);
  }
}

void boot();
`;

// Curated demo selections per 1st-pouf registry:ui item (picks safe, rich, non-auto-blocking demos)
const POUF_UI_DEMO_SPEC = {
  "alert-bell": { file: "alert-bell", picks: [["alertBellDemos", "trigger"]] },
  "aspect-ratio": { file: "aspect-ratio", picks: [["aspectRatioDemos", "wide"]], wide: true },
  "avatar": { file: "avatar", picks: [["avatarDemos", "fallback"], ["avatarDemos", "sizes"]] },
  "bottom-nav": { file: "bottom-nav", picks: [["bottomNavDemos", "default"]], wide: true },
  "breadcrumb": { file: "breadcrumb", picks: [["breadcrumbDemos", "default"]] },
  "button": { file: "button", picks: [["buttonDemos", "tones"], ["buttonDemos", "sizes"]] },
  "charts": { file: "charts", picks: [["areaChartDemos", "default"], ["barChartDemos", "default"]], wide: true },
  "checkbox": { file: "checkbox", picks: [["checkboxDemos", "checked"], ["checkboxDemos", "indeterminate"]] },
  "controls": { file: "controls", picks: [["selectDemos", "default"], ["switchDemos", "on"], ["dialogDemos", "trigger"]] },
  "cta": { file: "cta", picks: [["ctaDemos", "default"]], wide: true },
  "disclosure": { file: "disclosure", picks: [["tabsDemos", "default"], ["accordionDemos", "default"]], wide: true },
  "error-boundary": { file: "error-boundary", picks: [["errorBoundaryDemos", "healthy"]] },
  "feedback": { file: "feedback", picks: [["emptyDemos", "default"], ["skeletonDemos", "card"]], wide: true },
  "footer": { file: "footer", picks: [["footerDemos", "default"]], wide: true },
  "hover-card": { file: "hover-card", picks: [["hoverCardDemos", "trigger"]] },
  "icon": { file: "icon", picks: [["iconDemos", "all"]], wide: true },
  "input": { file: "input", picks: [["inputDemos", "basic"], ["inputDemos", "textarea"]] },
  "layout": { file: "layout", picks: [["gridDemos", "default"], ["rowDemos", "default"]], wide: true },
  "media": { file: "media", picks: [["blobDemos", "tones"], ["badgeDemos", "tones"]] },
  "menu": { file: "dropdown-menu", picks: [["dropdownMenuDemos", "trigger"]] },
  "menubar": { file: "menubar", picks: [["menubarDemos", "default"]] },
  "nav-link": { file: "nav-link", picks: [["navLinkDemos", "active"], ["navLinkDemos", "tone"]] },
  "navbar": { file: "navbar", picks: [["navbarDemos", "default"]], wide: true },
  "number-input": { file: "number-input", picks: [["numberInputDemos", "default"]] },
  "pagination": { file: "pagination", picks: [["paginationDemos", "middle"]] },
  "progress": { file: "progress", picks: [["progressDemos", "default"]] },
  "radio-group": { file: "radio-group", picks: [["radioGroupDemos", "default"]] },
  "readout": { file: "readout", picks: [["statDemos", "default"], ["metricDemos", "default"]], wide: true },
  "scroll-area": { file: "scroll-area", picks: [["scrollAreaDemos", "default"]] },
  "segmented": { file: "segmented", picks: [["segmentedDemos", "default"]] },
  "separator": { file: "separator", picks: [["separatorDemos", "default"]] },
  "sheet": { file: "sheet", picks: [["sheetDemos", "trigger"]] },
  "slider": { file: "slider", picks: [["sliderDemos", "single"], ["sliderDemos", "range"]] },
  "status": { file: "status", picks: [["statusDemos", "fresh"], ["modeBannerDemos", "default"]] },
  "surface": { file: "surface", picks: [["cardDemos", "default"], ["rowCardDemos", "default"]], wide: true },
  "table": { file: "table", picks: [["tableDemos", "default"]], wide: true },
  "text": { file: "text", picks: [["headingDemos", "levels"], ["textDemos", "default"]] },
  "toast": { file: "toast", picks: [["toastDemos", "info"], ["toastDemos", "critical"]] },
  "toaster": { file: "toaster", picks: [["toasterDemos", "trigger"]] },
  "toggle": { file: "toggle-group", picks: [["toggleGroupDemos", "default"]] },
};

const COMPACT_BLOCKS = new Set(["login", "music", "todo", "onboarding", "weather", "quiz", "contact"]);

function pascalBlock(slug) {
  return slug.replace(/(^|-)([a-z])/g, (_, __, c) => c.toUpperCase()) + "Block";
}

function generateFirstPouf() {
  const stageDir = join(root, "firstpouf-src");
  rmSync(stageDir, { recursive: true, force: true });
  mkdirSync(stageDir, { recursive: true });

  const poufItems = items.filter((i) => i.sourceId === "firstpouf");
  if (!poufItems.length) throw new Error("No firstpouf items found in items.json");

  for (const item of poufItems) {
    for (const f of item.files || []) {
      if (!f.path.startsWith("registry/pouf/")) continue;
      const rel = f.path.slice("registry/pouf/".length);
      let content = f.content;
      // Normalize framer-motion imports to already-bundled motion/react
      if (/\.(ts|tsx)$/.test(rel)) {
        content = content.replace(/from\s+["']framer-motion["']/g, 'from "motion/react"');
      }
      writeOut(stageDir, `pouf/${rel}`, content);
    }
  }

  writeOut(stageDir, "stage.css", POUF_STAGE_CSS);
  writeOut(stageDir, "wrapper.tsx", POUF_WRAPPER_TSX);
  writeOut(stageDir, "stage.tsx", POUF_STAGE_TSX);
  writeFileSync(join(root, "firstpouf-stage.html"), stageHtml("firstpouf", "1st-Pouf 预览舞台"));

  for (const item of poufItems) {
    const slug = item.id.slice("firstpouf-".length);

    if (slug === "base") {
      writeOut(
        stageDir,
        "mounts/base.tsx",
        `import { PoufStage } from "../wrapper";
import { Card } from "../pouf/surface";
import { Stack, Row } from "../pouf/layout";
import { Heading, Text, Eyebrow } from "../pouf/text";
import { Button } from "../pouf/Button";
import { Badge } from "../pouf/media";

export default function Mount() {
  return (
    <PoufStage wide>
      <Card>
        <Stack gap="md">
          <Eyebrow>1st-Pouf · pouf.css Claymorphism Tokens</Eyebrow>
          <Heading level={2}>Every surface is a pastel cushion</Heading>
          <Text tone="muted">
            Big radii, luminous inner highlights, pillowy drop shadows, and WCAG-friendly ink on pastel surfaces.
          </Text>
          <Row gap="sm" wrap>
            <Button tone="pink">Pink Cushion</Button>
            <Button tone="purple">Purple Cushion</Button>
            <Button tone="blue">Blue Cushion</Button>
            <Button tone="mint">Mint Cushion</Button>
            <Button tone="yellow">Yellow Cushion</Button>
            <Button tone="orange">Orange Cushion</Button>
          </Row>
          <Row gap="sm" wrap>
            <Badge tone="pink">Radius XL</Badge>
            <Badge tone="mint">Inner Highlight</Badge>
            <Badge tone="blue">Press-in Depth</Badge>
            <Badge tone="yellow">Ink Contrast</Badge>
          </Row>
        </Stack>
      </Card>
    </PoufStage>
  );
}
`,
      );
      continue;
    }

    if (slug === "tone") {
      writeOut(
        stageDir,
        "mounts/tone.tsx",
        `import { PoufStage } from "../wrapper";
import { Card } from "../pouf/surface";
import { Stack, Row } from "../pouf/layout";
import { Heading, Text, Eyebrow } from "../pouf/text";
import { Badge, Blob } from "../pouf/media";
import { Button } from "../pouf/Button";
import type { Tone } from "../pouf/tone";

const TONES: Tone[] = ["pink", "purple", "blue", "mint", "yellow", "orange", "neutral"];

export default function Mount() {
  return (
    <PoufStage wide>
      <Card>
        <Stack gap="md">
          <Eyebrow>tone.ts · Pastel Tone System</Eyebrow>
          <Heading level={2}>Seven semantic pastel tones</Heading>
          <Text tone="muted">Uniform ink-on-pastel contrast across every 1st-Pouf button, badge, blob, and card.</Text>
          <Row gap="sm" wrap>
            {TONES.map((t) => (
              <Stack key={t} gap="xs" align="center">
                <Blob tone={t} size="md" />
                <Badge tone={t}>{t}</Badge>
                <Button tone={t} size="sm">{t}</Button>
              </Stack>
            ))}
          </Row>
        </Stack>
      </Card>
    </PoufStage>
  );
}
`,
      );
      continue;
    }

    if (slug === "numberinput-math") {
      writeOut(
        stageDir,
        "mounts/numberinput-math.tsx",
        `import { useState } from "react";
import { PoufStage } from "../wrapper";
import { Card } from "../pouf/surface";
import { Stack, Row } from "../pouf/layout";
import { Heading, Text, Eyebrow } from "../pouf/text";
import { NumberInput } from "../pouf/NumberInput";
import { Badge } from "../pouf/media";

export default function Mount() {
  const [qty, setQty] = useState(2.5);
  return (
    <PoufStage>
      <Card>
        <Stack gap="md">
          <Eyebrow>numberinput-math.ts</Eyebrow>
          <Heading level={3}>Floating-point safe stepping</Heading>
          <NumberInput label="Step by 0.25 (0 – 10)" value={qty} onChange={setQty} min={0} max={10} step={0.25} />
          <Row gap="sm" wrap>
            <Badge tone="purple">Value: {qty}</Badge>
            <Badge tone="mint">Step: 0.25</Badge>
            <Badge tone="blue">Range: 0 – 10</Badge>
          </Row>
          <Text tone="muted">Eliminates 0.1 + 0.2 drift and clamps out-of-range input cleanly.</Text>
        </Stack>
      </Card>
    </PoufStage>
  );
}
`,
      );
      continue;
    }

    const uiSpec = POUF_UI_DEMO_SPEC[slug];
    if (uiSpec) {
      const importNames = [...new Set(uiSpec.picks.map(([exp]) => exp))];
      const renderCalls = uiSpec.picks.map(
        ([exp, id], i) =>
          `      <div key={${i}} style={{ width: "100%", display: "flex", justifyContent: "center" }}>{(${exp}.find((d) => d.id === ${JSON.stringify(id)}) ?? ${exp}[0]).render()}</div>`,
      );
      writeOut(
        stageDir,
        `mounts/${slug}.tsx`,
        `import { PoufStage } from "../wrapper";
import { ${importNames.join(", ")} } from "../pouf/demos/${uiSpec.file}";

export default function Mount() {
  return (
    <PoufStage${uiSpec.wide ? " wide" : ""}>
${renderCalls.join("\n")}
    </PoufStage>
  );
}
`,
      );
      continue;
    }

    // Otherwise it's one of the 28 registry:block items
    const blockName = pascalBlock(slug);
    const compact = COMPACT_BLOCKS.has(slug);
    writeOut(
      stageDir,
      `mounts/${slug}.tsx`,
      `import { PoufStage } from "../wrapper";
import { ${blockName} } from "../pouf/blocks/${slug}";

export default function Mount() {
  return (
    <PoufStage mode="block"${compact ? " compact" : ""}>
      <${blockName} />
    </PoufStage>
  );
}
`,
    );
  }
  return poufItems.length;
}

const auraCount = generateAuraClash();
const moseCount = generateMose();
const poufCount = generateFirstPouf();
console.log(`Generated Jan-01 stages: auraclash (${auraCount}), mose (${moseCount}), firstpouf (${poufCount}).`);
