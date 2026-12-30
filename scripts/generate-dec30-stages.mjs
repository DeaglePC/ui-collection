/**
 * Generate isolated preview stages for the 3 Dec-30 MIT sources:
 *   - sakugavfx   (30 standalone zero-dependency anime VFX Web Components)
 *   - liquidesign (42 Base UI liquid-glass components, optical lens kernel & media-player block)
 *   - wobnimo     (20 living 3D WebGL2 raymarched mascot characters + 10-state interactive switcher)
 *
 * All component sources are extracted directly from src/data/items.json so CI builds are
 * 100% reproducible without network access.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const items = JSON.parse(readFileSync(join(root, "src/data/items.json"), "utf8"));

function stageHtml(id, title) {
  return `<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
    <title>${title}</title>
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
 * 1. SAKUGA VFX STAGE (30 items)
 * ============================================================================ */
const SAKUGA_STAGE_CSS = `html, body, #root {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #ffffff;
  color: #1d1a4a;
  font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}

.sakuga-stage-shell {
  position: relative;
  width: 100vw;
  height: 100vh;
  display: grid;
  place-items: center;
  overflow: hidden;
  background:
    radial-gradient(rgba(29, 26, 74, 0.08) 1px, transparent 1px) 0 0 / 18px 18px,
    linear-gradient(180deg, #ffffff 0%, #f8f7ff 100%);
}

.sakuga-fit-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 28px 36px;
  transform-origin: center center;
  will-change: transform;
}

.sakuga-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 20px;
}

.sakuga-said {
  min-height: 1.4em;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: #7c76a8;
  text-align: center;
}

html[data-fit="1"] .sakuga-said {
  display: none;
}

html[data-fit="1"] .sakuga-fit-box {
  padding: 18px 24px;
}

.stage-error {
  margin: 0;
  padding: 24px;
  font: 14px/1.6 ui-sans-serif, sans-serif;
  color: #1d1a4a;
}
`;

const SAKUGA_RUNNER_TSX = `import { useEffect, useRef, useState } from "react";

const scriptPromises = new Map<string, Promise<void>>();

function loadClassicScript(slug: string): Promise<void> {
  const existing = scriptPromises.get(slug);
  if (existing) return existing;
  const promise = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.dataset.sakuga = slug;
    script.src = \`./sakugavfx/\${slug}.js\`;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(\`Failed to load sakugavfx/\${slug}.js\`));
    document.head.appendChild(script);
  });
  scriptPromises.set(slug, promise);
  return promise;
}

export function SakugaDemo({
  slug,
  extraSlug,
  markup,
}: {
  slug: string;
  extraSlug?: string;
  markup: string;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const [said, setSaid] = useState("");
  const [ready, setReady] = useState(false);
  const [loadErr, setLoadErr] = useState<string | null>(null);
  const fit = document.documentElement.dataset.fit === "1";

  useEffect(() => {
    let cancelled = false;
    const deps = extraSlug ? [loadClassicScript(extraSlug), loadClassicScript(slug)] : [loadClassicScript(slug)];
    Promise.all(deps)
      .then(() => {
        if (!cancelled) setReady(true);
      })
      .catch((err) => {
        if (!cancelled) setLoadErr(err instanceof Error ? err.message : "Load error");
      });
    return () => {
      cancelled = true;
    };
  }, [slug, extraSlug]);

  useEffect(() => {
    if (!ready) return;
    const host = hostRef.current;
    if (!host) return;
    host.innerHTML = markup;
    const el = host.querySelector("#el") as any;
    const el2 = host.querySelector("#el2") as any;
    const go = host.querySelector("#go") as any;
    const timers: number[] = [];

    const onEvent = (label: string) => setSaid(label);

    if (slug === "button") {
      el?.addEventListener("click", () => {
        onEvent("click");
        timers.push(window.setTimeout(() => el.done?.(), 760));
      });
      el2?.addEventListener("click", () => onEvent("click (secondary)"));
    } else if (slug === "toast") {
      const fire = () => {
        el?.show?.("Saved successfully!");
        onEvent("toast shown");
      };
      go?.addEventListener("click", fire);
      if (!fit) {
        timers.push(window.setTimeout(fire, 420));
      }
    } else if (slug === "progress") {
      el?.addEventListener("sakuga:done", () => onEvent("sakuga:done"));
    } else if (slug === "command") {
      el?.addEventListener("execute", (e: any) => onEvent(\`Executed: \${e.detail?.item?.label || e.detail?.item || "command"}\`));
    } else if (slug === "agent-status") {
      el?.addEventListener("statechange", (e: any) => onEvent(\`State: \${e.detail?.state || ""}\`));
    } else if (slug === "pull-refresh") {
      el?.addEventListener("refresh", (e: any) => onEvent(\`Refreshed (#\${e.detail?.count ?? 1})\`));
    } else if (slug === "swipe-deck") {
      el?.addEventListener("swipe", (e: any) => onEvent(\`Swiped \${e.detail?.dir > 0 ? "right" : "left"}\`));
    } else if (slug === "copy") {
      el?.addEventListener("copy", (e: any) => onEvent(\`Copied: \${e.detail?.value || ""}\`));
    } else if (slug === "accordion") {
      el?.addEventListener("toggle", (e: any) => onEvent(e.detail?.open ? "Opened" : "Closed"));
    } else if (slug === "composer") {
      el?.addEventListener("send", (e: any) => onEvent(\`Sent: \${e.detail?.text || ""}\`));
    } else if (slug === "otp") {
      el?.addEventListener("complete", (e: any) => onEvent(\`Verified: \${e.detail?.code || ""}\`));
    } else if (slug === "dialog") {
      el?.addEventListener("close", (e: any) => onEvent(\`Closed (\${e.detail?.reason || "dismiss"})\`));
    } else if (slug === "hold-button") {
      el?.addEventListener("confirm", () => onEvent("Confirmed!"));
    } else if (slug === "notify-stack") {
      el?.addEventListener("clear", () => onEvent("Cleared stack"));
    } else if (slug === "popover") {
      el?.addEventListener("action", (e: any) => onEvent(\`Action: \${e.detail?.action || ""}\`));
    } else if (slug === "sortable") {
      el?.addEventListener("reorder", (e: any) => onEvent(\`Order: \${(e.detail?.items || []).join(", ")}\`));
    } else {
      el?.addEventListener("change", (e: any) => {
        const val = e.detail?.value ?? el.value ?? el.checked ?? "";
        onEvent(val !== "" ? \`Value: \${val}\` : "Changed");
      });
    }

    return () => {
      for (const id of timers) window.clearTimeout(id);
    };
  }, [ready, slug, markup, fit]);

  useEffect(() => {
    if (!ready) return;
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
    const t = window.setTimeout(updateScale, 150);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateScale);
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, [ready, slug, fit]);

  if (loadErr) {
    return <p className="stage-error" data-sakugavfx="error">{loadErr}</p>;
  }

  return (
    <div ref={boxRef} className="sakuga-fit-box" data-sakugavfx={ready ? "ok" : "loading"}>
      <div ref={hostRef} className="sakuga-row" />
      {!fit && <div className="sakuga-said" aria-live="polite">{said}</div>}
    </div>
  );
}
`;

const SAKUGA_STAGE_TSX = `import { Component, Suspense, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./stage.css";

const loaders = import.meta.glob("./mounts/*.tsx");

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-sakugavfx="error">Preview error: {this.state.error.message}</p>;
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
    createRoot(rootEl).render(<p className="stage-error" data-sakugavfx="error">Preview not found: {name || "unnamed"}</p>);
    return;
  }
  try {
    const mod = (await load()) as { default: () => ReactNode };
    const Mount = mod.default;
    createRoot(rootEl).render(
      <Boundary>
        <div className="sakuga-stage-shell">
          <Suspense fallback={null}>
            <Mount />
          </Suspense>
        </div>
      </Boundary>,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    createRoot(rootEl).render(<p className="stage-error" data-sakugavfx="error">Preview error: {message}</p>);
  }
}

void boot();
`;

function generateSakugaVFX() {
  const dir = join(root, "sakugavfx-src");
  const publicDir = join(root, "public/sakugavfx");
  rmSync(dir, { recursive: true, force: true });
  rmSync(publicDir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  mkdirSync(publicDir, { recursive: true });
  writeFileSync(join(root, "sakugavfx-stage.html"), stageHtml("sakugavfx", "Sakuga VFX 预览舞台"));
  writeOut(dir, "stage.css", SAKUGA_STAGE_CSS);
  writeOut(dir, "runner.tsx", SAKUGA_RUNNER_TSX);
  writeOut(dir, "stage.tsx", SAKUGA_STAGE_TSX);

  const sItems = items.filter((i) => i.sourceId === "sakugavfx");
  let count = 0;

  for (const item of sItems) {
    const slug = item.id.slice("sakugavfx-".length);
    const jsFile = (item.files || []).find((f) => f.path === `${slug}/${slug}.js`);
    const htmlFile = (item.files || []).find((f) => f.path === `${slug}/index.html`);
    if (!jsFile) throw new Error(`Missing ${slug}/${slug}.js in items.json`);

    writeOut(publicDir, `${slug}.js`, jsFile.content);

    const stageMatch = htmlFile?.content.match(/<div class="stage">([\s\S]*?)<\/div>/);
    const markup = stageMatch ? stageMatch[1].trim() : `<sakuga-${slug} id="el"></sakuga-${slug}>`;

    const needsButton = slug === "toast";
    const mountCode = `import { SakugaDemo } from "../runner";

const MARKUP = ${JSON.stringify(markup)};

export default function Mount() {
  return (
    <SakugaDemo
      slug=${JSON.stringify(slug)}
      ${needsButton ? 'extraSlug="button"\n      ' : ""}markup={MARKUP}
    />
  );
}
`;
    writeOut(dir, `mounts/${slug}.tsx`, mountCode);
    count++;
  }
  console.log(`generate-dec30-stages [sakugavfx]: ${count} mounts`);
}

/* ============================================================================
 * 2. LIQUI DESIGN STAGE (42 items)
 * ============================================================================ */
const LIQUI_TOKENS_CSS = `:root {
  --lq-radius: 16px;
  --lq-text: rgba(0, 0, 0, 0.85);
  --lq-text-dim: rgba(0, 0, 0, 0.5);
  --lq-tint: rgba(255, 255, 255, 0.48);
  --lq-tint-deep: rgba(255, 255, 255, 0.14);
  --lq-rim-hi: rgba(255, 255, 255, 0.85);
  --lq-rim-lo: rgba(255, 255, 255, 0.28);
  --lq-shadow: 0 24px 60px rgba(10, 15, 40, 0.35), 0 4px 14px rgba(10, 15, 40, 0.18);
  --lq-highlight: rgba(255, 255, 255, 0.5);
  --lq-control: rgba(255, 255, 255, 0.72);
  --lq-control-rim: rgba(28, 28, 40, 0.16);
  --lq-accent: #0088ff;
  --lq-danger: #ff383c;
  --lq-danger-text: #e0262b;
  --lq-scrim: rgba(12, 14, 28, 0.32);
}

[data-theme='dark'],
.dark {
  --lq-text: rgba(255, 255, 255, 0.85);
  --lq-text-dim: rgba(255, 255, 255, 0.55);
  --lq-tint: rgba(30, 32, 46, 0.62);
  --lq-tint-deep: rgba(18, 20, 32, 0.4);
  --lq-rim-hi: rgba(255, 255, 255, 0.5);
  --lq-rim-lo: rgba(255, 255, 255, 0.12);
  --lq-shadow: 0 24px 60px rgba(0, 0, 5, 0.55), 0 4px 14px rgba(0, 0, 5, 0.35);
  --lq-highlight: rgba(255, 255, 255, 0.18);
  --lq-control: rgba(126, 128, 146, 0.3);
  --lq-control-rim: rgba(255, 255, 255, 0.22);
  --lq-accent: #0091ff;
  --lq-danger: #ff4245;
  --lq-danger-text: #ff6467;
  --lq-scrim: rgba(0, 0, 6, 0.48);
}
`;

const LIQUI_STAGE_CSS = `@import "tailwindcss";
@source "./";
@import "./tokens.css";
@import "./glass/glass.css";

html, body, #root {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  color: var(--lq-text);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}

.liqui-backdrop-root {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  display: grid;
  place-items: center;
}

.liqui-art {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  background:
    radial-gradient(circle at 18% 22%, #ff5f6d 0%, rgba(255, 95, 109, 0) 48%),
    radial-gradient(circle at 82% 20%, #38bdf8 0%, rgba(56, 189, 248, 0) 52%),
    radial-gradient(circle at 52% 84%, #a855f7 0%, rgba(168, 85, 247, 0) 55%),
    radial-gradient(circle at 84% 78%, #fbbf24 0%, rgba(251, 191, 36, 0) 44%),
    linear-gradient(135deg, #1d4ed8 0%, #7c3aed 48%, #f43f5e 100%);
}

.liqui-art::before {
  content: "";
  position: absolute;
  inset: -20%;
  background:
    repeating-linear-gradient(
      -28deg,
      rgba(255, 255, 255, 0.22) 0px,
      rgba(255, 255, 255, 0.22) 14px,
      transparent 14px,
      transparent 44px
    );
  opacity: 0.48;
}

.liqui-art::after {
  content: "";
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 32% 62%, rgba(255, 255, 255, 0.42) 0 56px, transparent 58px),
    radial-gradient(circle at 70% 38%, rgba(15, 23, 42, 0.32) 0 74px, transparent 76px),
    repeating-linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.14) 0px,
      rgba(255, 255, 255, 0.14) 1px,
      transparent 1px,
      transparent 36px
    );
}

.liqui-fit-stage {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 28px;
  transform-origin: center center;
}

html[data-fit="1"] .liqui-fit-stage {
  padding: 16px;
}

.liqui-full-stage {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

.stage-error {
  margin: 0;
  padding: 24px;
  font: 14px/1.6 ui-sans-serif, sans-serif;
  color: #fff;
}
`;

const LIQUI_SHELL_TSX = `import { useEffect, useRef, type ReactNode } from "react";
import { LiquiBackdrop, LiquiThemeProvider } from "./glass/index";

function GeometricBackdrop() {
  return (
    <div className="liqui-art" aria-hidden="true">
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-55"
      >
        <defs>
          <linearGradient id="lq-g1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="50%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
          <linearGradient id="lq-g2" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2dd4bf" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
        <circle cx="170" cy="145" r="115" fill="url(#lq-g1)" opacity="0.88" />
        <rect x="440" y="60" width="240" height="240" rx="52" transform="rotate(16 560 180)" fill="url(#lq-g2)" opacity="0.82" />
        <circle cx="590" cy="390" r="130" fill="#f472b6" opacity="0.72" />
        <path d="M-20 390 Q 210 240 430 370 T 840 310" fill="none" stroke="#ffffff" strokeWidth="18" strokeOpacity="0.55" />
        <path d="M-20 430 Q 220 280 440 410 T 840 350" fill="none" stroke="#0f172a" strokeWidth="6" strokeOpacity="0.24" />
      </svg>
    </div>
  );
}

export function LiquiStageShell({
  children,
  fullBleed = false,
}: {
  children: ReactNode;
  fullBleed?: boolean;
}) {
  const fit = document.documentElement.dataset.fit === "1";
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (fullBleed) return;
    const box = boxRef.current;
    if (!box) return;
    const update = () => {
      box.style.transform = "none";
      const rect = box.getBoundingClientRect();
      const vw = window.innerWidth - (fit ? 16 : 32);
      const vh = window.innerHeight - (fit ? 16 : 32);
      if (rect.width > 0 && rect.height > 0) {
        const s = Math.min(1, vw / rect.width, vh / rect.height);
        box.style.transform = s < 0.99 ? \`scale(\${s.toFixed(3)})\` : "none";
      }
    };
    const ro = new ResizeObserver(update);
    ro.observe(box);
    window.addEventListener("resize", update);
    const raf = requestAnimationFrame(update);
    const t = window.setTimeout(update, 140);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, [fit, fullBleed]);

  if (fullBleed) {
    return (
      <LiquiThemeProvider>
        <div className="liqui-full-stage" data-liquidesign="ok">
          {children}
        </div>
      </LiquiThemeProvider>
    );
  }

  return (
    <LiquiThemeProvider>
      <LiquiBackdrop
        className="liqui-backdrop-root"
        backdrop={<GeometricBackdrop />}
        data-liquidesign="ok"
      >
        <div ref={boxRef} className="liqui-fit-stage">
          {children}
        </div>
      </LiquiBackdrop>
    </LiquiThemeProvider>
  );
}
`;

const LIQUI_LENS_DEMO_TSX = `import * as React from "react";
import {
  buildLensMaps,
  CONVEX,
  LensFilter,
  supportsRefraction,
  useLensLight,
} from "../lib/lens";

export default function LensInteractiveDemo() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [pos, setPos] = React.useState({ x: 0, y: 0 });
  const [dragging, setDragging] = React.useState(false);
  const dragOffset = React.useRef({ x: 0, y: 0 });
  const lightAngle = useLensLight();
  const filterId = React.useId().replace(/:/g, "");
  const W = 132;
  const H = 88;

  const maps = React.useMemo(
    () =>
      buildLensMaps({
        width: W,
        height: H,
        radius: 44,
        bezel: 22,
        surface: CONVEX,
        dpr: typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 2,
        curvature: 0.65,
        lightAngle,
      }),
    [lightAngle],
  );

  const canRefract = typeof window !== "undefined" && supportsRefraction();

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragOffset.current = { x: e.clientX - pos.x, y: e.clientY - pos.y };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const box = containerRef.current?.getBoundingClientRect();
    const maxX = box ? box.width / 2 - W / 2 - 8 : 110;
    const maxY = box ? box.height / 2 - H / 2 - 8 : 70;
    const nx = Math.max(-maxX, Math.min(maxX, e.clientX - dragOffset.current.x));
    const ny = Math.max(-maxY, Math.min(maxY, e.clientY - dragOffset.current.y));
    setPos({ x: nx, y: ny });
  };

  const onPointerUp = () => setDragging(false);

  return (
    <div
      ref={containerRef}
      className="relative flex h-[220px] w-[340px] select-none items-center justify-center overflow-hidden rounded-[22px] border border-white/35 bg-white/15 shadow-2xl"
    >
      {/* Optical calibration pattern beneath the draggable lens */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-4 text-white">
        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em] opacity-90">
          <span>LIQUI OPTICS</span>
          <span>IOR 1.50</span>
        </div>
        <div className="grid grid-cols-6 gap-2 opacity-80">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="h-6 rounded-md"
              style={{
                background: i % 3 === 0 ? "#fde047" : i % 3 === 1 ? "#38bdf8" : "#fb7185",
              }}
            />
          ))}
        </div>
        <div className="flex items-center justify-between text-[11px] font-medium opacity-85">
          <span>Drag optical lens</span>
          <span>Zero WebGL</span>
        </div>
      </div>

      <LensFilter
        id={filterId}
        maps={maps}
        width={W}
        height={H}
        scale={dragging ? 26 : 20}
        blur={0.45}
        specularOpacity={0.9}
        specularSaturation={3.5}
        dispersion={0.14}
      />

      <div
        role="slider"
        aria-label="Draggable optical glass lens"
        aria-valuenow={Math.round(pos.x)}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        style={{
          width: W,
          height: H,
          transform: \`translate3d(\${pos.x}px, \${pos.y}px, 0) scale(\${dragging ? 1.06 : 1})\`,
          backdropFilter: canRefract ? \`url(#\${filterId})\` : "blur(10px) saturate(1.4)",
          WebkitBackdropFilter: "blur(10px) saturate(1.4)",
          transition: dragging ? "none" : "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="relative z-10 flex cursor-grab items-center justify-center rounded-full shadow-[0_18px_40px_rgba(10,15,40,0.34)] active:cursor-grabbing"
      >
        <img
          src={maps.specular}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full rounded-full"
        />
        <span className="relative z-10 rounded-full bg-black/25 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-xs">
          Lens
        </span>
      </div>
    </div>
  );
}
`;

const LIQUI_MEDIA_PLAYER_MOUNT_TSX = `import { useEffect, useRef } from "react";
import MediaPlayer from "../components/media-player/media-player";
import { LiquiStageShell } from "../shell";

export default function Mount() {
  const fit = document.documentElement.dataset.fit === "1";
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!fit || !frameRef.current) return;
    const el = frameRef.current;
    const update = () => {
      const s = Math.min(window.innerWidth / 960, window.innerHeight / 600);
      el.style.transform = \`scale(\${s.toFixed(4)})\`;
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [fit]);

  if (fit) {
    return (
      <LiquiStageShell fullBleed>
        <div className="flex h-screen w-screen items-center justify-center overflow-hidden bg-[#11131d]">
          <div
            ref={frameRef}
            style={{ width: 960, height: 600, transformOrigin: "center center" }}
            className="h-[600px] w-[960px] shrink-0 overflow-hidden"
          >
            <MediaPlayer />
          </div>
        </div>
      </LiquiStageShell>
    );
  }

  return (
    <LiquiStageShell fullBleed>
      <div className="h-screen w-screen overflow-hidden">
        <MediaPlayer />
      </div>
    </LiquiStageShell>
  );
}
`;

const LIQUI_STAGE_TSX = `import { Component, Suspense, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./stage.css";

const loaders = import.meta.glob("./mounts/*.tsx");

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-liquidesign="error">Preview error: {this.state.error.message}</p>;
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
    createRoot(rootEl).render(<p className="stage-error" data-liquidesign="error">Preview not found: {name || "unnamed"}</p>);
    return;
  }
  try {
    const mod = (await load()) as { default: () => ReactNode };
    const Mount = mod.default;
    createRoot(rootEl).render(
      <Boundary>
        <Suspense fallback={null}>
          <Mount />
        </Suspense>
      </Boundary>,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    createRoot(rootEl).render(<p className="stage-error" data-liquidesign="error">Preview error: {message}</p>);
  }
}

void boot();
`;

function rewriteLiquiImports(relPath, content) {
  // Compute relative prefix from relPath (e.g. "ui/button.tsx" -> "..", "components/media-player/x.tsx" -> "../..")
  const depth = relPath.split("/").length - 1;
  const up = depth === 0 ? "." : "../".repeat(depth).slice(0, -1);
  let out = content;
  out = out.replace(/from\s+(["'])@liqui-design\/glass\1/g, `from $1${up}/glass/index$1`);
  out = out.replace(/from\s+(["'])@\/lib\/utils\1/g, `from $1${up}/lib/utils$1`);
  out = out.replace(/from\s+(["'])@\/lib\/lens\1/g, `from $1${up}/lib/lens$1`);
  out = out.replace(/from\s+(["'])@\/registry\/liqui\/([^"']+)\1/g, `from $1${up}/$2$1`);
  // Prevent intentional 404 test image in avatar-demo from polluting browser network console
  if (relPath === "examples/avatar-demo.tsx") {
    out = out.replace('src="/nothing-here.png"', 'src=""');
  }
  return out;
}

function generateLiquiDesign() {
  const dir = join(root, "liquidesign-src");
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(root, "liquidesign-stage.html"), stageHtml("liquidesign", "Liqui Design 预览舞台"));
  writeOut(dir, "tokens.css", LIQUI_TOKENS_CSS);
  writeOut(dir, "stage.css", LIQUI_STAGE_CSS);
  writeOut(dir, "shell.tsx", LIQUI_SHELL_TSX);
  writeOut(dir, "stage.tsx", LIQUI_STAGE_TSX);

  const lItems = items.filter((i) => i.sourceId === "liquidesign");
  const written = new Set();

  for (const item of lItems) {
    for (const file of item.files || []) {
      let targetRel = "";
      if (file.path.startsWith("packages/glass/src/")) {
        targetRel = `glass/${file.path.slice("packages/glass/src/".length)}`;
      } else if (file.path.startsWith("registry/liqui/")) {
        targetRel = file.path.slice("registry/liqui/".length);
      }
      if (!targetRel || written.has(targetRel)) continue;
      written.add(targetRel);
      const rewritten = targetRel.startsWith("glass/")
        ? file.content
        : rewriteLiquiImports(targetRel, file.content);
      writeOut(dir, targetRel, rewritten);
    }
  }

  writeOut(dir, "examples/lens-demo.tsx", LIQUI_LENS_DEMO_TSX);

  let count = 0;
  for (const item of lItems) {
    const slug = item.id.slice("liquidesign-".length);
    if (slug === "media-player") {
      writeOut(dir, `mounts/${slug}.tsx`, LIQUI_MEDIA_PLAYER_MOUNT_TSX);
    } else if (slug === "lens") {
      writeOut(
        dir,
        `mounts/${slug}.tsx`,
        `import LensInteractiveDemo from "../examples/lens-demo";
import { LiquiStageShell } from "../shell";

export default function Mount() {
  return (
    <LiquiStageShell>
      <LensInteractiveDemo />
    </LiquiStageShell>
  );
}
`,
      );
    } else {
      writeOut(
        dir,
        `mounts/${slug}.tsx`,
        `import Demo from "../examples/${slug}-demo";
import { LiquiStageShell } from "../shell";

export default function Mount() {
  return (
    <LiquiStageShell>
      <Demo />
    </LiquiStageShell>
  );
}
`,
      );
    }
    count++;
  }
  console.log(`generate-dec30-stages [liquidesign]: ${count} mounts`);
}

/* ============================================================================
 * 3. WOBNIMO STAGE (20 items)
 * ============================================================================ */
const WOBNIMO_STAGE_CSS = `html, body, #root {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}

.wobnimo-shell {
  position: relative;
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  user-select: none;
}

.wobnimo-header {
  position: absolute;
  top: 16px;
  left: 18px;
  right: 18px;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  pointer-events: none;
}

.wobnimo-title {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.wobnimo-name {
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #18181b;
}

.wobnimo-state-pill {
  font-size: 11px;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(24, 24, 27, 0.08);
  color: #3f3f46;
  backdrop-filter: blur(8px);
}

.wobnimo-hint {
  font-size: 12px;
  color: #52525b;
  background: rgba(255, 255, 255, 0.65);
  border: 1px solid rgba(24, 24, 27, 0.07);
  padding: 4px 10px;
  border-radius: 999px;
  backdrop-filter: blur(8px);
}

.wobnimo-canvas-wrap {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.wobnimo-canvas-wrap canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.wobnimo-bar {
  position: absolute;
  bottom: 14px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 4;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
  max-width: min(700px, calc(100vw - 24px));
  padding: 8px 10px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid rgba(24, 24, 27, 0.1);
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.1);
  backdrop-filter: blur(12px);
}

.wobnimo-btn {
  appearance: none;
  border: 1px solid rgba(24, 24, 27, 0.1);
  background: rgba(255, 255, 255, 0.75);
  color: #27272a;
  font: 600 12px/1 -apple-system, BlinkMacSystemFont, "Inter", sans-serif;
  padding: 7px 11px;
  border-radius: 999px;
  cursor: pointer;
  transition: transform 140ms ease, background 140ms ease, color 140ms ease, border-color 140ms ease;
}

.wobnimo-btn:hover {
  background: #ffffff;
  transform: translateY(-1px);
}

.wobnimo-btn[data-active="true"] {
  background: #18181b;
  border-color: #18181b;
  color: #ffffff;
}

.wobnimo-fallback {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 20px 24px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(24, 24, 27, 0.1);
  color: #27272a;
  font-size: 13px;
  text-align: center;
}

.stage-error {
  margin: 0;
  padding: 24px;
  font: 14px/1.6 ui-sans-serif, sans-serif;
  color: #18181b;
}
`;

const WOBNIMO_VIEW_TSX = `import { useEffect, useRef, useState } from "react";
import { isSupported, Mascot, type CharacterSpec, type MascotState } from "./engine/index";

const AGENT_STATES: ReadonlyArray<{ id: MascotState; label: string }> = [
  { id: "idle", label: "Idle" },
  { id: "thinking", label: "Thinking" },
  { id: "listening", label: "Listening" },
  { id: "speaking", label: "Speaking" },
  { id: "working", label: "Working" },
  { id: "error", label: "Error" },
  { id: "surprised", label: "Surprised" },
  { id: "celebrating", label: "Celebrating" },
  { id: "sad", label: "Sad" },
  { id: "sleeping", label: "Sleeping" },
];

export function WobnimoCharacterView({ spec }: { spec: CharacterSpec }) {
  const sp = new URLSearchParams(location.search);
  const fit = sp.get("fit") === "1";

  const [state, setState] = useState<MascotState>("idle");
  const [ready, setReady] = useState(false);
  const [supported] = useState(() => isSupported());
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mascotRef = useRef<Mascot | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !supported) return;
    let disposed = false;

    const mascot = new Mascot(canvas, spec, {
      state: "idle",
      interactive: true,
      effects: true,
      maxPixelRatio: fit ? 1.5 : 2,
      framing: fit ? 1.06 : 1.12,
      floor: 0.9,
      respectReducedMotion: false,
    });
    mascotRef.current = mascot;
    const offReady = mascot.on("ready", () => {
      if (!disposed) setReady(true);
    });

    const onVis = () => {
      if (document.hidden) mascot.pause();
      else mascot.resume();
    };
    const onHide = () => {
      mascot.dispose();
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pagehide", onHide);

    return () => {
      disposed = true;
      offReady();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pagehide", onHide);
      mascot.dispose();
      mascotRef.current = null;
    };
  }, [spec, fit, supported]);

  useEffect(() => {
    mascotRef.current?.setState(state);
  }, [state]);

  const accent = spec.accent || "#4f7cff";
  const bg = \`radial-gradient(circle at 50% 42%, \${accent}26 0%, \${accent}0c 44%, #f4f5f8 100%)\`;

  return (
    <div
      className="wobnimo-shell"
      style={{ background: bg }}
      data-wobnimo={supported ? (ready ? "ready" : "loading") : "fallback"}
      data-state={state}
    >
      {!fit && (
        <div className="wobnimo-header">
          <div className="wobnimo-title">
            <span className="wobnimo-name">{spec.name}</span>
            <span className="wobnimo-state-pill">
              {AGENT_STATES.find((s) => s.id === state)?.label || state}
            </span>
          </div>
          <span className="wobnimo-hint">Move cursor · Click to poke</span>
        </div>
      )}

      {supported ? (
        <div
          className="wobnimo-canvas-wrap"
          style={
            fit
              ? { width: "min(88vw, 88vh)", height: "min(88vw, 88vh)" }
              : { width: "min(68vw, 56vh)", height: "min(68vw, 56vh)", marginBottom: 42 }
          }
        >
          <canvas ref={canvasRef} />
        </div>
      ) : (
        <div className="wobnimo-fallback">
          <strong>{spec.name}</strong>
          <span>WebGL2 is required for 3D SDF raymarching.</span>
        </div>
      )}

      {!fit && (
        <div className="wobnimo-bar" role="toolbar" aria-label="AI Agent states">
          {AGENT_STATES.map((s) => (
            <button
              key={s.id}
              type="button"
              className="wobnimo-btn"
              data-active={state === s.id}
              onClick={() => setState(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
`;

const WOBNIMO_STAGE_TSX = `import { Component, Suspense, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./stage.css";

const loaders = import.meta.glob("./mounts/*.tsx");

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-wobnimo="error">Preview error: {this.state.error.message}</p>;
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
    createRoot(rootEl).render(<p className="stage-error" data-wobnimo="error">Preview not found: {name || "unnamed"}</p>);
    return;
  }
  try {
    const mod = (await load()) as { default: () => ReactNode };
    const Mount = mod.default;
    createRoot(rootEl).render(
      <Boundary>
        <Suspense fallback={null}>
          <Mount />
        </Suspense>
      </Boundary>,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    createRoot(rootEl).render(<p className="stage-error" data-wobnimo="error">Preview error: {message}</p>);
  }
}

void boot();
`;

function generateWobnimo() {
  const dir = join(root, "wobnimo-src");
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(root, "wobnimo-stage.html"), stageHtml("wobnimo", "Wobnimo 3D 吉祥物预览舞台"));
  writeOut(dir, "stage.css", WOBNIMO_STAGE_CSS);
  writeOut(dir, "view.tsx", WOBNIMO_VIEW_TSX);
  writeOut(dir, "stage.tsx", WOBNIMO_STAGE_TSX);

  const wItems = items.filter((i) => i.sourceId === "wobnimo");
  const written = new Set();

  for (const item of wItems) {
    for (const file of item.files || []) {
      if (file.path.startsWith("packages/engine/src/")) {
        const rel = `engine/${file.path.slice("packages/engine/src/".length)}`;
        if (!written.has(rel)) {
          written.add(rel);
          writeOut(dir, rel, file.content);
        }
      } else if (file.path.startsWith("packages/characters/src/") && !file.path.endsWith("/index.ts")) {
        const rel = `characters/${file.path.slice("packages/characters/src/".length)}`;
        if (!written.has(rel)) {
          written.add(rel);
          const rewritten = file.content.replace(/from\s+(['"])@wobnimo\/engine\1/g, "from $1../engine/index$1");
          writeOut(dir, rel, rewritten);
        }
      }
    }
  }

  let count = 0;
  for (const item of wItems) {
    const slug = item.id.slice("wobnimo-".length);
    writeOut(
      dir,
      `mounts/${slug}.tsx`,
      `import { ${slug} } from "../characters/${slug}";
import { WobnimoCharacterView } from "../view";

export default function Mount() {
  return <WobnimoCharacterView spec={${slug}} />;
}
`,
    );
    count++;
  }
  console.log(`generate-dec30-stages [wobnimo]: ${count} mounts`);
}

generateSakugaVFX();
generateLiquiDesign();
generateWobnimo();
