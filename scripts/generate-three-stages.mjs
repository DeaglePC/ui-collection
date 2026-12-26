/**
 * Generate isolated preview stages for the 3 newly indexed MIT sources:
 *   - liquidglass (22 WebGL2 refractive glass components)
 *   - spimi       (52 interactive / 3D / motion / shader components with upstream demos)
 *   - shadercn    (33 WebGPU TypeGPU+vgpu shader orbs with animated Canvas2D fallback)
 *
 * All component sources are extracted directly from src/data/items.json so CI builds
 * are 100% reproducible without external network access.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const items = JSON.parse(readFileSync(join(root, "src/data/items.json"), "utf8"));

function posix(p) {
  return p.split("\\").join("/");
}

function relImport(fromFile, target) {
  const fromDir = posix(dirname(fromFile));
  let rel = posix(relative(fromDir, target));
  if (!rel.startsWith(".")) rel = `./${rel}`;
  return rel;
}

function stageHtml(id, title) {
  return `<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/${id}-src/stage.tsx"></script>
  </body>
</html>
`;
}

/* ============================================================================
 * 1. LIQUID GLASS UI STAGE
 * ============================================================================ */
const LG_INDEX_TS = `export { GlassButton, type GlassButtonProps, type GlassButtonSize } from './glass-button'
export { GlassActionButton, type GlassActionButtonProps, type GlassActionState, type GlassActionSweep } from './glass-action-button'
export { GlassTabs, type GlassTabsProps, type GlassTabOption } from './glass-tabs'
export { GlassBadge, type GlassBadgeProps } from './glass-badge'
export { GlassSlideToConfirm, type GlassSlideToConfirmProps, type GlassSlideState, type GlassSlideSize } from './glass-slide-to-confirm'
export { GlassCard, type GlassCardProps } from './glass-card'
export {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassButtonGroupText,
  type GlassButtonGroupProps,
  type GlassButtonGroupItemProps,
  type GlassButtonGroupSize,
  type GlassButtonGroupOrientation,
} from './glass-button-group'
export { GlassLens, type GlassLensProps } from './glass-lens'
export { GlassPopupAnchor, GlassPopupSurface, GlassPopupText, useGlassPopup, type GlassPopup, type GlassPopupFrom, type GlassPopupOpening } from './glass-popup'
export { setGlassTempo, glassTempo, QUICK, type GlassTempo } from './engine'
export { GlassCounter, REEL, type GlassCounterProps } from './glass-counter'
export { GlassSurfaceProvider, useGlassSurface, type GlassSurface } from './glass-surface'
export { GlassLayer, GlassStyles, GlassSwap, GlassReveal, GLASS_REVEAL, followGlass, GLASS_CSS, useGlassTempo, type GlassLayerProps, type GlassMaterial, type GlassDroplet, type GlassOptics } from './glass-layer'
`;

const LG_HUGEICONS_SHIM = `import type { ComponentType, SVGProps } from "react";
import {
  AlarmClock,
  Archive,
  ArrowLeft,
  ArrowUp,
  Bell,
  BellOff,
  ChevronDown,
  Circle,
  Clock,
  Cloud,
  Copy,
  Download,
  Ellipsis,
  Flag,
  Folder,
  FolderInput,
  Heart,
  LayoutGrid,
  Library,
  Link2,
  Mail,
  MailOpen,
  Moon,
  Music,
  Navigation,
  Pencil,
  Play,
  RotateCcw,
  Share2,
  Sunrise,
  Tag,
  Trash2,
  User,
  Users,
  Zap,
} from "lucide-react";

type LucideComp = ComponentType<SVGProps<SVGSVGElement> & { size?: number | string; strokeWidth?: number | string }>;

export function HugeiconsIcon({
  icon: Icon = Circle,
  size = 18,
  strokeWidth = 1.9,
  className,
  ...rest
}: {
  icon?: LucideComp;
  size?: number | string;
  strokeWidth?: number | string;
  className?: string;
  [key: string]: unknown;
}) {
  return <Icon size={size} strokeWidth={strokeWidth} className={className} {...(rest as Record<string, unknown>)} />;
}

export const AlarmClockIcon = AlarmClock;
export const ArchiveIcon = Archive;
export const ArrowLeft02Icon = ArrowLeft;
export const ArrowUp02Icon = ArrowUp;
export const BellOffIcon = BellOff;
export const ChevronDownIcon = ChevronDown;
export const Clock01Icon = Clock;
export const CloudIcon = Cloud;
export const CopyIcon = Copy;
export const Delete02Icon = Trash2;
export const Download01Icon = Download;
export const EllipsisIcon = Ellipsis;
export const FavouriteIcon = Heart;
export const Flag02Icon = Flag;
export const Folder01Icon = Folder;
export const FolderInputIcon = FolderInput;
export const HeartIcon = Heart;
export const LayoutGridIcon = LayoutGrid;
export const LibraryIcon = Library;
export const Link02Icon = Link2;
export const Mail01Icon = Mail;
export const MailOpenIcon = MailOpen;
export const MoonIcon = Moon;
export const MusicNote03Icon = Music;
export const NavigationIcon = Navigation;
export const Notification01Icon = Bell;
export const PencilIcon = Pencil;
export const PlayIcon = Play;
export const RotateCcwIcon = RotateCcw;
export const Share08Icon = Share2;
export const SunriseIcon = Sunrise;
export const Tag01Icon = Tag;
export const UserIcon = User;
export const UsersIcon = Users;
export const ZapIcon = Zap;
`;

const LG_STAGE_CSS = `@import "tailwindcss" source(none);
@source "./components";
@source "./demos";
@source "./mounts";
@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));

:root {
  --stage: #edf0f5;
  --surface: #ffffff;
  --background: #edf0f5;
  --foreground: #121318;
  --glass-surface: #edf0f5;
  --brand: #007aff;
  --ring: #007aff;
}

html, body, #root {
  margin: 0;
  width: 100%;
  min-height: 100%;
  background: var(--stage);
  color: var(--foreground);
  font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}

.lg-stage {
  position: relative;
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 20px;
  box-sizing: border-box;
  overflow: hidden;
  background:
    radial-gradient(circle at 22% 24%, rgba(56, 189, 248, 0.34), transparent 44%),
    radial-gradient(circle at 78% 28%, rgba(168, 85, 247, 0.28), transparent 46%),
    radial-gradient(circle at 52% 82%, rgba(251, 146, 60, 0.26), transparent 48%),
    linear-gradient(135deg, #f3f5fa 0%, #e7ecf4 50%, #edf1f7 100%);
}

.lg-stage-grid {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(to right, rgba(15, 23, 42, 0.06) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(15, 23, 42, 0.06) 1px, transparent 1px);
  background-size: 32px 32px;
  mask-image: radial-gradient(ellipse 75% 75% at 50% 50%, #000 45%, transparent 100%);
}

.lg-stage-inner {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 600px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stage-error {
  margin: 0;
  padding: 24px;
  font: 14px/1.6 ui-sans-serif, sans-serif;
  color: #1f2937;
}
`;

const LG_STAGE_TSX = `import { Component, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./stage.css";

const loaders = import.meta.glob("./mounts/*.tsx");

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-liquidglass="error">Preview error: {this.state.error.message}</p>;
    }
    return this.props.children;
  }
}

function setupFit(fit: boolean) {
  if (!fit) return;
  const style = document.createElement("style");
  style.textContent = "html,body,#root{overflow:hidden!important;height:100%!important;scrollbar-width:none!important}.lg-stage{min-height:100vh!important;padding:10px 12px!important}";
  document.head.appendChild(style);
  const rescale = () => {
    const body = document.body;
    const inner = document.querySelector<HTMLElement>(".lg-stage-inner");
    if (!body || !inner) return;
    body.style.zoom = "1";
    const vw = window.innerWidth || 1;
    const vh = window.innerHeight || 1;
    const rect = inner.getBoundingClientRect();
    const sw = Math.max(rect.width + 24, 1);
    const sh = Math.max(rect.height + 24, 1);
    const scale = Math.max(0.42, Math.min(1, vw / sw, vh / sh));
    if (scale < 0.99) body.style.zoom = scale.toFixed(3);
  };
  window.addEventListener("resize", rescale);
  setTimeout(() => { rescale(); requestAnimationFrame(rescale); setTimeout(rescale, 280); }, 60);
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
    createRoot(rootEl).render(<p className="stage-error" data-liquidglass="error">Preview not found: {name || "unnamed"}</p>);
    return;
  }
  try {
    const mod = (await load()) as { default: () => ReactNode };
    const Mount = mod.default;
    createRoot(rootEl).render(
      <Boundary>
        <div data-liquidglass="ok" style={{ minHeight: "100%", width: "100%" }}>
          <Mount />
        </div>
      </Boundary>,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    createRoot(rootEl).render(<p className="stage-error" data-liquidglass="error">Preview error: {message}</p>);
  }
}

void boot();
`;

function generateLiquidGlassStage() {
  const dir = join(root, "liquidglass-src");
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(join(dir, "components/liquid-glass"), { recursive: true });
  mkdirSync(join(dir, "demos"), { recursive: true });
  mkdirSync(join(dir, "mounts"), { recursive: true });
  mkdirSync(join(dir, "shims"), { recursive: true });

  writeFileSync(join(dir, "stage.css"), LG_STAGE_CSS);
  writeFileSync(join(dir, "stage.tsx"), LG_STAGE_TSX);
  writeFileSync(join(dir, "shims/hugeicons.tsx"), LG_HUGEICONS_SHIM);
  writeFileSync(join(dir, "components/liquid-glass/index.ts"), LG_INDEX_TS);
  writeFileSync(join(root, "liquidglass-stage.html"), stageHtml("liquidglass", "Liquid Glass UI"));

  const lgItems = items.filter((it) => it.sourceId === "liquidglass");
  let count = 0;

  for (const item of lgItems) {
    const slug = item.id.replace(/^liquidglass-/, "");
    let demoRel = "";

    for (const f of item.files || []) {
      if (!f.content) continue;
      let code = f.content.replace(/^["']use client["'];?\s*/m, "");

      if (f.path.startsWith("demos/")) {
        demoRel = f.path;
        code = code.replace(/from\s+["']@hugeicons\/(?:react|core-free-icons)["']/g, `from "${relImport(f.path, "shims/hugeicons")}"`);
        code = code.replace(
          /from\s+(["'])@\/components\/liquid-glass(?:\/([^"']+))?\1/g,
          (_all, q, sub) => `from ${q}${relImport(f.path, sub ? `components/liquid-glass/${sub}` : "components/liquid-glass/index")}${q}`,
        );
      } else {
        code = code.replace(
          /from\s+(["'])@\/components\/liquid-glass(?:\/([^"']+))?\1/g,
          (_all, q, sub) => `from ${q}${relImport(f.path, sub ? `components/liquid-glass/${sub}` : "components/liquid-glass/index")}${q}`,
        );
      }

      const dest = join(dir, f.path);
      mkdirSync(dirname(dest), { recursive: true });
      writeFileSync(dest, code);
    }

    if (!demoRel) throw new Error(`No demo found for liquidglass/${slug}`);
    const importPath = relImport(`mounts/${slug}.tsx`, demoRel.replace(/\.tsx?$/, ""));
    const mountCode = `import Demo from "${importPath}";

export default function Mount() {
  return (
    <div className="lg-stage">
      <div className="lg-stage-grid" aria-hidden="true" />
      <div className="lg-stage-inner">
        <Demo />
      </div>
    </div>
  );
}
`;
    writeFileSync(join(dir, "mounts", `${slug}.tsx`), mountCode);
    count++;
  }
  return count;
}

/* ============================================================================
 * 2. SPIMI UI STAGE
 * ============================================================================ */
const SPIMI_STAGE_CSS = `@import "tailwindcss" source(none);
@source "./components";
@source "./mounts";

:root {
  --bg: #ececed;
  --bg-2: #e2e2e4;
  --card: #dededf;
  --card-hi: #d6d6d8;
  --ink: #111113;
  --odd: #1539ff;
  --warm: #fe8500;
  --warm-deep: #e46f00;
  --warm-soft: #ffe2c2;
  --ink-soft: rgba(17, 17, 19, 0.64);
  --ink-faint: rgba(17, 17, 19, 0.44);
  --line: rgba(17, 17, 19, 0.09);
  --stage: #d9d9d9;
  --code-bg: #141416;
  --radius: 18px;
  --font-display: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-sans: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-ui-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  --sans: var(--font-sans);
  --mono: var(--font-ui-mono);
}

*, *::before, *::after {
  box-sizing: border-box;
}

html, body, #root {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  background: var(--stage);
  color: var(--ink);
  font-family: var(--sans);
  -webkit-font-smoothing: antialiased;
  overflow: hidden;
}

.spimi-stage {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--stage);
}

.stage-error {
  margin: 0;
  padding: 24px;
  font: 14px/1.6 ui-sans-serif, sans-serif;
  color: #111113;
}
`;

const SPIMI_STAGE_TSX = `import { Component, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./stage.css";

const loaders = import.meta.glob("./mounts/*.tsx");

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-spimi="error">Preview error: {this.state.error.message}</p>;
    }
    return this.props.children;
  }
}

async function boot() {
  const rootEl = document.getElementById("root");
  if (!rootEl) return;
  const sp = new URLSearchParams(location.search);
  const name = sp.get("name") || "";
  enableStageEn(rootEl);
  const load = loaders[\`./mounts/\${name}.tsx\`];
  if (!name || !load) {
    createRoot(rootEl).render(<p className="stage-error" data-spimi="error">Preview not found: {name || "unnamed"}</p>);
    return;
  }
  try {
    const mod = (await load()) as { default: () => ReactNode };
    const Mount = mod.default;
    createRoot(rootEl).render(
      <Boundary>
        <div data-spimi="ok" style={{ width: "100%", height: "100%", position: "relative" }}>
          <Mount />
        </div>
      </Boundary>,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    createRoot(rootEl).render(<p className="stage-error" data-spimi="error">Preview error: {message}</p>);
  }
}

void boot();
`;

// Offline-safe visual preview for seamless-loop so card/detail never looks blank when external video is blocked/offline
const SEAMLESS_LOOP_MOUNT = `import { useEffect, useRef } from "react";
import { SeamlessLoop } from "../components/spimi/seamless-loop/seamless-loop";

const SRC = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

export default function Mount() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    const t0 = performance.now();
    const render = (now: number) => {
      const w = (c.width = Math.max(1, c.clientWidth || 480));
      const h = (c.height = Math.max(1, c.clientHeight || 320));
      const t = (now - t0) / 1000;
      ctx.fillStyle = "#0b0d14";
      ctx.fillRect(0, 0, w, h);
      const blobs = [
        { x: 0.32 + Math.sin(t * 0.75) * 0.22, y: 0.45 + Math.cos(t * 0.55) * 0.2, r: 0.52, color: "#fe8500" },
        { x: 0.68 + Math.cos(t * 0.62) * 0.22, y: 0.55 + Math.sin(t * 0.82) * 0.2, r: 0.54, color: "#1539ff" },
        { x: 0.5 + Math.sin(t * 0.48 + 1.4) * 0.24, y: 0.38 + Math.cos(t * 0.68) * 0.22, r: 0.46, color: "#ec4899" },
      ];
      ctx.globalCompositeOperation = "screen";
      for (const b of blobs) {
        const g = ctx.createRadialGradient(w * b.x, h * b.y, 0, w * b.x, h * b.y, Math.max(w, h) * b.r);
        g.addColorStop(0, b.color);
        g.addColorStop(1, "transparent");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }
      ctx.globalCompositeOperation = "source-over";
      // Subtle seam-crossfade timeline indicator
      const p1 = (t * 0.22) % 1;
      const p2 = (p1 + 0.5) % 1;
      const barW = Math.min(w * 0.52, 220);
      const bx = (w - barW) / 2;
      const by = h - 22;
      ctx.fillStyle = "rgba(255,255,255,0.16)";
      ctx.fillRect(bx, by, barW, 3);
      ctx.fillStyle = "rgba(255,255,255,0.78)";
      ctx.fillRect(bx + p1 * (barW - 28), by, 28, 3);
      ctx.fillStyle = "rgba(254,133,0,0.85)";
      ctx.fillRect(bx + p2 * (barW - 28), by - 5, 28, 3);
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="spimi-stage" style={{ background: "#0b0d14" }}>
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 0 }} />
      <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>
        <SeamlessLoop src={SRC} fade={0.7} rate={0.85} fit="cover" />
      </div>
    </div>
  );
}
`;

function generateSpimiStage() {
  const dir = join(root, "spimi-src");
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(join(dir, "components/spimi"), { recursive: true });
  mkdirSync(join(dir, "mounts"), { recursive: true });

  writeFileSync(join(dir, "stage.css"), SPIMI_STAGE_CSS);
  writeFileSync(join(dir, "stage.tsx"), SPIMI_STAGE_TSX);
  writeFileSync(join(root, "spimi-stage.html"), stageHtml("spimi", "SPIMI UI"));

  const spimiItems = items.filter((it) => it.sourceId === "spimi");
  let count = 0;

  for (const item of spimiItems) {
    const slug = item.id.replace(/^spimi-/, "");
    let demoRel = "";

    for (const f of item.files || []) {
      if (!f.content) continue;
      let code = f.content.replace(/^["']use client["'];?\s*/m, "");
      // A frame timestamp can predate the effect that initialized t0.
      // Clamp preview progress so the first frame never renders "0-1 %".
      if (f.path.endsWith("/route-preloader.tsx")) {
        code = code.replace("const goal = Math.min(cap, target());", "const goal = clamp01(Math.min(cap, target()));");
      }
      if (f.path.endsWith("/demo.tsx")) demoRel = f.path;
      const dest = join(dir, f.path);
      mkdirSync(dirname(dest), { recursive: true });
      writeFileSync(dest, code);
    }

    if (!demoRel) throw new Error(`No demo.tsx found for spimi/${slug}`);
    if (slug === "seamless-loop") {
      writeFileSync(join(dir, "mounts", `${slug}.tsx`), SEAMLESS_LOOP_MOUNT);
    } else {
      const importPath = relImport(`mounts/${slug}.tsx`, demoRel.replace(/\.tsx?$/, ""));
      const mountCode = `import Demo from "${importPath}";

export default function Mount() {
  return (
    <div className="spimi-stage">
      <Demo />
    </div>
  );
}
`;
      writeFileSync(join(dir, "mounts", `${slug}.tsx`), mountCode);
    }
    count++;
  }
  return count;
}

/* ============================================================================
 * 3. SHADERCN STAGE (Live WebGPU vgpu+TypeGPU + Bespoke Animated Canvas Fallback)
 * ============================================================================ */
const SHADERCN_STAGE_CSS = `html, body, #root {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  background: #060609;
  color: #f4f4f6;
  font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
  overflow: hidden;
}

.orb-stage {
  position: relative;
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background:
    radial-gradient(circle at 50% 48%, rgba(255, 255, 255, 0.045), transparent 58%),
    #060609;
  overflow: hidden;
}

.orb-controls {
  position: absolute;
  bottom: 18px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px;
  border-radius: 999px;
  background: rgba(18, 18, 24, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(12px);
  z-index: 10;
}

.orb-btn {
  border: 0;
  background: transparent;
  color: rgba(255, 255, 255, 0.62);
  font: 500 11px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 6px 12px;
  border-radius: 999px;
  cursor: pointer;
  transition: background 150ms ease, color 150ms ease;
}

.orb-btn:hover {
  color: #ffffff;
}

.orb-btn.is-active {
  background: rgba(255, 255, 255, 0.15);
  color: #ffffff;
}

.orb-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 3px 8px;
  border-radius: 999px;
  font: 500 10px/1.2 ui-monospace, SFMono-Regular, Menlo, monospace;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.68);
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.11);
  z-index: 10;
  pointer-events: none;
}

.stage-error {
  margin: 0;
  padding: 24px;
  font: 14px/1.6 ui-sans-serif, sans-serif;
  color: #d4d4d8;
}
`;

const SHADERCN_ORB_STAGE_TSX = `import { useEffect, useRef, useState } from "react";
import { createOrbRenderer, ORB_STATES, type OrbDrive, type OrbState, type OrbVariant } from "./components/orbs/renderer";

// Deterministic vivid palettes derived per orb index + variant declared colors
const PALETTES: Array<[string, string, string]> = [
  ["#e0f2fe", "#38bdf8", "#818cf8"], // 01 Dispersion
  ["#fde68a", "#f59e0b", "#fb7185"], // 02 Rocaille
  ["#f472b6", "#38bdf8", "#a78bfa"], // 03 Ecliptic
  ["#f87171", "#34d399", "#60a5fa"], // 04 Chromatic
  ["#c084fc", "#38bdf8", "#f472b6"], // 05 Iridescent
  ["#e2e8f0", "#94a3b8", "#38bdf8"], // 06 Moire
  ["#fb923c", "#f43f5e", "#a855f7"], // 07 Torsion
  ["#fbcfe8", "#bae6fd", "#ddd6fe"], // 08 Nacre
  ["#22d3ee", "#a78bfa", "#f472b6"], // 09 Spectra
  ["#60a5fa", "#818cf8", "#2dd4bf"], // 10 Weave
  ["#93c5fd", "#6366f1", "#e879f9"], // 11 Hydrogen
  ["#c084fc", "#ec4899", "#38bdf8"], // 12 Nebula
  ["#34d399", "#06b6d4", "#3b82f6"], // 13 Ion
  ["#f8fafc", "#a1a1aa", "#38bdf8"], // 14 Dither
  ["#fbbf24", "#ec4899", "#8b5cf6"], // 15 Muons
  ["#67e8f9", "#38bdf8", "#818cf8"], // 16 Caustic
  ["#fdba74", "#f97316", "#f43f5e"], // 17 Granular
  ["#a5f3fc", "#60a5fa", "#c084fc"], // 18 Lattice
  ["#fb7185", "#c084fc", "#38bdf8"], // 19 Plasma
  ["#38bdf8", "#2dd4bf", "#6366f1"], // 20 Falls
  ["#e0e7ff", "#93c5fd", "#c4b5fd"], // 21 Nimbus
  ["#4ade80", "#22d3ee", "#3b82f6"], // 22 Vectors
  ["#a3e635", "#2dd4bf", "#38bdf8"], // 23 Phosphor
  ["#f472b6", "#fb923c", "#facc15"], // 24 Voxel
  ["#38bdf8", "#818cf8", "#e879f9"], // 25 Cascade
  ["#fb7185", "#f59e0b", "#22d3ee"], // 26 Reaction
  ["#e0f2fe", "#818cf8", "#c084fc"], // 27 Constellation
  ["#f4f4f5", "#fb923c", "#38bdf8"], // 28 Bitdumb
  ["#34d399", "#fbbf24", "#f472b6"], // 29 Mosaic
  ["#c084fc", "#6366f1", "#22d3ee"], // 30 Droste
  ["#fef08a", "#fb923c", "#ef4444"], // 31 Corona
  ["#e879f9", "#6366f1", "#38bdf8"], // 32 Galaxy
  ["#38bdf8", "#4f46e5", "#0f172a"], // 33 Abyss
];

function hexAlpha(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const n = Number.parseInt(full, 16);
  if (Number.isNaN(n)) return \`rgba(160,190,255,\${alpha})\`;
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return \`rgba(\${r},\${g},\${b},\${alpha})\`;
}

function OrbFallbackCanvas({
  variant,
  orbIndex,
  state,
  size,
}: {
  variant: OrbVariant;
  orbIndex: number;
  state: OrbState;
  size: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const t0 = performance.now();
    const basePal = PALETTES[(orbIndex - 1) % PALETTES.length] || PALETTES[0];
    const declared = (variant.colors || [])
      .map((c) => c.default)
      .filter((h) => h && h.toLowerCase() !== "#ffffff" && h.toLowerCase() !== "#000000");
    const c1 = declared[0] || basePal[0];
    const c2 = declared[1] || basePal[1];
    const c3 = declared[2] || basePal[2];
    const motif = (orbIndex - 1) % 6;

    const render = (now: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const px = Math.round(size * dpr);
      if (canvas.width !== px || canvas.height !== px) {
        canvas.width = px;
        canvas.height = px;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      const speedMult = state === "speaking" ? 2.1 : state === "thinking" ? 1.35 : 0.8;
      const energy = state === "speaking" ? 1.18 : state === "thinking" ? 1.0 : 0.85;
      const t = ((now - t0) / 1000) * speedMult + orbIndex * 1.7;

      const cx = size / 2;
      const cy = size / 2;
      const rad = size * 0.44;

      // Ambient outer halo
      const halo = ctx.createRadialGradient(cx, cy, rad * 0.65, cx, cy, rad * 1.18);
      halo.addColorStop(0, hexAlpha(c2, 0.24 * energy));
      halo.addColorStop(0.55, hexAlpha(c3, 0.1 * energy));
      halo.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, size, size);

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.clip();

      // Deep core
      const base = ctx.createRadialGradient(cx - rad * 0.22, cy - rad * 0.25, rad * 0.08, cx, cy, rad);
      base.addColorStop(0, hexAlpha(c1, 0.28));
      base.addColorStop(0.5, "#0d0f18");
      base.addColorStop(1, "#04050a");
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, size, size);

      ctx.globalCompositeOperation = "screen";

      // Animated volumetric plasma / luminous lobes
      const lobes = 5;
      for (let i = 0; i < lobes; i++) {
        const a = t * (0.45 + i * 0.14) + (i * Math.PI * 2) / lobes;
        const dist = rad * (0.28 + 0.16 * Math.sin(t * 0.8 + i * 1.3));
        const lx = cx + Math.cos(a) * dist;
        const ly = cy + Math.sin(a * 0.9 + orbIndex * 0.4) * dist;
        const lr = rad * (0.58 + 0.14 * Math.sin(t * 1.1 + i));
        const col = i % 3 === 0 ? c1 : i % 3 === 1 ? c2 : c3;
        const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, lr);
        g.addColorStop(0, hexAlpha(col, 0.62 * energy));
        g.addColorStop(0.55, hexAlpha(col, 0.18 * energy));
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, size, size);
      }

      // Per-orb geometric signature overlay
      ctx.lineWidth = Math.max(1, size * 0.006);
      if (motif === 0 || motif === 2) {
        // Concentric dispersive rings / orbital bands
        const rings = 9;
        for (let r = 0; r < rings; r++) {
          const p = (r + ((t * 0.35) % 1)) / rings;
          ctx.beginPath();
          ctx.ellipse(
            cx + Math.cos(t * 0.7 + r) * rad * 0.06,
            cy + Math.sin(t * 0.6 + r) * rad * 0.06,
            rad * (0.18 + p * 0.82),
            rad * (0.12 + p * 0.56) * (0.7 + 0.3 * Math.sin(t * 0.5 + r)),
            t * 0.25 + r * 0.35 + orbIndex * 0.2,
            0,
            Math.PI * 2,
          );
          ctx.strokeStyle = hexAlpha(r % 2 === 0 ? c1 : c2, (1 - p) * 0.55);
          ctx.stroke();
        }
      } else if (motif === 1 || motif === 4) {
        // Spiral filigree / wave ribbons
        const ribbons = 14;
        for (let k = 0; k < ribbons; k++) {
          const phase = (k / ribbons) * Math.PI * 2 + t * 0.4;
          ctx.beginPath();
          for (let s = 0; s <= 40; s++) {
            const u = s / 40;
            const ang = phase + u * Math.PI * 2.2 + Math.sin(u * 6 + t) * 0.35;
            const rr = rad * (0.12 + u * 0.85);
            const x = cx + Math.cos(ang) * rr;
            const y = cy + Math.sin(ang) * rr * (0.72 + 0.22 * Math.sin(t * 0.6 + k));
            if (s === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = hexAlpha(k % 2 === 0 ? c2 : c3, 0.36);
          ctx.stroke();
        }
      } else {
        // Lattice / dither / constellation particles
        const step = Math.max(8, Math.round(size / 22));
        for (let y = cy - rad; y <= cy + rad; y += step) {
          for (let x = cx - rad; x <= cx + rad; x += step) {
            const dx = (x - cx) / rad;
            const dy = (y - cy) / rad;
            const d = Math.hypot(dx, dy);
            if (d > 0.96) continue;
            const wave = Math.sin(d * 7.5 - t * 2.2 + Math.atan2(dy, dx) * (2 + (orbIndex % 4))) * 0.5 + 0.5;
            const pr = (1 - d * 0.55) * wave * (step * 0.36);
            if (pr > 0.7) {
              ctx.fillStyle = hexAlpha(wave > 0.55 ? c1 : c2, 0.55 * (1 - d * 0.6));
              ctx.beginPath();
              ctx.arc(x, y, pr, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      // Fresnel glass rim + specular highlight
      ctx.globalCompositeOperation = "source-over";
      const rim = ctx.createRadialGradient(cx, cy, rad * 0.74, cx, cy, rad);
      rim.addColorStop(0, "rgba(0,0,0,0)");
      rim.addColorStop(0.75, hexAlpha(c2, 0.2));
      rim.addColorStop(0.95, hexAlpha(c1, 0.65));
      rim.addColorStop(1, "rgba(255,255,255,0.85)");
      ctx.fillStyle = rim;
      ctx.fillRect(0, 0, size, size);

      const spec = ctx.createRadialGradient(cx - rad * 0.32, cy - rad * 0.34, 0, cx - rad * 0.32, cy - rad * 0.34, rad * 0.42);
      spec.addColorStop(0, "rgba(255,255,255,0.52)");
      spec.addColorStop(0.5, "rgba(255,255,255,0.08)");
      spec.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = spec;
      ctx.fillRect(0, 0, size, size);

      ctx.restore();
      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [variant, orbIndex, state, size]);

  return (
    <canvas
      ref={ref}
      aria-label={variant.label}
      style={{ width: size, height: size, display: "block" }}
    />
  );
}

const ORB_LABELS: Record<OrbState, string> = { idle: "idle", thinking: "thinking", speaking: "speaking" };

export function OrbStage({ variant, orbIndex }: { variant: OrbVariant; orbIndex: number }) {
  const fit = new URLSearchParams(location.search).get("fit") === "1";
  const [state, setState] = useState<OrbState>("idle");
  const [mode, setMode] = useState<"probe" | "webgpu" | "fallback">("probe");
  const [size, setSize] = useState(() => (fit ? 176 : 300));
  const gpuCanvasRef = useRef<HTMLCanvasElement>(null);
  const driveRef = useRef<OrbDrive>({ state });
  driveRef.current.state = state;

  useEffect(() => {
    const updateSize = () => {
      const side = Math.min(window.innerWidth, window.innerHeight);
      setSize(fit ? Math.max(120, Math.round(side * 0.88)) : Math.max(200, Math.min(360, Math.round(side * 0.72))));
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [fit]);

  useEffect(() => {
    let cancelled = false;
    let dispose: (() => void) | undefined;
    let timeoutId = 0;

    async function tryWebGPU() {
      try {
        const navGpu = (navigator as unknown as { gpu?: { requestAdapter?: () => Promise<unknown> } }).gpu;
        if (!navGpu || typeof navGpu.requestAdapter !== "function") {
          if (!cancelled) setMode("fallback");
          return;
        }
        const adapter = await navGpu.requestAdapter();
        if (!adapter || cancelled) {
          if (!cancelled) setMode("fallback");
          return;
        }
        const canvas = gpuCanvasRef.current;
        if (!canvas) {
          if (!cancelled) setMode("fallback");
          return;
        }

        let painted = false;
        timeoutId = window.setTimeout(() => {
          if (!painted && !cancelled) {
            dispose?.();
            setMode("fallback");
          }
        }, 1600);

        const renderer = createOrbRenderer({
          canvas,
          drive: () => driveRef.current,
          maxDpr: 2,
          onFirstFrame: () => {
            painted = true;
            window.clearTimeout(timeoutId);
            if (!cancelled) setMode("webgpu");
          },
          pauseOffscreen: false,
          variant,
        });
        dispose = renderer.dispose;
        await renderer.ready;
      } catch {
        window.clearTimeout(timeoutId);
        if (!cancelled) setMode("fallback");
      }
    }

    void tryWebGPU();
    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      dispose?.();
    };
  }, [variant]);

  return (
    <div className="orb-stage">
      {!fit ? (
        <span className="orb-badge">{mode === "webgpu" ? "WebGPU Live" : "Canvas Preview"}</span>
      ) : null}

      <div style={{ position: "relative", width: size, height: size }}>
        <canvas
          ref={gpuCanvasRef}
          aria-label={variant.label}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            display: mode === "fallback" ? "none" : "block",
            opacity: mode === "webgpu" ? 1 : 0,
            transition: "opacity 240ms ease",
          }}
        />
        {mode !== "webgpu" ? (
          <OrbFallbackCanvas variant={variant} orbIndex={orbIndex} state={state} size={size} />
        ) : null}
      </div>

      {!fit ? (
        <div className="orb-controls" role="group" aria-label="Orb state">
          {ORB_STATES.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={state === s}
              className={\`orb-btn \${state === s ? "is-active" : ""}\`}
              onClick={() => setState(s)}
            >
              {ORB_LABELS[s]}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
`;

const SHADERCN_STAGE_TSX = `import { Component, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./stage.css";

const loaders = import.meta.glob("./mounts/*.tsx");

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-shadercn="error">Preview error: {this.state.error.message}</p>;
    }
    return this.props.children;
  }
}

async function boot() {
  const rootEl = document.getElementById("root");
  if (!rootEl) return;
  enableStageEn(rootEl);
  const sp = new URLSearchParams(location.search);
  const name = sp.get("name") || "";
  const load = loaders[\`./mounts/\${name}.tsx\`];
  if (!name || !load) {
    createRoot(rootEl).render(<p className="stage-error" data-shadercn="error">Preview not found: {name || "unnamed"}</p>);
    return;
  }
  try {
    const mod = (await load()) as { default: () => ReactNode };
    const Mount = mod.default;
    createRoot(rootEl).render(
      <Boundary>
        <div data-shadercn="ok" style={{ width: "100%", height: "100%" }}>
          <Mount />
        </div>
      </Boundary>,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    createRoot(rootEl).render(<p className="stage-error" data-shadercn="error">Preview error: {message}</p>);
  }
}

void boot();
`;

function generateShadercnStage() {
  const dir = join(root, "shadercn-src");
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(join(dir, "components/orbs"), { recursive: true });
  mkdirSync(join(dir, "lib"), { recursive: true });
  mkdirSync(join(dir, "mounts"), { recursive: true });

  writeFileSync(join(dir, "stage.css"), SHADERCN_STAGE_CSS);
  writeFileSync(join(dir, "stage.tsx"), SHADERCN_STAGE_TSX);
  writeFileSync(join(dir, "OrbStage.tsx"), SHADERCN_ORB_STAGE_TSX);
  writeFileSync(join(root, "shadercn-stage.html"), stageHtml("shadercn", "shadercn"));

  const scItems = items.filter((it) => it.sourceId === "shadercn");
  let count = 0;
  const writtenShared = new Set();

  for (const item of scItems) {
    const slug = item.id.replace(/^shadercn-/, "");
    const num = Number.parseInt(slug.replace(/^orb-/, ""), 10) || 1;
    let metaRel = "";
    let variantExport = "";

    for (const f of item.files || []) {
      if (!f.content) continue;
      if ((f.path === "components/orbs/renderer.ts" || f.path === "components/orbs/canvas.tsx" || f.path === "lib/shader.ts") && writtenShared.has(f.path)) {
        continue;
      }
      if (f.path === "components/orbs/renderer.ts" || f.path === "components/orbs/canvas.tsx" || f.path === "lib/shader.ts") {
        writtenShared.add(f.path);
      }

      let code = f.content.replace(/^["']use client["'];?\s*/m, "");
      code = code.replace(
        /(from\s+)(["'])@\/([^"']+)\2/g,
        (_all, lead, q, spec) => `${lead}${q}${relImport(f.path, spec)}${q}`,
      );

      if (f.path.endsWith("/meta.ts")) {
        metaRel = f.path;
        const m = code.match(/export\s+const\s+(orb\d+Orb)\s*:/);
        if (m) variantExport = m[1];
      }

      const dest = join(dir, f.path);
      mkdirSync(dirname(dest), { recursive: true });
      writeFileSync(dest, code);
    }

    if (!metaRel || !variantExport) throw new Error(`Missing orb variant export for shadercn/${slug}`);
    const importPath = relImport(`mounts/${slug}.tsx`, metaRel.replace(/\.ts$/, ""));
    const mountCode = `import { ${variantExport} } from "${importPath}";
import { OrbStage } from "../OrbStage";

export default function Mount() {
  return <OrbStage variant={${variantExport}} orbIndex={${num}} />;
}
`;
    writeFileSync(join(dir, "mounts", `${slug}.tsx`), mountCode);
    count++;
  }
  return count;
}

const lgCount = generateLiquidGlassStage();
const spimiCount = generateSpimiStage();
const scCount = generateShadercnStage();
console.log(`three new stages generated: liquidglass=${lgCount}, spimi=${spimiCount}, shadercn=${scCount}`);
