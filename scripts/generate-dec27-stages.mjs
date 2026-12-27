/**
 * Generate isolated preview stages for the 3 Dec-27 MIT sources:
 *   - islandcn  (25 Dynamic Island primitives, live activities & split-pill block)
 *   - fabrickit (49 cloth, dither & goo material UI components with upstream demos)
 *   - synthkit  (30 hardware synthesizer controls & IN-5 playable pocket synth)
 *
 * All component sources are extracted directly from src/data/items.json so CI builds
 * are 100% reproducible without external network access.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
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

/* ============================================================================
 * 1. ISLANDCN STAGE (25 items)
 * ============================================================================ */
const IC_STAGE_CSS = `@import "tailwindcss" source(none);
@source "./components";
@source "./lib";
@source "./mounts";

:root {
  --ic-bg: #f4f4f6;
  --ic-ink: #111114;
  --ic-muted: #6c6c75;
}

html, body, #root {
  margin: 0;
  width: 100%;
  min-height: 100%;
  background: var(--ic-bg);
  color: var(--ic-ink);
  font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}

.ic-stage {
  position: relative;
  min-height: 100vh;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px 16px;
  box-sizing: border-box;
  overflow: hidden;
  background:
    radial-gradient(circle at 20% 20%, rgba(59, 130, 246, 0.11), transparent 46%),
    radial-gradient(circle at 80% 78%, rgba(16, 185, 129, 0.09), transparent 46%),
    linear-gradient(180deg, #f7f7f9 0%, #eeeef2 100%);
}

.ic-stage-inner {
  position: relative;
  width: 100%;
  max-width: 520px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.ic-prim-card {
  width: 100%;
  max-width: 440px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.ic-prim-controls {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.ic-pill-btn {
  appearance: none;
  border: 1px solid rgba(17, 17, 20, 0.12);
  background: rgba(255, 255, 255, 0.86);
  color: #111114;
  font: 500 12px/1 ui-sans-serif, system-ui, sans-serif;
  padding: 7px 12px;
  border-radius: 999px;
  cursor: pointer;
  transition: background 140ms ease, transform 120ms ease;
}

.ic-pill-btn:hover {
  background: #ffffff;
}

.ic-pill-btn:active {
  transform: scale(0.96);
}

.ic-pill-btn[aria-pressed="true"] {
  background: #111114;
  color: #ffffff;
  border-color: #111114;
}

.stage-error {
  margin: 0;
  padding: 24px;
  font: 14px/1.6 ui-sans-serif, sans-serif;
  color: #1f2937;
}
`;

const IC_STAGE_TSX = `import { Component, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./stage.css";

const loaders = import.meta.glob("./mounts/*.tsx");

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-islandcn="error">Preview error: {this.state.error.message}</p>;
    }
    return this.props.children;
  }
}

function setupFit(fit: boolean) {
  if (!fit) return;
  const style = document.createElement("style");
  style.textContent = "html,body,#root{overflow:hidden!important;height:100%!important;scrollbar-width:none!important}.ic-stage{min-height:100vh!important;padding:8px!important}";
  document.head.appendChild(style);
  const rescale = () => {
    const body = document.body;
    const inner = document.querySelector<HTMLElement>(".ic-stage-inner");
    if (!body || !inner) return;
    body.style.zoom = "1";
    const vw = window.innerWidth || 1;
    const vh = window.innerHeight || 1;
    const rect = inner.getBoundingClientRect();
    const sw = Math.max(rect.width + 16, 1);
    const sh = Math.max(rect.height + 16, 1);
    const scale = Math.max(0.45, Math.min(1, vw / sw, vh / sh));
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
    createRoot(rootEl).render(<p className="stage-error" data-islandcn="error">Preview not found: {name || "unnamed"}</p>);
    return;
  }
  try {
    const mod = (await load()) as { default: () => ReactNode };
    const Mount = mod.default;
    createRoot(rootEl).render(
      <Boundary>
        <div className="ic-stage" data-islandcn="ok">
          <div className="ic-stage-inner">
            <Mount />
          </div>
        </div>
      </Boundary>,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    createRoot(rootEl).render(<p className="stage-error" data-islandcn="error">Preview error: {message}</p>);
  }
}

void boot();
`;

const IC_PRIMITIVE_SHELL = `import { type ReactNode, useEffect, useState } from "react";
import { Island, IslandProvider, type ExpandedContent, useIsland } from "./lib/island";
import { IslandStyle } from "./components/islandcn/island-style";

function ActivityBinder({
  id,
  compactLeading,
  compactTrailing,
  expanded,
  autoExpand,
}: {
  id: string;
  compactLeading: ReactNode;
  compactTrailing: ReactNode;
  expanded: ExpandedContent;
  autoExpand: boolean;
}) {
  const island = useIsland();
  const [isExpanded, setIsExpanded] = useState(autoExpand);

  useEffect(() => {
    const handle = island.start({
      id,
      compact: {
        leading: compactLeading,
        trailing: compactTrailing,
      },
      expanded,
    });
    if (autoExpand) {
      const t = window.setTimeout(() => island.expand(id), 120);
      return () => {
        window.clearTimeout(t);
        handle.end();
      };
    }
    return () => handle.end();
  }, [island, id]);

  useEffect(() => {
    island.update(id, {
      compact: {
        leading: compactLeading,
        trailing: compactTrailing,
      },
      expanded,
    });
  }, [island, id, compactLeading, compactTrailing, expanded]);

  const toggle = () => {
    if (isExpanded) {
      island.collapse();
      setIsExpanded(false);
    } else {
      island.expand(id);
      setIsExpanded(true);
    }
  };

  return (
    <div className="ic-prim-controls">
      <button type="button" className="ic-pill-btn" aria-pressed={!isExpanded} onClick={() => { island.collapse(); setIsExpanded(false); }}>
        Compact
      </button>
      <button type="button" className="ic-pill-btn" aria-pressed={isExpanded} onClick={() => { island.expand(id); setIsExpanded(true); }}>
        Expanded
      </button>
      <button type="button" className="ic-pill-btn" onClick={toggle}>
        Toggle
      </button>
    </div>
  );
}

export function PrimitiveIslandDemo({
  id,
  compactLeading,
  compactTrailing,
  expanded,
  autoExpand = true,
  controls,
}: {
  id: string;
  compactLeading: ReactNode;
  compactTrailing: ReactNode;
  expanded: ExpandedContent;
  autoExpand?: boolean;
  controls?: ReactNode;
}) {
  return (
    <IslandProvider>
      <IslandStyle />
      <div className="ic-prim-card">
        <div style={{ minHeight: 168, display: "flex", alignItems: "flex-start", justifyContent: "center", width: "100%", paddingTop: 12 }}>
          <Island backdrop="#f2f2f5" />
        </div>
        <ActivityBinder
          id={id}
          compactLeading={compactLeading}
          compactTrailing={compactTrailing}
          expanded={expanded}
          autoExpand={autoExpand}
        />
        {controls}
      </div>
    </IslandProvider>
  );
}
`;

const IC_ACTIVITY_DEMOS = {
  "upload-activity": ["upload-demo", "UploadDemo"],
  "timer-activity": ["timer-demo", "TimerDemo"],
  "now-playing-activity": ["now-playing-demo", "NowPlayingDemo"],
  "call-activity": ["call-demo", "CallDemo"],
  "eta-activity": ["eta-demo", "EtaDemo"],
  "recording-activity": ["recording-demo", "RecordingDemo"],
  "nearby-transfer-activity": ["nearby-transfer-demo", "NearbyTransferDemo"],
  "battery-activity": ["battery-demo", "BatteryDemo"],
  "split-demo": ["split-demo", "SplitDemo"],
};

const IC_PRIMITIVE_MOUNTS = {
  "island-content": `import { PrimitiveIslandDemo } from "../primitive-shell";
import { Glyph } from "../components/islandcn/glyph";
import { SparkleGlyph, CheckGlyph } from "../components/islandcn/glyphs";
import { CompactText, ExpandedSubtitle, ExpandedTitle, TitleStack } from "../components/islandcn/island-text";
import { ExpandedBottom } from "../components/islandcn/island-layout";
import { islandAccent, islandInk } from "../components/islandcn/theme";

export default function Mount() {
  return (
    <PrimitiveIslandDemo
      id="demo-content-kit"
      compactLeading={<Glyph icon={SparkleGlyph} color={islandAccent.blue} size={18} />}
      compactTrailing={<CompactText color={islandAccent.blue}>Ready</CompactText>}
      expanded={{
        leading: (
          <div style={{ width: 42, height: 42, borderRadius: 12, background: "rgba(59,130,246,0.22)", display: "grid", placeItems: "center" }}>
            <Glyph icon={SparkleGlyph} color={islandAccent.blue} size={22} />
          </div>
        ),
        center: (
          <TitleStack>
            <ExpandedTitle>Island Content Kit</ExpandedTitle>
            <ExpandedSubtitle>Typography, glyphs &amp; concentric safe area</ExpandedSubtitle>
          </TitleStack>
        ),
        trailing: <Glyph icon={CheckGlyph} color={islandAccent.green} size={20} />,
        bottom: (
          <ExpandedBottom reach="inset">
            <span style={{ fontSize: 12, color: islandInk.secondary }}>Zero animation library dependency</span>
          </ExpandedBottom>
        ),
      }}
    />
  );
}
`,
  "progress-ring": `import { useEffect, useState } from "react";
import { PrimitiveIslandDemo } from "../primitive-shell";
import { ProgressRing, IconRing } from "../components/islandcn/progress-ring";
import { UploadGlyph } from "../components/islandcn/glyphs";
import { CompactText, ExpandedSubtitle, ExpandedTitle, TitleStack } from "../components/islandcn/island-text";
import { islandAccent } from "../components/islandcn/theme";

export default function Mount() {
  const [val, setVal] = useState(0.68);
  useEffect(() => {
    const id = window.setInterval(() => setVal((v) => (v >= 0.98 ? 0.14 : +(v + 0.04).toFixed(2))), 650);
    return () => window.clearInterval(id);
  }, []);
  const pct = Math.round(val * 100);
  return (
    <PrimitiveIslandDemo
      id="demo-progress-ring"
      compactLeading={<IconRing icon={UploadGlyph} value={val} accent={islandAccent.blue} size={22} />}
      compactTrailing={<CompactText color={islandAccent.blue}>{pct}%</CompactText>}
      expanded={{
        center: (
          <TitleStack>
            <ExpandedTitle>Syncing Archive</ExpandedTitle>
            <ExpandedSubtitle>Circular spring progress ring</ExpandedSubtitle>
          </TitleStack>
        ),
        trailing: (
          <ProgressRing value={val} color={islandAccent.blue} size={46} thickness={4.5}>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#fff" }}>{pct}</span>
          </ProgressRing>
        ),
      }}
    />
  );
}
`,
  "linear-progress": `import { useEffect, useState } from "react";
import { PrimitiveIslandDemo } from "../primitive-shell";
import { LinearProgress } from "../components/islandcn/linear-progress";
import { CompactText, ExpandedSubtitle, ExpandedTitle, TitleStack } from "../components/islandcn/island-text";
import { ExpandedBottom } from "../components/islandcn/island-layout";
import { islandAccent } from "../components/islandcn/theme";

export default function Mount() {
  const [val, setVal] = useState(0.54);
  useEffect(() => {
    const id = window.setInterval(() => setVal((v) => (v >= 0.96 ? 0.15 : +(v + 0.05).toFixed(2))), 700);
    return () => window.clearInterval(id);
  }, []);
  const pct = Math.round(val * 100);
  return (
    <PrimitiveIslandDemo
      id="demo-linear-progress"
      compactLeading={<CompactText>Build</CompactText>}
      compactTrailing={<CompactText color={islandAccent.green}>{pct}%</CompactText>}
      expanded={{
        center: (
          <TitleStack>
            <ExpandedTitle>Deploying Bundle</ExpandedTitle>
            <ExpandedSubtitle>Compositor-driven capsule fill</ExpandedSubtitle>
          </TitleStack>
        ),
        trailing: <CompactText color={islandAccent.green}>{pct}%</CompactText>,
        bottom: (
          <ExpandedBottom reach="inset">
            <LinearProgress value={val} color={islandAccent.green} height={7} />
          </ExpandedBottom>
        ),
      }}
    />
  );
}
`,
  "level-meter": `import { useState } from "react";
import { PrimitiveIslandDemo } from "../primitive-shell";
import { LevelMeter } from "../components/islandcn/level-meter";
import { CompactText, ExpandedSubtitle, ExpandedTitle, TitleStack } from "../components/islandcn/island-text";
import { islandAccent } from "../components/islandcn/theme";

export default function Mount() {
  const [active, setActive] = useState(true);
  return (
    <PrimitiveIslandDemo
      id="demo-level-meter"
      compactLeading={<LevelMeter bars={4} color={islandAccent.green} height={16} active={active} />}
      compactTrailing={<CompactText color={islandAccent.green}>{active ? "Live" : "Paused"}</CompactText>}
      expanded={{
        center: (
          <TitleStack>
            <ExpandedTitle>Studio Input</ExpandedTitle>
            <ExpandedSubtitle>6-band live audio level meter</ExpandedSubtitle>
          </TitleStack>
        ),
        trailing: <LevelMeter bars={6} color={islandAccent.green} height={28} barWidth={4} gap={3} active={active} />,
      }}
      controls={
        <div className="ic-prim-controls">
          <button type="button" className="ic-pill-btn" aria-pressed={active} onClick={() => setActive((a) => !a)}>
            {active ? "Pause meter" : "Resume meter"}
          </button>
        </div>
      }
    />
  );
}
`,
  "ticking-time": `import { useMemo } from "react";
import { PrimitiveIslandDemo } from "../primitive-shell";
import { TickingTime } from "../components/islandcn/ticking-time";
import { Glyph } from "../components/islandcn/glyph";
import { TimerGlyph } from "../components/islandcn/glyphs";
import { ExpandedSubtitle, ExpandedTitle, TitleStack } from "../components/islandcn/island-text";
import { islandAccent } from "../components/islandcn/theme";

export default function Mount() {
  const startedAt = useMemo(() => Date.now() - 42_000, []);
  return (
    <PrimitiveIslandDemo
      id="demo-ticking-time"
      compactLeading={<Glyph icon={TimerGlyph} color={islandAccent.orange} size={18} />}
      compactTrailing={<TickingTime source={{ kind: "elapsed", since: startedAt }} style={{ color: islandAccent.orange, fontWeight: 600 }} />}
      expanded={{
        leading: <Glyph icon={TimerGlyph} color={islandAccent.orange} size={24} />,
        center: (
          <TitleStack>
            <ExpandedTitle>Focus Session</ExpandedTitle>
            <ExpandedSubtitle>Updates its text node with zero re-renders</ExpandedSubtitle>
          </TitleStack>
        ),
        trailing: <TickingTime source={{ kind: "elapsed", since: startedAt }} style={{ fontSize: 22, fontWeight: 700, color: islandAccent.orange }} />,
      }}
    />
  );
}
`,
  artwork: `import { useState } from "react";
import { PrimitiveIslandDemo } from "../primitive-shell";
import { Artwork } from "../components/islandcn/artwork";
import { LevelMeter } from "../components/islandcn/level-meter";
import { ExpandedSubtitle, ExpandedTitle, TitleStack } from "../components/islandcn/island-text";
import { islandAccent } from "../components/islandcn/theme";

const SEEDS = ["midnight-drift", "amber-horizon", "velvet-echo", "solar-bloom"];

export default function Mount() {
  const [idx, setIdx] = useState(0);
  const seed = SEEDS[idx];
  return (
    <PrimitiveIslandDemo
      id="demo-artwork"
      compactLeading={<Artwork seed={seed} size={22} />}
      compactTrailing={<LevelMeter bars={4} color={islandAccent.orange} height={14} />}
      expanded={{
        leading: <Artwork seed={seed} size={52} />,
        center: (
          <TitleStack>
            <ExpandedTitle>Generative Cover</ExpandedTitle>
            <ExpandedSubtitle>{seed}</ExpandedSubtitle>
          </TitleStack>
        ),
        trailing: <LevelMeter bars={4} color={islandAccent.orange} height={22} />,
      }}
      controls={
        <div className="ic-prim-controls">
          <button type="button" className="ic-pill-btn" onClick={() => setIdx((i) => (i + 1) % SEEDS.length)}>
            Next seed
          </button>
        </div>
      }
    />
  );
}
`,
  avatar: `import { PrimitiveIslandDemo } from "../primitive-shell";
import { Avatar } from "../components/islandcn/avatar";
import { CompactText, ExpandedSubtitle, ExpandedTitle, TitleStack } from "../components/islandcn/island-text";
import { islandAccent } from "../components/islandcn/theme";

export default function Mount() {
  return (
    <PrimitiveIslandDemo
      id="demo-avatar"
      compactLeading={<Avatar name="Maya Lin" size={22} />}
      compactTrailing={<CompactText color={islandAccent.green}>Online</CompactText>}
      expanded={{
        leading: <Avatar name="Maya Lin" size={44} />,
        center: (
          <TitleStack>
            <ExpandedTitle>Maya Lin</ExpandedTitle>
            <ExpandedSubtitle>Monogram &amp; silhouette fallback</ExpandedSubtitle>
          </TitleStack>
        ),
        trailing: (
          <div style={{ display: "flex", gap: 6 }}>
            <Avatar name="Alex Park" size={30} />
            <Avatar name="+1 415 555 0199" size={30} />
          </div>
        ),
      }}
    />
  );
}
`,
  "island-button": `import { useState } from "react";
import { PrimitiveIslandDemo } from "../primitive-shell";
import { IslandButton, IslandRoundButton } from "../components/islandcn/island-button";
import { Glyph } from "../components/islandcn/glyph";
import { CheckGlyph, CloseGlyph, PauseGlyph, PlayGlyph } from "../components/islandcn/glyphs";
import { CompactText, ExpandedSubtitle, ExpandedTitle, TitleStack } from "../components/islandcn/island-text";
import { ExpandedBottom } from "../components/islandcn/island-layout";
import { islandAccent } from "../components/islandcn/theme";

export default function Mount() {
  const [status, setStatus] = useState<"pending" | "approved" | "declined">("pending");
  const [playing, setPlaying] = useState(true);
  return (
    <PrimitiveIslandDemo
      id="demo-island-button"
      compactLeading={<CompactText>Deploy</CompactText>}
      compactTrailing={<CompactText color={status === "approved" ? islandAccent.green : status === "declined" ? islandAccent.red : islandAccent.blue}>{status === "approved" ? "Approved" : status === "declined" ? "Declined" : "Review"}</CompactText>}
      expanded={{
        center: (
          <TitleStack>
            <ExpandedTitle>Release v2.4</ExpandedTitle>
            <ExpandedSubtitle>Capsule &amp; round island actions</ExpandedSubtitle>
          </TitleStack>
        ),
        trailing: (
          <IslandRoundButton label="Play" onPress={() => setPlaying((p) => !p)}>
            <Glyph icon={playing ? PauseGlyph : PlayGlyph} size={18} color="#fff" />
          </IslandRoundButton>
        ),
        bottom: (
          <ExpandedBottom reach="action">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <IslandButton tone={{ kind: "decline" }} onPress={() => setStatus("declined")}>
                <Glyph icon={CloseGlyph} size={14} color="currentColor" /> Decline
              </IslandButton>
              <IslandButton tone={{ kind: "confirm" }} onPress={() => setStatus("approved")}>
                <Glyph icon={CheckGlyph} size={14} color="currentColor" /> Approve
              </IslandButton>
            </div>
          </ExpandedBottom>
        ),
      }}
    />
  );
}
`,
  "shimmer-text": `import { PrimitiveIslandDemo } from "../primitive-shell";
import { ShimmerText } from "../components/islandcn/shimmer-text";
import { Glyph } from "../components/islandcn/glyph";
import { SparkleGlyph } from "../components/islandcn/glyphs";
import { islandAccent } from "../components/islandcn/theme";

export default function Mount() {
  return (
    <PrimitiveIslandDemo
      id="demo-shimmer-text"
      compactLeading={<Glyph icon={SparkleGlyph} color={islandAccent.blue} size={18} />}
      compactTrailing={<ShimmerText>Thinking…</ShimmerText>}
      expanded={{
        leading: <Glyph icon={SparkleGlyph} color={islandAccent.blue} size={22} />,
        center: <ShimmerText size={16}>Reasoning across 14 documents…</ShimmerText>,
      }}
    />
  );
}
`,
  spinner: `import { PrimitiveIslandDemo } from "../primitive-shell";
import { Spinner } from "../components/islandcn/spinner";
import { CompactText, ExpandedSubtitle, ExpandedTitle, TitleStack } from "../components/islandcn/island-text";
import { islandAccent } from "../components/islandcn/theme";

export default function Mount() {
  return (
    <PrimitiveIslandDemo
      id="demo-spinner"
      compactLeading={<Spinner size={18} color={islandAccent.blue} />}
      compactTrailing={<CompactText>Working</CompactText>}
      expanded={{
        center: (
          <TitleStack>
            <ExpandedTitle>Indexing Workspace</ExpandedTitle>
            <ExpandedSubtitle>Lightweight spinning arc</ExpandedSubtitle>
          </TitleStack>
        ),
        trailing: (
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Spinner size={20} color={islandAccent.blue} />
            <Spinner size={24} color={islandAccent.green} thickness={2.6} />
          </div>
        ),
      }}
    />
  );
}
`,
  sparkline: `import { useEffect, useState } from "react";
import { PrimitiveIslandDemo } from "../primitive-shell";
import { Sparkline } from "../components/islandcn/sparkline";
import { CompactText, ExpandedSubtitle, ExpandedTitle, TitleStack } from "../components/islandcn/island-text";
import { ExpandedBottom } from "../components/islandcn/island-layout";
import { islandAccent } from "../components/islandcn/theme";

export default function Mount() {
  const [values, setValues] = useState([42, 45, 44, 51, 49, 57, 62, 58, 66, 71, 68, 74]);
  useEffect(() => {
    const id = window.setInterval(() => {
      setValues((prev) => {
        const last = prev[prev.length - 1];
        const next = Math.max(28, Math.min(92, Math.round(last + (Math.random() - 0.46) * 14)));
        return [...prev.slice(1), next];
      });
    }, 900);
    return () => window.clearInterval(id);
  }, []);
  const latest = values[values.length - 1];
  return (
    <PrimitiveIslandDemo
      id="demo-sparkline"
      compactLeading={<Sparkline values={values} color={islandAccent.green} width={44} height={16} />}
      compactTrailing={<CompactText color={islandAccent.green}>{latest} ms</CompactText>}
      expanded={{
        center: (
          <TitleStack>
            <ExpandedTitle>Edge Latency</ExpandedTitle>
            <ExpandedSubtitle>Live telemetry sparkline</ExpandedSubtitle>
          </TitleStack>
        ),
        trailing: <CompactText color={islandAccent.green}>{latest} ms</CompactText>,
        bottom: (
          <ExpandedBottom reach="inset">
            <Sparkline values={values} color={islandAccent.green} width={310} height={38} area baseline={55} dot />
          </ExpandedBottom>
        ),
      }}
    />
  );
}
`,
  "step-progress": `import { useEffect, useState } from "react";
import { PrimitiveIslandDemo } from "../primitive-shell";
import { StepProgress, stepsAt } from "../components/islandcn/step-progress";
import { CompactText, ExpandedSubtitle, ExpandedTitle, TitleStack } from "../components/islandcn/island-text";
import { ExpandedBottom } from "../components/islandcn/island-layout";
import { islandAccent } from "../components/islandcn/theme";

const STEP_LABELS = ["Queued", "Building", "Testing", "Live"];

export default function Mount() {
  const [step, setStep] = useState(1);
  useEffect(() => {
    const id = window.setInterval(() => setStep((s) => (s + 1) % 4), 1600);
    return () => window.clearInterval(id);
  }, []);
  return (
    <PrimitiveIslandDemo
      id="demo-step-progress"
      compactLeading={<StepProgress steps={stepsAt({ total: 4, current: step })} shape="dot" color={islandAccent.blue} />}
      compactTrailing={<CompactText>{STEP_LABELS[step]}</CompactText>}
      expanded={{
        center: (
          <TitleStack>
            <ExpandedTitle>{STEP_LABELS[step]}</ExpandedTitle>
            <ExpandedSubtitle>Step {step + 1} of 4</ExpandedSubtitle>
          </TitleStack>
        ),
        trailing: <StepProgress steps={stepsAt({ total: 4, current: step })} shape="dot" color={islandAccent.blue} />,
        bottom: (
          <ExpandedBottom reach="inset">
            <StepProgress steps={stepsAt({ total: 4, current: step })} shape="bar" color={islandAccent.blue} height={6} />
          </ExpandedBottom>
        ),
      }}
    />
  );
}
`,
  "countdown-ring": `import { useState } from "react";
import { PrimitiveIslandDemo } from "../primitive-shell";
import { CountdownRing } from "../components/islandcn/countdown-ring";
import { CompactText, ExpandedSubtitle, ExpandedTitle, TitleStack } from "../components/islandcn/island-text";
import { islandAccent } from "../components/islandcn/theme";

export default function Mount() {
  const [windowSpan, setWindowSpan] = useState(() => {
    const now = Date.now();
    return { start: now, end: now + 30_000 };
  });
  const reset = () => {
    const now = Date.now();
    setWindowSpan({ start: now, end: now + 30_000 });
  };
  return (
    <PrimitiveIslandDemo
      id="demo-countdown-ring"
      compactLeading={<CountdownRing start={windowSpan.start} end={windowSpan.end} color={islandAccent.orange} size={22} onEnd={reset} />}
      compactTrailing={<CompactText color={islandAccent.orange}>482 910</CompactText>}
      expanded={{
        center: (
          <TitleStack>
            <ExpandedTitle>482 910</ExpandedTitle>
            <ExpandedSubtitle>One-time code expires in 30s</ExpandedSubtitle>
          </TitleStack>
        ),
        trailing: <CountdownRing start={windowSpan.start} end={windowSpan.end} color={islandAccent.orange} size={44} thickness={4} onEnd={reset} />,
      }}
    />
  );
}
`,
  metric: `import { PrimitiveIslandDemo } from "../primitive-shell";
import { MetricRow } from "../components/islandcn/metric";
import { CompactText } from "../components/islandcn/island-text";
import { ExpandedBottom } from "../components/islandcn/island-layout";
import { islandAccent } from "../components/islandcn/theme";

export default function Mount() {
  return (
    <PrimitiveIslandDemo
      id="demo-metric"
      compactLeading={<CompactText>Run</CompactText>}
      compactTrailing={<CompactText color={islandAccent.green}>4:52 /km</CompactText>}
      expanded={{
        bottom: (
          <ExpandedBottom reach="inset">
            <MetricRow
              metrics={[
                { label: "Distance", value: "6.4", unit: "km", color: islandAccent.green },
                { label: "Pace", value: "4:52", unit: "/km" },
                { label: "Heart", value: "152", unit: "bpm", color: islandAccent.red },
              ]}
            />
          </ExpandedBottom>
        ),
      }}
    />
  );
}
`,
  "tail-text": `import { useEffect, useState } from "react";
import { PrimitiveIslandDemo } from "../primitive-shell";
import { TailText } from "../components/islandcn/tail-text";
import { LevelMeter } from "../components/islandcn/level-meter";
import { ExpandedSubtitle } from "../components/islandcn/island-text";
import { ExpandedBottom } from "../components/islandcn/island-layout";
import { islandAccent } from "../components/islandcn/theme";

const WORDS = ["Listening", "to", "your", "request", "and", "drafting", "the", "spring", "layout", "live", "in", "one", "pill."];

export default function Mount() {
  const [count, setCount] = useState(5);
  useEffect(() => {
    const id = window.setInterval(() => setCount((c) => (c >= WORDS.length ? 2 : c + 1)), 520);
    return () => window.clearInterval(id);
  }, []);
  const text = WORDS.slice(0, count).join(" ");
  return (
    <PrimitiveIslandDemo
      id="demo-tail-text"
      compactLeading={<LevelMeter bars={4} color={islandAccent.blue} height={14} />}
      compactTrailing={<TailText text={text} size={13} />}
      expanded={{
        leading: <LevelMeter bars={4} color={islandAccent.blue} height={18} />,
        center: <ExpandedSubtitle>Live Transcript</ExpandedSubtitle>,
        bottom: (
          <ExpandedBottom reach="inset">
            <TailText text={text} size={17} />
          </ExpandedBottom>
        ),
      }}
    />
  );
}
`,
  "media-row": `import { useEffect, useState } from "react";
import { PrimitiveIslandDemo } from "../primitive-shell";
import { MediaLead, MediaLine, MediaText, MediaTrail, ShareRing, Thumbnail } from "../components/islandcn/media-row";
import { UploadGlyph } from "../components/islandcn/glyphs";
import { CompactText } from "../components/islandcn/island-text";
import { islandAccent } from "../components/islandcn/theme";

export default function Mount() {
  const [val, setVal] = useState(0.72);
  useEffect(() => {
    const id = window.setInterval(() => setVal((v) => (v >= 1 ? 0.25 : +(Math.min(1, v + 0.12)).toFixed(2))), 900);
    return () => window.clearInterval(id);
  }, []);
  return (
    <PrimitiveIslandDemo
      id="demo-media-row"
      compactLeading={<Thumbnail fallback={UploadGlyph} accent={islandAccent.blue} size={22} />}
      compactTrailing={<CompactText color={islandAccent.blue}>{Math.round(val * 100)}%</CompactText>}
      expanded={{
        leading: (
          <MediaLead>
            <Thumbnail fallback={UploadGlyph} accent={islandAccent.blue} size={46} />
          </MediaLead>
        ),
        center: (
          <MediaText
            line={<MediaLine name="studio-shot.raw" detail="14.2 MB" />}
            title={val >= 1 ? "Shared to iCloud" : "Uploading photo…"}
          />
        ),
        trailing: (
          <MediaTrail>
            <ShareRing value={val} accent={islandAccent.blue} mark="percent" size={40} />
          </MediaTrail>
        ),
      }}
    />
  );
}
`,
};

function generateIslandcnStage() {
  const dir = join(root, "islandcn-src");
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(join(dir, "mounts"), { recursive: true });

  writeFileSync(join(dir, "stage.css"), IC_STAGE_CSS);
  writeFileSync(join(dir, "stage.tsx"), IC_STAGE_TSX);
  writeFileSync(join(dir, "primitive-shell.tsx"), IC_PRIMITIVE_SHELL);
  writeFileSync(join(root, "islandcn-stage.html"), stageHtml("islandcn", "islandcn"));

  const icItems = items.filter((it) => it.sourceId === "islandcn");
  const written = new Set();

  for (const item of icItems) {
    for (const f of item.files || []) {
      if (!f.content || f.path.endsWith(".md") || written.has(f.path)) continue;
      written.add(f.path);
      let code = f.content.replace(/^["']use client["'];?\s*/m, "");
      code = code.replace(
        /from\s+(["'])@\/lib\/island(?:\/([^"']+))?\1/g,
        (_all, q, sub) => `from ${q}${relImport(f.path, sub ? `lib/island/${sub}` : "lib/island/index")}${q}`,
      );
      code = code.replace(
        /from\s+(["'])@\/components\/islandcn\/([^"']+)\1/g,
        (_all, q, sub) => `from ${q}${relImport(f.path, `components/islandcn/${sub}`)}${q}`,
      );
      if (f.path === "components/islandcn/demos/samples.ts") {
        code = code
          .replaceAll('"/samples/', '"./islandcn/samples/')
          .replaceAll('"/covers/', '"./islandcn/covers/')
          .replaceAll('"/callers/', '"./islandcn/callers/');
      }
      const dest = join(dir, f.path);
      mkdirSync(dirname(dest), { recursive: true });
      writeFileSync(dest, code);
    }
  }

  let count = 0;
  for (const item of icItems) {
    const slug = item.id.replace(/^islandcn-/, "");
    let mountCode = "";
    if (IC_ACTIVITY_DEMOS[slug]) {
      const [fileStem, exportName] = IC_ACTIVITY_DEMOS[slug];
      mountCode = `import { ${exportName} } from "../components/islandcn/demos/${fileStem}";
export default function Mount() {
  return <${exportName} height={340} />;
}
`;
    } else if (IC_PRIMITIVE_MOUNTS[slug]) {
      mountCode = IC_PRIMITIVE_MOUNTS[slug];
    } else {
      throw new Error(`No mount template for islandcn/${slug}`);
    }
    writeFileSync(join(dir, "mounts", `${slug}.tsx`), mountCode);
    count++;
  }
  console.log(`Generated islandcn stage: ${count} mounts`);
}

/* ============================================================================
 * 2. FABRIC KIT STAGE (49 items)
 * ============================================================================ */
const FK_STAGE_CSS = `@import "tailwindcss" source(none);
@source "./components";
@source "./demos";
@source "./mounts";
@source "./shims";
@import "./styles/fabric.css";
@import "./styles/carousel.css";

@custom-variant light (&:where([data-theme="light"], [data-theme="light"] *));

html, body, #root {
  margin: 0;
  width: 100%;
  min-height: 100%;
  background: var(--fabric-page);
  color: var(--fabric-text);
  font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-size: 14px;
  -webkit-font-smoothing: antialiased;
}

.fk-stage {
  position: relative;
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 20px;
  box-sizing: border-box;
  overflow: hidden;
  background: var(--fabric-page);
}

.fk-stage--bleed {
  padding: 0;
}

.fk-stage-inner {
  position: relative;
  width: 100%;
  min-height: 360px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.fk-stage--bleed .fk-stage-inner {
  min-height: 100vh;
  height: 100vh;
}

.demo-id-card.idcard {
  width: 100% !important;
  height: 100% !important;
  min-height: 260px !important;
  margin: 0 !important;
}

.stage-error {
  margin: 0;
  padding: 24px;
  font: 14px/1.6 ui-sans-serif, sans-serif;
  color: var(--fabric-text);
}
`;

const FK_THEME_TOGGLE_SHIM = `import * as React from "react";

const listeners = new Set<() => void>();

function readTheme(): "light" | "dark" {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function writeTheme(next: "light" | "dark") {
  if (typeof document !== "undefined") {
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
  }
  for (const fn of listeners) fn();
}

export function useSiteTheme(): ["light" | "dark", (next: "light" | "dark") => void] {
  const [theme, setTheme] = React.useState<"light" | "dark">(readTheme);
  React.useEffect(() => {
    const sync = () => setTheme(readTheme());
    listeners.add(sync);
    return () => { listeners.delete(sync); };
  }, []);
  return [theme, writeTheme];
}
`;

const FK_NEXT_NAV_SHIM = `export function useRouter() {
  return {
    push(_href: string) {},
    replace(_href: string) {},
    prefetch(_href: string) {},
    back() {},
  };
}
`;

const FK_STAGE_TSX = `import { Component, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./stage.css";

const loaders = import.meta.glob("./mounts/*.tsx");
const BLEED_SLUGS = new Set([
  "card-stack", "drape", "folder", "globe", "gradient", "id-card",
  "iso-room", "map", "marble", "moon", "pull-cord", "pull-refresh",
  "ripple", "route-map", "scrubber", "secret-reveal", "signature", "zipper",
]);

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-fabrickit="error">Preview error: {this.state.error.message}</p>;
    }
    return this.props.children;
  }
}

function setupFit(fit: boolean, isBleed: boolean) {
  if (!fit) return;
  const style = document.createElement("style");
  style.textContent = "html,body,#root{overflow:hidden!important;height:100%!important;scrollbar-width:none!important}.fk-stage{min-height:100vh!important;height:100vh!important;padding:" + (isBleed ? "0" : "10px 12px") + "!important}";
  document.head.appendChild(style);
  if (isBleed) return;
  const rescale = () => {
    const body = document.body;
    const inner = document.querySelector<HTMLElement>(".fk-stage-inner");
    if (!body || !inner) return;
    body.style.zoom = "1";
    const vw = window.innerWidth || 1;
    const vh = window.innerHeight || 1;
    const rect = inner.getBoundingClientRect();
    const sw = Math.max(rect.width + 20, 1);
    const sh = Math.max(rect.height + 20, 1);
    const scale = Math.max(0.45, Math.min(1, vw / sw, vh / sh));
    if (scale < 0.99) body.style.zoom = scale.toFixed(3);
  };
  window.addEventListener("resize", rescale);
  setTimeout(() => { rescale(); requestAnimationFrame(rescale); setTimeout(rescale, 280); }, 80);
}

async function boot() {
  const rootEl = document.getElementById("root");
  if (!rootEl) return;
  document.documentElement.dataset.theme = "dark";
  const sp = new URLSearchParams(location.search);
  const name = sp.get("name") || "";
  const isBleed = BLEED_SLUGS.has(name);
  setupFit(sp.get("fit") === "1", isBleed);
  enableStageEn(rootEl);
  const load = loaders[\`./mounts/\${name}.tsx\`];
  if (!name || !load) {
    createRoot(rootEl).render(<p className="stage-error" data-fabrickit="error">Preview not found: {name || "unnamed"}</p>);
    return;
  }
  try {
    const mod = (await load()) as { default: () => ReactNode };
    const Mount = mod.default;
    createRoot(rootEl).render(
      <Boundary>
        <div className={isBleed ? "fk-stage fk-stage--bleed" : "fk-stage"} data-fabrickit="ok">
          <div className="fk-stage-inner">
            <Mount />
          </div>
        </div>
      </Boundary>,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    createRoot(rootEl).render(<p className="stage-error" data-fabrickit="error">Preview error: {message}</p>);
  }
}

void boot();
`;

function generateFabricKitStage() {
  const dir = join(root, "fabrickit-src");
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(join(dir, "mounts"), { recursive: true });
  mkdirSync(join(dir, "shims"), { recursive: true });

  writeFileSync(join(dir, "stage.css"), FK_STAGE_CSS);
  writeFileSync(join(dir, "stage.tsx"), FK_STAGE_TSX);
  writeFileSync(join(dir, "shims/theme-toggle.tsx"), FK_THEME_TOGGLE_SHIM);
  writeFileSync(join(dir, "shims/next-navigation.ts"), FK_NEXT_NAV_SHIM);
  writeFileSync(join(root, "fabrickit-stage.html"), stageHtml("fabrickit", "Fabric Kit"));

  const fkItems = items.filter((it) => it.sourceId === "fabrickit");
  const written = new Set();

  for (const item of fkItems) {
    for (const f of item.files || []) {
      if (!f.content) continue;
      let destRel = f.path;
      if (destRel === "demos/_slides.tsx") destRel = "shims/slides.tsx";
      else if (destRel === "demos/_carousel-engine.js") destRel = "shims/carousel-engine.js";
      if (written.has(destRel)) continue;
      written.add(destRel);

      let code = f.content.replace(/^["']use client["'];?\s*/m, "");
      if (destRel.endsWith(".tsx") || destRel.endsWith(".ts") || destRel.endsWith(".js")) {
        code = code.replace(
          /(from|import)\s+(["'])@\/components\/fabricui\/([^"']+)\2/g,
          (_all, kw, q, sub) => `${kw} ${q}${relImport(destRel, `components/fabricui/${sub}`)}${q}`,
        );
        code = code.replace(
          /(from|import)\s+(["'])@\/lib\/fabricui\/([^"']+)\2/g,
          (_all, kw, q, sub) => `${kw} ${q}${relImport(destRel, `lib/fabricui/${sub}`)}${q}`,
        );
        code = code.replace(
          /from\s+(["'])@\/components\/docs\/slides\1/g,
          (_all, q) => `from ${q}${relImport(destRel, "shims/slides")}${q}`,
        );
        code = code.replace(
          /from\s+(["'])@\/components\/docs\/theme-toggle\1/g,
          (_all, q) => `from ${q}${relImport(destRel, "shims/theme-toggle")}${q}`,
        );
        code = code.replace(
          /from\s+(["'])next\/navigation\1/g,
          (_all, q) => `from ${q}${relImport(destRel, "shims/next-navigation")}${q}`,
        );
        // Avoid network font fetches inside cloth-drop canvas snapshots in offline/sandboxed frames
        if (destRel === "lib/fabricui/cloth-drop.js") {
          code = code.replace(
            /fetch\(href\.replace\("display=swap",\s*"display=block"\)\)/g,
            'Promise.resolve({ ok: false, text: async () => "" })',
          );
        }
      }

      const dest = join(dir, destRel);
      mkdirSync(dirname(dest), { recursive: true });
      writeFileSync(dest, code);
    }
  }

  let count = 0;
  for (const item of fkItems) {
    const slug = item.id.replace(/^fabrickit-/, "");
    const mountCode = `import Demo from "../demos/${slug}-demo";
export default function Mount() {
  return <Demo />;
}
`;
    writeFileSync(join(dir, "mounts", `${slug}.tsx`), mountCode);
    count++;
  }
  console.log(`Generated fabrickit stage: ${count} mounts`);
}

/* ============================================================================
 * 3. SYNTHKIT STAGE (30 items)
 * ============================================================================ */
const SK_STAGE_TSX = `import { Component, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import { SynthKit } from "./lib/synthkit";
import "./stage.css";

const loaders = import.meta.glob("./mounts/*.tsx");
const FULL_BLEED = new Set(["stage", "in-5"]);

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-synthkit="error">Preview error: {this.state.error.message}</p>;
    }
    return this.props.children;
  }
}

function setupFit(fit: boolean) {
  if (!fit) return;
  const style = document.createElement("style");
  style.textContent = "html,body,#root{overflow:hidden!important;height:100%!important;scrollbar-width:none!important}.sk-stage-wrap{min-height:100vh!important;padding:10px!important}";
  document.head.appendChild(style);
  const rescale = () => {
    const body = document.body;
    const inner = document.querySelector<HTMLElement>(".sk-stage-inner");
    if (!body || !inner) return;
    body.style.zoom = "1";
    const vw = window.innerWidth || 1;
    const vh = window.innerHeight || 1;
    const rect = inner.getBoundingClientRect();
    const sw = Math.max(rect.width + 20, 1);
    const sh = Math.max(rect.height + 20, 1);
    const scale = Math.max(0.36, Math.min(1, vw / sw, vh / sh));
    if (scale < 0.99) body.style.zoom = scale.toFixed(3);
  };
  window.addEventListener("resize", rescale);
  setTimeout(() => { rescale(); requestAnimationFrame(rescale); setTimeout(rescale, 280); }, 80);
}

async function boot() {
  const rootEl = document.getElementById("root");
  if (!rootEl) return;
  const sp = new URLSearchParams(location.search);
  const name = sp.get("name") || "";
  const isBleed = FULL_BLEED.has(name);
  setupFit(sp.get("fit") === "1");
  enableStageEn(rootEl);
  const load = loaders[\`./mounts/\${name}.tsx\`];
  if (!name || !load) {
    createRoot(rootEl).render(<p className="stage-error" data-synthkit="error">Preview not found: {name || "unnamed"}</p>);
    return;
  }
  try {
    const mod = (await load()) as { default: () => ReactNode };
    const Mount = mod.default;
    createRoot(rootEl).render(
      <Boundary>
        <SynthKit finish="matte" color="chalk" sound>
          <div className={isBleed ? "sk-stage-wrap sk-stage-wrap--bleed" : "sk-stage-wrap"} data-synthkit="ok">
            <div className="sk-stage-inner">
              <Mount />
            </div>
          </div>
        </SynthKit>
      </Boundary>,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    createRoot(rootEl).render(<p className="stage-error" data-synthkit="error">Preview error: {message}</p>);
  }
}

void boot();
`;

function generateSynthKitStage() {
  const dir = join(root, "synthkit-src");
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(join(dir, "mounts"), { recursive: true });
  mkdirSync(join(dir, "styles/synthkit"), { recursive: true });

  const skItems = items.filter((it) => it.sourceId === "synthkit");
  const written = new Set();
  const partCssFiles = [];

  for (const item of skItems) {
    for (const f of item.files || []) {
      if (!f.content || f.path.endsWith(".json")) continue;
      let destRel = f.path;
      if (destRel.startsWith("registry/synthkit/lib/")) {
        destRel = destRel.replace(/^registry\/synthkit\//, "");
      }
      if (written.has(destRel)) continue;
      written.add(destRel);

      let code = f.content.replace(/^["']use client["'];?\s*/m, "");
      if (destRel.endsWith(".tsx") || destRel.endsWith(".ts")) {
        // Strip @synthkit/styles/* CSS imports (loaded globally in stage.css)
        code = code.replace(/^\s*import\s+["']@synthkit\/styles\/[^"']+["'];?\s*$/gm, "");
        code = code.replace(
          /from\s+(["'])@\/lib\/([^"']+)\1/g,
          (_all, q, sub) => `from ${q}${relImport(destRel, `lib/${sub}`)}${q}`,
        );
        code = code.replace(
          /from\s+(["'])@\/components\/synthkit\/([^"']+)\1/g,
          (_all, q, sub) => `from ${q}${relImport(destRel, `components/synthkit/${sub}`)}${q}`,
        );
      }

      if (destRel.startsWith("styles/synthkit/") && destRel.endsWith(".css")) {
        partCssFiles.push(destRel);
      }

      const dest = join(dir, destRel);
      mkdirSync(dirname(dest), { recursive: true });
      writeFileSync(dest, code);
    }
  }

  partCssFiles.sort();
  const skStageCss = `@import "tailwindcss" source(none);
@source "./components";
@source "./demos";
@source "./mounts";
@import "./styles/synthkit.css";
${partCssFiles.map((p) => `@import "./${p}";`).join("\n")}

:root {
  --sk-font: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --sk-font-print: ui-monospace, "SF Mono", SFMono-Regular, Menlo, monospace;
}

html, body, #root {
  margin: 0;
  width: 100%;
  min-height: 100%;
  background: #e7e4df;
  color: #1c1c1e;
  font-family: var(--sk-font);
  -webkit-font-smoothing: antialiased;
}

.sk-stage-wrap {
  position: relative;
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 28px 20px;
  box-sizing: border-box;
  overflow: hidden;
  background:
    radial-gradient(circle at 26% 18%, rgba(255, 255, 255, 0.55), transparent 52%),
    linear-gradient(145deg, #eceae4 0%, #e1ddd6 100%);
}

.sk-stage-wrap--bleed {
  padding: 16px;
}

.sk-stage-inner {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.stage-error {
  margin: 0;
  padding: 24px;
  font: 14px/1.6 ui-sans-serif, sans-serif;
  color: #1c1c1e;
}
`;

  writeFileSync(join(dir, "stage.css"), skStageCss);
  writeFileSync(join(dir, "stage.tsx"), SK_STAGE_TSX);
  writeFileSync(join(root, "synthkit-stage.html"), stageHtml("synthkit", "SynthKit"));

  let count = 0;
  for (const item of skItems) {
    const slug = item.id.replace(/^synthkit-/, "");
    let mountCode = "";
    if (slug === "in-5") {
      mountCode = `import { RubberSynth, RADIUS } from "../components/synthkit/kits/rubber-synth";
export default function Mount() {
  return <RubberSynth scene="paper" finish="matte" color="signal" radius={RADIUS} />;
}
`;
    } else {
      const usageRel = `demos/${slug}-usage.tsx`;
      const usageAbs = join(dir, usageRel);
      if (!existsSync(usageAbs)) throw new Error(`Missing usage file for synthkit/${slug}`);
      const usageSrc = readFileSync(usageAbs, "utf8");
      const m = usageSrc.match(/export\s+function\s+(\w+)/);
      if (!m) throw new Error(`No exported function in synthkit/${usageRel}`);
      const fnName = m[1];
      mountCode = `import { ${fnName} } from "../demos/${slug}-usage";
export default function Mount() {
  return <${fnName} />;
}
`;
    }
    writeFileSync(join(dir, "mounts", `${slug}.tsx`), mountCode);
    count++;
  }
  console.log(`Generated synthkit stage: ${count} mounts`);
}

generateIslandcnStage();
generateFabricKitStage();
generateSynthKitStage();
