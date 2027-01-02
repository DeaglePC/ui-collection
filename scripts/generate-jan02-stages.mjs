/**
 * Generate isolated preview stages for the 3 Jan-02 MIT sources:
 *   - spec01  (70 items: core Hardware runtime + 62 @ui-sdk/react controls + 7 pocket hardware devices; procedural SVG placeholders replace Unsplash photos)
 *   - skinsui (163 items: OKLCH theme token foundation + 162 single-file material skins across 27 components with Folds backdrop & interactive previews)
 *   - tweenui (71 items: 34 GSAP/CSS micro-interaction UI components + 37 interactive blocks with local shims & procedural media placeholders)
 *
 * All component sources are extracted directly from src/data/items.json so CI builds are
 * 100% reproducible without network access.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, posix } from "node:path";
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

function relImport(fromRelFile, toRelTarget) {
  let r = posix.relative(posix.dirname(fromRelFile), toRelTarget);
  if (!r.startsWith(".")) r = `./${r}`;
  return r;
}

function svgDataUri(svg) {
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.trim());
}

const SPEC01_PALETTES = {
  fjord:        ["#1a365d", "#2c5282", "#63b3ed", "#ebf8ff", "FJORD // 61.2N"],
  strawberries: ["#742a2a", "#c53030", "#fc8181", "#fff5f5", "TRACK 01 // RED"],
  lioness:      ["#744210", "#b7791f", "#f6e05e", "#fffff0", "TRACK 02 // GOLD"],
  walrus:       ["#234e52", "#2c7a7b", "#81e6d9", "#e6fffa", "TRACK 03 // ARCTIC"],
  peaks:        ["#2a4365", "#4c51bf", "#a3bffa", "#ebf4ff", "PEAKS // 3420M"],
  highlands:    ["#22543d", "#2f855a", "#9ae6b4", "#f0fff4", "HIGHLANDS // 04"],
  camp:         ["#322659", "#6b46c1", "#f6ad55", "#faf5ff", "CAMP // DUSK"],
  river:        ["#1d4044", "#319795", "#90cdf4", "#e6fffa", "RIVER // FLOW"],
  cliffs:       ["#4a5568", "#718096", "#ed8936", "#f7fafc", "CLIFFS // COAST"],
};

function makeSpecPhotoUri(name) {
  const [c1, c2, c3, c4, label] = SPEC01_PALETTES[name] || SPEC01_PALETTES.fjord;
  return svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" width="640" height="420">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="58%" stop-color="${c2}"/>
        <stop offset="100%" stop-color="${c3}"/>
      </linearGradient>
      <radialGradient id="sun" cx="72%" cy="28%" r="34%">
        <stop offset="0%" stop-color="${c4}" stop-opacity="0.95"/>
        <stop offset="100%" stop-color="${c4}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="640" height="420" fill="url(#sky)"/>
    <rect width="640" height="420" fill="url(#sun)"/>
    <circle cx="460" cy="118" r="42" fill="${c4}" opacity="0.86"/>
    <path d="M0 288 L110 212 L220 264 L350 176 L490 248 L640 194 L640 420 L0 420 Z" fill="${c1}" opacity="0.72"/>
    <path d="M0 326 L160 258 L295 308 L445 234 L640 310 L640 420 L0 420 Z" fill="${c1}" opacity="0.92"/>
    <g stroke="${c4}" stroke-opacity="0.16" stroke-width="1">
      <line x1="0" y1="84" x2="640" y2="84"/><line x1="0" y1="168" x2="640" y2="168"/>
      <line x1="0" y1="252" x2="640" y2="252"/><line x1="0" y1="336" x2="640" y2="336"/>
    </g>
    <text x="24" y="394" fill="${c4}" opacity="0.8" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="14" letter-spacing="2">${label}</text>
  </svg>`);
}

const TWEEN_THEMES = [
  ["#045f64", "#0f3f42", "#c6f56f", "#9fd4d6"],
  ["#1e293b", "#0f172a", "#38bdf8", "#cbd5e1"],
  ["#312e81", "#1e1b4b", "#c084fc", "#e0e7ff"],
  ["#14532d", "#052e16", "#86efac", "#dcfce7"],
  ["#7c2d12", "#431407", "#fdba74", "#ffedd5"],
  ["#3f3f46", "#18181b", "#f4f4f5", "#a1a1aa"],
  ["#0c4a6e", "#082f49", "#67e8f9", "#cffafe"],
  ["#4c1d95", "#2e1065", "#f0abfc", "#f5d0fe"],
];

function makeTweenImgUri(seed) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h = Math.abs(h);
  const [c1, c2, acc, light] = TWEEN_THEMES[h % TWEEN_THEMES.length];
  const cx = 180 + (h % 440);
  const cy = 120 + ((h >> 4) % 240);
  const r = 90 + ((h >> 8) % 90);
  return svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560" width="800" height="560">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient>
      <radialGradient id="o" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${acc}" stop-opacity="0.78"/><stop offset="100%" stop-color="${acc}" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="800" height="560" fill="url(#g)"/>
    <circle cx="${cx}" cy="${cy}" r="${r * 1.9}" fill="url(#o)"/>
    <circle cx="${cx}" cy="${cy}" r="${Math.round(r * 0.55)}" fill="${light}" opacity="0.22"/>
    <path d="M0 420 Q220 ${310 + (h % 80)} 420 390 T800 350 L800 560 L0 560 Z" fill="${c2}" opacity="0.65"/>
  </svg>`);
}

/* ============================================================================
 * 1. SPEC-01 HARDWARE STAGE (70 items)
 * ============================================================================ */
const SPEC01_PHOTOS_TS = `// Procedural SVG data-URI placeholders replacing upstream Unsplash photos
// (zero external photography or Unsplash assets copied).
function svgUri(svg: string): string {
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.trim());
}

const PALETTES: Record<string, [string, string, string, string, string]> = {
  fjord:        ["#1a365d", "#2c5282", "#63b3ed", "#ebf8ff", "FJORD // 61.2N"],
  strawberries: ["#742a2a", "#c53030", "#fc8181", "#fff5f5", "TRACK 01 // RED"],
  lioness:      ["#744210", "#b7791f", "#f6e05e", "#fffff0", "TRACK 02 // GOLD"],
  walrus:       ["#234e52", "#2c7a7b", "#81e6d9", "#e6fffa", "TRACK 03 // ARCTIC"],
  peaks:        ["#2a4365", "#4c51bf", "#a3bffa", "#ebf4ff", "PEAKS // 3420M"],
  highlands:    ["#22543d", "#2f855a", "#9ae6b4", "#f0fff4", "HIGHLANDS // 04"],
  camp:         ["#322659", "#6b46c1", "#f6ad55", "#faf5ff", "CAMP // DUSK"],
  river:        ["#1d4044", "#319795", "#90cdf4", "#e6fffa", "RIVER // FLOW"],
  cliffs:       ["#4a5568", "#718096", "#ed8936", "#f7fafc", "CLIFFS // COAST"],
};

export function specPhoto(name: string): string {
  const [c1, c2, c3, c4, label] = PALETTES[name] || PALETTES.fjord;
  return svgUri(\`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" width="640" height="420">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="\${c1}"/>
        <stop offset="58%" stop-color="\${c2}"/>
        <stop offset="100%" stop-color="\${c3}"/>
      </linearGradient>
      <radialGradient id="sun" cx="72%" cy="28%" r="34%">
        <stop offset="0%" stop-color="\${c4}" stop-opacity="0.95"/>
        <stop offset="100%" stop-color="\${c4}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="640" height="420" fill="url(#sky)"/>
    <rect width="640" height="420" fill="url(#sun)"/>
    <circle cx="460" cy="118" r="42" fill="\${c4}" opacity="0.86"/>
    <path d="M0 288 L110 212 L220 264 L350 176 L490 248 L640 194 L640 420 L0 420 Z" fill="\${c1}" opacity="0.72"/>
    <path d="M0 326 L160 258 L295 308 L445 234 L640 310 L640 420 L0 420 Z" fill="\${c1}" opacity="0.92"/>
    <g stroke="\${c4}" stroke-opacity="0.16" stroke-width="1">
      <line x1="0" y1="84" x2="640" y2="84"/>
      <line x1="0" y1="168" x2="640" y2="168"/>
      <line x1="0" y1="252" x2="640" y2="252"/>
      <line x1="0" y1="336" x2="640" y2="336"/>
    </g>
    <text x="24" y="394" fill="\${c4}" opacity="0.8" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="14" letter-spacing="2">\${label}</text>
  </svg>\`);
}
`;

const SPEC01_STAGE_CSS = `html, body, #root {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #e9e9e5;
  color: #1c1c1a;
  font-family: ui-monospace, "SF Mono", Menlo, Monaco, Consolas, "Liberation Mono", monospace;
  -webkit-font-smoothing: antialiased;
}

.spec01-stage-shell {
  position: relative;
  width: 100vw;
  height: 100vh;
  display: grid;
  place-items: center;
  overflow: hidden;
  background:
    radial-gradient(rgba(28, 28, 26, 0.08) 1px, transparent 1px) 0 0 / 18px 18px,
    linear-gradient(180deg, #eeede9 0%, #e4e3de 100%);
}

.spec01-fit-box {
  position: absolute;
  left: 50%;
  top: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 28px;
  transform: translate(-50%, -50%);
  transform-origin: center center;
  will-change: transform;
}

html[data-fit="1"] .spec01-fit-box {
  padding: 14px;
}

.spec01-panel {
  min-width: 300px;
  max-width: 680px;
  padding: 24px 28px;
  border-radius: 16px;
  background: #f3f2ee;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.8),
    0 1px 2px rgba(0, 0, 0, 0.08),
    0 12px 30px -12px rgba(0, 0, 0, 0.16);
}

.spec01-panel.wide {
  width: 620px;
}

.spec01-device-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
}

.stage-error {
  margin: 0;
  padding: 24px;
  font: 13px/1.6 ui-monospace, monospace;
  color: #1c1c1a;
}
`;

const SPEC01_WRAPPER_TSX = `import { useEffect, useRef, type ReactNode } from "react";
import { Hardware } from "./registry/hardware/ui/hardware";
import { Toasts } from "./registry/hardware/ui/toaster";

export function SpecStage({
  mode = "ui",
  wide = false,
  children,
}: {
  mode?: "ui" | "block";
  wide?: boolean;
  children: ReactNode;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const fit = document.documentElement.dataset.fit === "1";

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const updateScale = () => {
      box.style.transform = "translate(-50%, -50%)";
      const rect = box.getBoundingClientRect();
      const vw = window.innerWidth - (fit ? 14 : 28);
      const vh = window.innerHeight - (fit ? 14 : 28);
      if (rect.width > 0 && rect.height > 0) {
        const scale = Math.min(1, vw / rect.width, vh / rect.height);
        box.style.transform = scale < 0.99 ? \`translate(-50%, -50%) scale(\${scale.toFixed(3)})\` : "translate(-50%, -50%)";
      }
    };
    const ro = new ResizeObserver(updateScale);
    ro.observe(box);
    window.addEventListener("resize", updateScale);
    const raf = requestAnimationFrame(updateScale);
    const t1 = window.setTimeout(updateScale, 120);
    const t2 = window.setTimeout(updateScale, 360);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateScale);
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [fit, mode, wide]);

  return (
    <Hardware keyColor={{ l: 0.64, c: 0.31, h: 48 }}>
      <div ref={boxRef} className="spec01-fit-box" data-spec01="ok">
        {mode === "block" ? (
          <div className="spec01-device-wrap">{children}</div>
        ) : (
          <div className={\`spec01-panel\${wide ? " wide" : ""}\`}>{children}</div>
        )}
      </div>
      <Toasts />
    </Hardware>
  );
}
`;

const SPEC01_STAGE_TSX = `import { Component, Suspense, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./stage.css";

const loaders = import.meta.glob("./mounts/*.tsx");

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-spec01="error">Preview error: {this.state.error.message}</p>;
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
    createRoot(rootEl).render(<p className="stage-error" data-spec01="error">Preview not found: {name || "unnamed"}</p>);
    return;
  }
  try {
    const mod = (await load()) as { default: () => ReactNode };
    const Mount = mod.default;
    createRoot(rootEl).render(
      <Boundary>
        <div className="spec01-stage-shell">
          <Suspense fallback={null}>
            <Mount />
          </Suspense>
        </div>
      </Boundary>,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    createRoot(rootEl).render(<p className="stage-error" data-spec01="error">Preview error: {message}</p>);
  }
}

void boot();
`;

const SPEC01_DEMO_ALIAS = {
  "date-setter": "calendar-demo",
  "command-palette": "command-demo",
  "dpad": "d-pad-demo",
  "stepper": "number-stepper-demo",
};

const SPEC01_BLOCK_EXPORT = {
  "color": "ColorInstrument",
  "dashboard": "Dashboard",
  "image-editor": "ImageEditor",
  "midi-editor": "MidiEditor",
  "music-player": "MusicPlayer",
  "paint": "Paint",
  "timer": "Timer",
};

const SPEC01_WIDE_UI = new Set([
  "accordion", "carousel", "code-block", "data-table", "date-picker", "date-setter",
  "display", "feed", "item-list", "menubar", "navbar", "resizable", "scroll-area",
  "side-tabs", "tabs", "toolbar", "hardware",
]);

const SPEC01_CUSTOM_MOUNTS = {
  hardware: `import { useState } from "react";
import { SpecStage } from "../wrapper";
import { Button } from "../registry/hardware/ui/button";
import { ModeDial } from "../registry/hardware/ui/mode-dial";
import { FlatKnob } from "../registry/hardware/ui/flat-knob";
import { Lcd } from "../registry/hardware/ui/lcd";
import { BarGraph } from "../registry/hardware/ui/bar-graph";
import { Badge } from "../registry/hardware/ui/badge";

export default function Mount() {
  const [mode, setMode] = useState("synth");
  const [gain, setGain] = useState(68);
  return (
    <SpecStage wide>
      <div style={{ display: "grid", gap: 18 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <strong style={{ fontSize: 13, letterSpacing: "0.08em" }}>SPEC-01 // HARDWARE KIT</strong>
          <Badge tone="success">HAPTICS + AUDIO</Badge>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto auto", gap: 18, alignItems: "center" }}>
          <Lcd value={String(gain).padStart(3, "0")} label={mode.toUpperCase()} />
          <ModeDial
            label="Mode"
            value={mode}
            onValueChange={setMode}
            options={[
              { value: "synth", label: "SYN" },
              { value: "tape", label: "TAP" },
              { value: "drum", label: "DRM" },
            ]}
          />
          <FlatKnob label="Gain" value={gain} onValueChange={setGain} />
        </div>
        <BarGraph
          label="Signal levels"
          values={[
            Math.min(1, (gain + 8) / 100),
            Math.max(0.12, (gain - 6) / 100),
            Math.min(1, (gain * 0.78) / 100),
            Math.min(1, (gain * 0.9) / 100),
            Math.min(1, (gain * 0.64) / 100),
            Math.min(1, (gain * 0.82) / 100),
          ]}
        />
        <div style={{ display: "flex", gap: 10 }}>
          <Button onClick={() => setGain((g) => Math.min(100, g + 8))}>Boost +8</Button>
          <Button tone="secondary" onClick={() => setGain(68)}>Reset</Button>
        </div>
      </div>
    </SpecStage>
  );
}
`,
  card: `import { SpecStage } from "../wrapper";
import { Card } from "../registry/hardware/ui/card";
import { Badge } from "../registry/hardware/ui/badge";
import { Button } from "../registry/hardware/ui/button";

export default function Mount() {
  return (
    <SpecStage>
      <Card
        title="Signal Router"
        description="Channel A/B routing and bus attenuation"
        action={<Badge tone="success">Active</Badge>}
        footer={
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
            <span style={{ fontSize: 11, opacity: 0.65 }}>BUS 01 · 48 kHz</span>
            <Button size="sm">Commit</Button>
          </div>
        }
      >
        <p style={{ margin: 0, fontSize: 12, lineHeight: 1.6 }}>
          Molded housing card with silkscreened title bar, status badge slot, and tactile footer controls.
        </p>
      </Card>
    </SpecStage>
  );
}
`,
  "data-table": `import { SpecStage } from "../wrapper";
import { DataTable } from "../registry/hardware/ui/data-table";

const ROWS = [
  { id: "d1", name: "spec-01-prod", status: "Ready" as const, branch: "main", author: "Shu", age: "2m" },
  { id: "d2", name: "audio-synth", status: "Building" as const, branch: "feat/dsp", author: "Alex", age: "8m" },
  { id: "d3", name: "lcd-driver", status: "Queued" as const, branch: "fix/clock", author: "Mina", age: "14m" },
  { id: "d4", name: "midi-clock", status: "Error" as const, branch: "exp/sync", author: "Kai", age: "29m" },
];

export default function Mount() {
  return (
    <SpecStage wide>
      <DataTable rows={ROWS} />
    </SpecStage>
  );
}
`,
  device: `import { useState } from "react";
import { SpecStage } from "../wrapper";
import { Device } from "../registry/hardware/ui/device";
import { Lcd } from "../registry/hardware/ui/lcd";
import { Button } from "../registry/hardware/ui/button";
import { FlatKnob } from "../registry/hardware/ui/flat-knob";

export default function Mount() {
  const [power, setPower] = useState(true);
  const [freq, setFreq] = useState(44);
  return (
    <SpecStage mode="block">
      <Device model="SP-01" name="Pocket Unit" on={power}>
        <div style={{ display: "grid", gap: 16, paddingTop: 12 }}>
          <Lcd value={power ? \`\${freq}0\` : "---"} label={power ? "HZ" : "OFF"} />
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
            <FlatKnob label="Tune" value={freq} onValueChange={setFreq} />
            <Button tone={power ? "primary" : "secondary"} onClick={() => setPower((p) => !p)}>
              {power ? "Power On" : "Standby"}
            </Button>
          </div>
        </div>
      </Device>
    </SpecStage>
  );
}
`,
  feed: `import { SpecStage } from "../wrapper";
import { Feed } from "../registry/hardware/ui/feed";

export default function Mount() {
  return (
    <SpecStage wide>
      <Feed
        items={[
          { who: "Shu Ding", what: "calibrated MX-1 clock drift to ±0.2ms", when: "2m ago" },
          { who: "Mina Sato", what: "patched 7-segment LCD contrast curve", when: "18m ago" },
          { who: "Alex Kim", what: "exported PX-1 bitmap buffer to PNG", when: "1h ago" },
        ]}
      />
    </SpecStage>
  );
}
`,
  fieldset: `import { SpecStage } from "../wrapper";
import { Fieldset } from "../registry/hardware/ui/fieldset";
import { Switch } from "../registry/hardware/ui/switch";
import { Slider } from "../registry/hardware/ui/slider";

export default function Mount() {
  return (
    <SpecStage>
      <Fieldset legend="Output Stage">
        <div style={{ display: "grid", gap: 14 }}>
          <Switch label="Haptic clicks" defaultChecked />
          <Slider label="Master volume" defaultValue={72} min={0} max={100} />
        </div>
      </Fieldset>
    </SpecStage>
  );
}
`,
  icon: `import { SpecStage } from "../wrapper";
import { Icon } from "../registry/hardware/ui/icon";

const NAMES = [
  "play", "pause", "stop", "prev", "next", "shuffle", "repeat",
  "volume", "volume-mute", "music", "brush", "pen", "erase", "palette",
  "crop", "rotate", "flip", "save", "undo", "redo", "trash",
  "plus", "close", "check", "dashboard", "calendar", "settings", "search",
] as const;

export default function Mount() {
  return (
    <SpecStage wide>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: 10 }}>
        {NAMES.map((name) => (
          <div
            key={name}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
              padding: "10px 6px",
              borderRadius: 8,
              background: "rgba(0,0,0,0.035)",
            }}
          >
            <Icon name={name} />
            <span style={{ fontSize: 10, opacity: 0.7 }}>{name}</span>
          </div>
        ))}
      </div>
    </SpecStage>
  );
}
`,
  "page-wheel": `import { useState } from "react";
import { SpecStage } from "../wrapper";
import { PageWheel } from "../registry/hardware/ui/page-wheel";

export default function Mount() {
  const [page, setPage] = useState(3);
  return (
    <SpecStage>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <PageWheel page={page} pageCount={12} onPageChange={setPage} />
        <span style={{ fontSize: 11, opacity: 0.7 }}>PAGE {String(page).padStart(2, "0")} / 12</span>
      </div>
    </SpecStage>
  );
}
`,
  "side-tabs": `import { SpecStage } from "../wrapper";
import { SideTabs } from "../registry/hardware/ui/side-tabs";

export default function Mount() {
  return (
    <SpecStage wide>
      <SideTabs
        side="right"
        items={[
          { value: "fm", label: "FM", content: <p style={{ margin: 0, fontSize: 12 }}>88.5 MHz · Stereo locked · Signal 94%</p> },
          { value: "am", label: "AM", content: <p style={{ margin: 0, fontSize: 12 }}>1040 kHz · Medium wave · Low noise floor</p> },
          { value: "aux", label: "AUX", content: <p style={{ margin: 0, fontSize: 12 }}>3.5mm line-in · -6 dB pad engaged</p> },
        ]}
      />
    </SpecStage>
  );
}
`,
  skeleton: `import { SpecStage } from "../wrapper";
import { Skeleton } from "../registry/hardware/ui/skeleton";

export default function Mount() {
  return (
    <SpecStage>
      <div style={{ width: 320 }}>
        <Skeleton lines={4} />
      </div>
    </SpecStage>
  );
}
`,
  toaster: `import { SpecStage } from "../wrapper";
import { Button } from "../registry/hardware/ui/button";
import { notify } from "../registry/hardware/ui/toaster";

export default function Mount() {
  return (
    <SpecStage>
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <Button
          onClick={() =>
            notify.create({
              title: "Preset saved",
              description: "Bank A · Slot 04 written to flash.",
            })
          }
        >
          Trigger notify()
        </Button>
        <Button
          tone="secondary"
          onClick={() =>
            notify.create({
              title: "MIDI synced",
              description: "External clock locked at 120 BPM.",
            })
          }
        >
          Second toast
        </Button>
      </div>
    </SpecStage>
  );
}
`,
};

function generateSpec01() {
  const stageDir = join(root, "spec01-src");
  rmSync(stageDir, { recursive: true, force: true });
  mkdirSync(stageDir, { recursive: true });

  const specItems = items.filter((i) => i.sourceId === "spec01");
  if (!specItems.length) throw new Error("No spec01 items found in items.json");

  writeOut(stageDir, "photos.ts", SPEC01_PHOTOS_TS);
  writeOut(stageDir, "stage.css", SPEC01_STAGE_CSS);
  writeOut(stageDir, "wrapper.tsx", SPEC01_WRAPPER_TSX);
  writeOut(stageDir, "stage.tsx", SPEC01_STAGE_TSX);
  writeFileSync(join(root, "spec01-stage.html"), stageHtml("spec01", "SPEC-01 Hardware 预览舞台"));

  const writtenFiles = new Set();
  for (const item of specItems) {
    for (const f of item.files || []) {
      if (writtenFiles.has(f.path)) continue;
      writtenFiles.add(f.path);
      let content = f.content;
      if (/\.(ts|tsx)$/.test(f.path)) {
        // Rewrite @/registry/hardware/... to relative paths inside spec01-src
        content = content.replace(
          /(from\s+["']|import\s+["'])@\/(registry\/hardware\/[^"']+)(["'])/g,
          (_, pre, target, post) => `${pre}${relImport(f.path, target)}${post}`,
        );
        // Replace upstream /photos/<name>.jpg inside string literals with procedural inline SVG placeholder (zero Unsplash assets)
        content = content.replace(
          /\/photos\/([\w-]+)\.jpg/g,
          (_, name) => makeSpecPhotoUri(name),
        );
        // Avoid Rollup parsing all 5,300+ @carbon/icons-react barrel modules by rewriting to direct subpath imports
        content = content.replace(
          /import\s*\{([\s\S]*?)\}\s*from\s*["']@carbon\/icons-react["'];?/g,
          (_, names) =>
            names
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
              .map((n) => `import ${n} from "@carbon/icons-react/es/${n}.js";`)
              .join("\n"),
        );
      } else if (f.path.endsWith(".css")) {
        // Ensure zero /fonts/ URL references in CSS
        content = content.replace(/url\(["']?\/fonts\/[^)]+\)/g, 'local("ui-monospace")');
      }
      writeOut(stageDir, f.path, content);
    }
  }

  for (const item of specItems) {
    const slug = item.id.slice("spec01-".length);

    if (SPEC01_CUSTOM_MOUNTS[slug]) {
      writeOut(stageDir, `mounts/${slug}.tsx`, SPEC01_CUSTOM_MOUNTS[slug]);
      continue;
    }

    if (SPEC01_BLOCK_EXPORT[slug]) {
      const exp = SPEC01_BLOCK_EXPORT[slug];
      writeOut(
        stageDir,
        `mounts/${slug}.tsx`,
        `import { SpecStage } from "../wrapper";
import { ${exp} } from "../registry/hardware/blocks/${slug}/${slug}";

export default function Mount() {
  return (
    <SpecStage mode="block">
      <${exp} />
    </SpecStage>
  );
}
`,
      );
      continue;
    }

    const demoBase = SPEC01_DEMO_ALIAS[slug] || `${slug}-demo`;
    const demoRel = `registry/hardware/examples/${demoBase}.tsx`;
    if (!writtenFiles.has(demoRel)) {
      throw new Error(`Missing SPEC-01 demo mount for ${slug} (${demoRel})`);
    }
    const wide = SPEC01_WIDE_UI.has(slug);
    writeOut(
      stageDir,
      `mounts/${slug}.tsx`,
      `import { SpecStage } from "../wrapper";
import Demo from "../registry/hardware/examples/${demoBase}";

export default function Mount() {
  return (
    <SpecStage${wide ? " wide" : ""}>
      <Demo />
    </SpecStage>
  );
}
`,
    );
  }
  return specItems.length;
}

/* ============================================================================
 * 2. SKINS UI STAGE (163 items)
 * ============================================================================ */
const SKINS_STAGE_CSS = `@import "tailwindcss";
@import "./skins.css";

@source "./registry";
@source "./mounts";
@source "./runner.tsx";

:root {
  --sk-font-sans: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --sk-font-display: var(--sk-font-sans);
  --sk-font-mono: ui-monospace, "SF Mono", Menlo, Monaco, Consolas, monospace;
  color-scheme: light;
}
.dark {
  color-scheme: dark;
}
.light {
  color-scheme: light;
}

:root,
.light {
  --site-floor: #eeeeee;
  --site-panel: #f7f7f7;
  --site-stage: #fbfbfb;
}
.dark {
  --site-floor: #0a0a0a;
  --site-panel: var(--sk-surface);
  --site-stage: var(--sk-floor);
}

@theme inline {
  --color-site-floor: var(--site-floor);
  --color-site-panel: var(--site-panel);
  --color-site-stage: var(--site-stage);
}

html, body, #root {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: var(--site-stage);
  color: var(--sk-ink);
  font-family: var(--sk-font-sans);
  -webkit-font-smoothing: antialiased;
}

@keyframes folds-a {
  from { transform: translate3d(0, 0, 0) rotate(0deg); }
  to { transform: translate3d(3%, 2%, 0) rotate(6deg); }
}
@keyframes folds-b {
  from { transform: translate3d(0, 0, 0) rotate(0deg); }
  to { transform: translate3d(-3%, 3%, 0) rotate(-5deg); }
}
@keyframes folds-c {
  from { transform: translate3d(0, 0, 0) rotate(0deg); }
  to { transform: translate3d(2%, -3%, 0) rotate(4deg); }
}

.skins-stage-shell {
  position: relative;
  width: 100vw;
  height: 100vh;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: var(--site-stage);
  color: var(--sk-ink);
}

.skins-fit-box {
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 28px;
  transform: translate(-50%, -50%);
  transform-origin: center center;
  will-change: transform;
}

html[data-fit="1"] .skins-fit-box {
  padding: 14px;
}

.skins-fit-box.fill {
  position: absolute;
  inset: 0;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  padding: 0;
  transform: none;
}

.skins-fit-box.navbar-fill {
  position: absolute;
  inset: 0;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  padding: 20px;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  transform: none;
}

.stage-error {
  margin: 0;
  padding: 24px;
  font: 14px/1.6 ui-sans-serif, sans-serif;
  color: var(--sk-ink);
}
`;

const SKINS_RUNNER_TSX = `import { useEffect, useRef, type ComponentType, type MouseEvent, type ReactNode } from "react";
import specsData from "./specs.json";

type PropSpec = { name: string; type: string; default?: unknown; demo?: unknown; options?: string[] };
type ComponentSpec = {
  name: string;
  title: string;
  export: string;
  children?: { control: "text" | "trigger" | "none"; label: string; default: string };
  props: PropSpec[];
  preview?: { layout?: "center" | "top" | "fill"; height?: number };
};
type SkinMeta = {
  name: string;
  slug: string;
  component: string;
  title: string;
  modes: Array<"light" | "dark">;
  preview?: { backdrop?: "folds" };
};

const SPECS = specsData as unknown as {
  components: Record<string, ComponentSpec>;
  skins: Record<string, SkinMeta>;
};

function svgUri(svg: string): string {
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.trim());
}

const ARCH_GLASS_HOUSE = svgUri(\`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520" width="800" height="520">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0.6" y2="1">
      <stop offset="0%" stop-color="#0f2027"/>
      <stop offset="55%" stop-color="#203a43"/>
      <stop offset="100%" stop-color="#2c5364"/>
    </linearGradient>
    <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fef3c7" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#f59e0b" stop-opacity="0.55"/>
    </linearGradient>
  </defs>
  <rect width="800" height="520" fill="url(#bg)"/>
  <g fill="#0b1519" opacity="0.65">
    <rect x="64" y="0" width="22" height="520"/><rect x="130" y="0" width="16" height="520"/>
    <rect x="650" y="0" width="26" height="520"/><rect x="716" y="0" width="18" height="520"/>
  </g>
  <rect x="180" y="185" width="440" height="210" rx="4" fill="url(#glow)"/>
  <g stroke="#111827" stroke-width="8" fill="none">
    <rect x="180" y="185" width="440" height="210"/>
    <line x1="326" y1="185" x2="326" y2="395"/>
    <line x1="474" y1="185" x2="474" y2="395"/>
    <line x1="160" y1="185" x2="640" y2="185" stroke-width="14"/>
  </g>
  <rect x="0" y="395" width="800" height="125" fill="#0d1b20"/>
  <rect x="180" y="405" width="440" height="72" fill="#f59e0b" opacity="0.16"/>
</svg>\`);

const ARCH_COURTYARD = svgUri(\`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520" width="800" height="520">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#e2e8f0"/>
      <stop offset="50%" stop-color="#cbd5e1"/>
      <stop offset="100%" stop-color="#94a3b8"/>
    </linearGradient>
    <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#475569"/>
      <stop offset="100%" stop-color="#1e293b"/>
    </linearGradient>
  </defs>
  <rect width="800" height="520" fill="url(#sky)"/>
  <polygon points="0,0 280,0 220,340 0,340" fill="#cbd5e1"/>
  <polygon points="520,0 800,0 800,340 580,340" fill="#94a3b8"/>
  <rect x="220" y="290" width="360" height="50" fill="#64748b"/>
  <rect x="0" y="340" width="800" height="180" fill="url(#water)"/>
  <circle cx="400" cy="180" r="54" fill="#f8fafc" opacity="0.82"/>
  <ellipse cx="400" cy="410" rx="88" ry="12" fill="#e2e8f0" opacity="0.22"/>
</svg>\`);

function replaceExternalImage(val: unknown): unknown {
  if (typeof val !== "string") return val;
  if (val.includes("concrete-water-courtyard")) return ARCH_COURTYARD;
  if (val.includes("forest-glass-house") || val.includes("assets.wensity.com")) return ARCH_GLASS_HOUSE;
  return val;
}

export function Folds() {
  const sheet = "absolute aspect-square rounded-full";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-linear-35 from-sk-hue-300 to-sk-hue-100 [container-type:size] dark:from-sk-hue-900 dark:to-sk-hue-deep">
      <div
        className={\`\${sheet} -top-[58%] -right-[34%] w-[max(112%,160cqh)] bg-linear-205 from-sk-hue-400 via-sk-hue-300 to-sk-hue-200 shadow-[-30px_40px_90px] shadow-black/10 inset-shadow-[0_2px_1px] inset-shadow-white/70 motion-safe:animate-[folds-a_26s_ease-in-out_infinite_alternate] dark:from-sk-hue-700 dark:via-sk-hue-900 dark:to-sk-hue-deep dark:shadow-black/55 dark:inset-shadow-white/20\`}
      />
      <div
        className={\`\${sheet} -top-[10%] -left-[34%] w-[max(96%,124cqh)] bg-linear-140 from-sk-hue-100 via-sk-hue-300 to-sk-hue-500 shadow-[30px_36px_100px] shadow-black/12 inset-shadow-[0_2px_1px] inset-shadow-white motion-safe:animate-[folds-b_30s_ease-in-out_infinite_alternate] dark:from-sk-hue-500 dark:via-sk-hue-700 dark:to-sk-hue-deep dark:shadow-black/60 dark:inset-shadow-white/30\`}
      />
      <div
        className={\`\${sheet} -bottom-[86%] left-[6%] w-[max(104%,150cqh)] bg-linear-165 from-sk-hue-50 via-sk-hue-200 to-sk-hue-400 shadow-[0_-36px_100px] shadow-black/12 inset-shadow-[0_2px_1px] inset-shadow-white motion-safe:animate-[folds-c_34s_ease-in-out_infinite_alternate] dark:from-sk-hue-400 dark:via-sk-hue-600 dark:to-sk-hue-900 dark:shadow-black/60 dark:inset-shadow-white/30\`}
      />
      <div className="absolute inset-0 bg-radial-[70%_50%_at_50%_0%] from-white/25 to-transparent to-70% dark:from-white/8" />
    </div>
  );
}

function DemoTrigger({ children }: { children?: ReactNode }) {
  return (
    <button
      type="button"
      className="inline-flex items-center justify-center rounded-lg border border-sk-border bg-sk-surface px-4 py-2 text-sm font-medium text-sk-ink shadow-sk-card transition hover:bg-sk-hover"
    >
      {children}
    </button>
  );
}

function ToastTrigger({
  useToast,
  Button,
}: {
  useToast: () => { add: (opts: { title?: string; description?: string; type?: string }) => string };
  Button: ComponentType<Record<string, unknown>>;
}) {
  const toast = useToast();
  const firedRef = useRef(false);
  useEffect(() => {
    if (firedRef.current) return;
    firedRef.current = true;
    const t = window.setTimeout(() => {
      toast.add({
        title: "Changes saved",
        description: "Your new skin is live for everyone on the team.",
        type: "success",
      });
    }, 80);
    return () => window.clearTimeout(t);
  }, [toast]);
  return (
    <Button
      onClick={() =>
        toast.add({
          title: "Changes saved",
          description: "Your new skin is live for everyone on the team.",
          type: "success",
        })
      }
    >
      Show toast
    </Button>
  );
}

export function SkinsDemo({
  name,
  parts,
  PairedButton,
}: {
  name: string;
  parts: Record<string, unknown>;
  PairedButton?: ComponentType<Record<string, unknown>>;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const fit = document.documentElement.dataset.fit === "1";
  const meta = SPECS.skins[name];
  const spec = meta ? SPECS.components[meta.component] : undefined;

  const isBg = spec?.name === "background";
  const isNavbar = spec?.name === "navbar";
  const isFill = spec?.preview?.layout === "fill";
  const folds = meta?.preview?.backdrop === "folds" || meta?.slug === "glass";
  const modeClass = meta?.modes?.length === 1 ? meta.modes[0] : "";

  useEffect(() => {
    if (isFill) return;
    const box = boxRef.current;
    if (!box) return;
    const updateScale = () => {
      box.style.transform = "translate(-50%, -50%)";
      const rect = box.getBoundingClientRect();
      const vw = window.innerWidth - (fit ? 14 : 28);
      const vh = window.innerHeight - (fit ? 14 : 28);
      if (rect.width > 0 && rect.height > 0) {
        const scale = Math.min(1, vw / rect.width, vh / rect.height);
        box.style.transform = scale < 0.99 ? \`translate(-50%, -50%) scale(\${scale.toFixed(3)})\` : "translate(-50%, -50%)";
      }
    };
    const ro = new ResizeObserver(updateScale);
    ro.observe(box);
    window.addEventListener("resize", updateScale);
    const raf = requestAnimationFrame(updateScale);
    const t1 = window.setTimeout(updateScale, 120);
    const t2 = window.setTimeout(updateScale, 360);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateScale);
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [fit, isFill, name]);

  if (!meta || !spec) {
    return <p className="stage-error" data-skinsui="error">Unknown skin: {name}</p>;
  }

  const values: Record<string, unknown> = {};
  for (const p of spec.props) {
    const raw = p.demo !== undefined ? p.demo : p.default;
    if (raw !== undefined) values[p.name] = replaceExternalImage(raw);
  }

  let body: ReactNode = null;

  if (spec.name === "card") {
    const Card = parts.Card as ComponentType<Record<string, unknown>>;
    const CardMedia = parts.CardMedia as ComponentType<Record<string, unknown>>;
    const CardHeader = parts.CardHeader as ComponentType<Record<string, unknown>>;
    const CardTitle = parts.CardTitle as ComponentType<Record<string, unknown>>;
    const CardDescription = parts.CardDescription as ComponentType<Record<string, unknown>>;
    const CardFooter = parts.CardFooter as ComponentType<Record<string, unknown>>;
    const Btn = PairedButton || DemoTrigger;
    const btnVariant = meta.slug === "depth" ? "secondary" : "primary";
    body = (
      <div className="w-[340px]">
        <Card size={values.size} onClick={(e: MouseEvent) => e.preventDefault()}>
          <CardMedia src={ARCH_GLASS_HOUSE} alt="Glass house in the redwoods" />
          <CardHeader>
            <CardTitle>Glass house in the redwoods</CardTitle>
            <CardDescription>A quiet cabin under old trees, two hours from the city.</CardDescription>
          </CardHeader>
          <CardFooter className="justify-between">
            <span>
              <span className="font-semibold">$240</span> a night
            </span>
            <Btn size="sm" variant={btnVariant}>Book</Btn>
          </CardFooter>
        </Card>
      </div>
    );
  } else if (spec.name === "toast") {
    const Provider = parts.ToastProvider as ComponentType<{ children?: ReactNode }>;
    const useToast = parts.useToast as () => { add: (opts: { title?: string; description?: string; type?: string }) => string };
    const Btn = PairedButton || DemoTrigger;
    body = (
      <Provider>
        <ToastTrigger useToast={useToast} Button={Btn} />
      </Provider>
    );
  } else {
    const Component = parts[spec.export] as ComponentType<Record<string, unknown>>;
    const control = spec.children?.control ?? "none";
    const label = spec.children?.default ?? "";
    const child =
      control === "none" ? undefined : control === "trigger" ? <DemoTrigger>{label}</DemoTrigger> : label;
    const content = <Component {...values}>{child}</Component>;
    if (isBg) {
      body = content;
    } else if (isNavbar) {
      body = <div className="w-full max-w-[720px]">{content}</div>;
    } else if (["accordion", "tabs", "input", "textarea", "progress", "slider", "skeleton", "select", "segmented"].includes(spec.name)) {
      body = <div className="w-[360px] max-w-full flex justify-center">{content}</div>;
    } else {
      body = content;
    }
  }

  return (
    <div className={\`skins-stage-shell \${modeClass}\`} data-theme={modeClass || undefined} data-skinsui="ok">
      {folds && <Folds />}
      <div
        ref={boxRef}
        className={\`skins-fit-box\${isBg ? " fill" : isNavbar ? " navbar-fill" : ""}\`}
      >
        {body}
      </div>
    </div>
  );
}
`;

const SKINS_THEME_MOUNT_TSX = `import { useState } from "react";

const HUES = [
  { name: "Cobalt", h: 261 },
  { name: "Emerald", h: 158 },
  { name: "Amber", h: 65 },
  { name: "Rose", h: 12 },
  { name: "Violet", h: 292 },
];

const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];

export default function Mount() {
  const [dark, setDark] = useState(false);
  const [hueIdx, setHueIdx] = useState(0);
  const hue = HUES[hueIdx];
  const fit = document.documentElement.dataset.fit === "1";

  const hueVars: Record<string, string> = {
    "--sk-hue-50": \`oklch(0.975 0.013 \${hue.h})\`,
    "--sk-hue-100": \`oklch(0.945 0.028 \${hue.h})\`,
    "--sk-hue-200": \`oklch(0.895 0.055 \${hue.h})\`,
    "--sk-hue-300": \`oklch(0.825 0.094 \${hue.h})\`,
    "--sk-hue-400": \`oklch(0.735 0.146 \${hue.h})\`,
    "--sk-hue-500": \`oklch(0.655 0.195 \${hue.h})\`,
    "--sk-hue-600": \`oklch(0.575 0.243 \${hue.h})\`,
    "--sk-hue-700": \`oklch(0.495 0.228 \${hue.h})\`,
    "--sk-hue-800": \`oklch(0.415 0.199 \${hue.h})\`,
    "--sk-hue-900": \`oklch(0.335 0.16 \${hue.h})\`,
    "--sk-accent": \`oklch(0.575 0.243 \${hue.h})\`,
  };

  return (
    <div
      className={\`skins-stage-shell \${dark ? "dark" : "light"}\`}
      data-theme={dark ? "dark" : "light"}
      style={hueVars}
      data-skinsui="ok"
    >
      <div
        className="w-[540px] max-w-[calc(100vw-24px)] rounded-2xl border border-sk-border bg-sk-surface p-5 shadow-sk-raised"
        style={fit ? { transform: "scale(0.82)" } : undefined}
      >
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-sk-muted">skins.css · OKLCH Tokens</div>
            <div className="text-base font-semibold text-sk-ink">Perceptual Hue Scale · {hue.name}</div>
          </div>
          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            className="rounded-lg border border-sk-border bg-sk-well px-3 py-1.5 text-xs font-medium text-sk-ink hover:bg-sk-hover"
          >
            {dark ? "Light mode" : "Dark mode"}
          </button>
        </div>
        <div className="grid grid-cols-10 gap-1.5 mb-4">
          {STEPS.map((step) => (
            <div key={step} className="flex flex-col items-center gap-1">
              <div
                className="h-10 w-full rounded-md border border-sk-hairline"
                style={{ background: \`var(--sk-hue-\${step})\` }}
              />
              <span className="text-[10px] font-mono text-sk-muted">{step}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-1.5">
            {HUES.map((h, i) => (
              <button
                key={h.name}
                type="button"
                onClick={() => setHueIdx(i)}
                className={\`rounded-full px-2.5 py-1 text-xs font-medium border transition \${
                  i === hueIdx
                    ? "border-transparent text-white"
                    : "border-sk-border bg-sk-well text-sk-ink hover:bg-sk-hover"
                }\`}
                style={i === hueIdx ? { background: "var(--sk-accent)" } : undefined}
              >
                {h.name}
              </button>
            ))}
          </div>
          <div className="flex gap-1.5 text-[11px]">
            <span className="rounded px-2 py-0.5 bg-sk-success-soft text-sk-success font-medium">Success</span>
            <span className="rounded px-2 py-0.5 bg-sk-warning-soft text-sk-warning font-medium">Warning</span>
            <span className="rounded px-2 py-0.5 bg-sk-danger-soft text-sk-danger font-medium">Danger</span>
          </div>
        </div>
      </div>
    </div>
  );
}
`;

const SKINS_STAGE_TSX = `import { Component, Suspense, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./stage.css";

const loaders = import.meta.glob("./mounts/*.tsx");

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-skinsui="error">Preview error: {this.state.error.message}</p>;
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
    createRoot(rootEl).render(<p className="stage-error" data-skinsui="error">Preview not found: {name || "unnamed"}</p>);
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
    createRoot(rootEl).render(<p className="stage-error" data-skinsui="error">Preview error: {message}</p>);
  }
}

void boot();
`;

function generateSkinsUi() {
  const stageDir = join(root, "skinsui-src");
  rmSync(stageDir, { recursive: true, force: true });
  mkdirSync(stageDir, { recursive: true });

  const skinsItems = items.filter((i) => i.sourceId === "skinsui");
  if (!skinsItems.length) throw new Error("No skinsui items found in items.json");

  const availableButtonSkins = new Set();
  for (const item of skinsItems) {
    const slug = item.id.slice("skinsui-".length);
    if (slug.startsWith("button-")) {
      availableButtonSkins.add(slug.slice("button-".length));
    }
    for (const f of item.files || []) {
      if (f.path === "packages/tokens/skins.css") {
        writeOut(stageDir, "skins.css", f.content);
      } else if (f.path === "registry/specs.json") {
        writeOut(stageDir, "specs.json", f.content);
      } else if (f.path.startsWith("registry/") && f.path.endsWith(".tsx")) {
        writeOut(stageDir, f.path, f.content);
      }
    }
  }

  writeOut(stageDir, "stage.css", SKINS_STAGE_CSS);
  writeOut(stageDir, "runner.tsx", SKINS_RUNNER_TSX);
  writeOut(stageDir, "stage.tsx", SKINS_STAGE_TSX);
  writeFileSync(join(root, "skinsui-stage.html"), stageHtml("skinsui", "Skins UI 预览舞台"));

  for (const item of skinsItems) {
    const slug = item.id.slice("skinsui-".length);
    if (slug === "theme") {
      writeOut(stageDir, "mounts/theme.tsx", SKINS_THEME_MOUNT_TSX);
      continue;
    }

    const filePath = item.files[0].path; // registry/<comp>/<skin>/<name>.tsx
    const [, compKey, skinKey] = filePath.split("/");
    const importPath = `../${filePath.replace(/\.tsx$/, "")}`;

    if (compKey === "card" || compKey === "toast") {
      const wantedBtn = skinKey === "double" ? "outline" : availableButtonSkins.has(skinKey) ? skinKey : "flat";
      const btnImport = `../registry/button/${wantedBtn}/button-${wantedBtn}`;
      writeOut(
        stageDir,
        `mounts/${slug}.tsx`,
        `import * as parts from ${JSON.stringify(importPath)};
import { Button as PairedButton } from ${JSON.stringify(btnImport)};
import { SkinsDemo } from "../runner";

export default function Mount() {
  return <SkinsDemo name=${JSON.stringify(slug)} parts={parts} PairedButton={PairedButton as any} />;
}
`,
      );
      continue;
    }

    writeOut(
      stageDir,
      `mounts/${slug}.tsx`,
      `import * as parts from ${JSON.stringify(importPath)};
import { SkinsDemo } from "../runner";

export default function Mount() {
  return <SkinsDemo name=${JSON.stringify(slug)} parts={parts} />;
}
`,
    );
  }
  return skinsItems.length;
}

/* ============================================================================
 * 3. TWEEN UI STAGE (71 items)
 * ============================================================================ */
const TWEEN_STAGE_CSS = `@import "tailwindcss";
@import "swiper/css";

@source "./tweenui";
@source "./demos";
@source "./mounts";
@source "./wrapper.tsx";

@theme {
  --color-tween-teal: #045f64;
  --color-tween-teal-deep: #0f3f42;
  --color-tween-teal-soft: #9fd4d6;
  --color-tween-lime: #c6f56f;
  --color-tween-ink: #071d1b;
  --color-tween-ink-deep: #03110f;
  --ease-tween: cubic-bezier(0.32, 0.72, 0, 1);
  --ease-tween-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
}

:root {
  --tween-accent: #045f64;
  --background: #ffffff;
  --foreground: #09090b;
  color-scheme: light;
}

.dark {
  --tween-accent: #9fd4d6;
  --background: #071d1b;
  --foreground: #fafafa;
  color-scheme: dark;
}

html, body, #root {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #f6f8f8;
  color: #09090b;
  font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
}

.dark body,
.dark #root {
  background: #071d1b;
  color: #fafafa;
}

.no-scrollbar {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.no-scrollbar::-webkit-scrollbar {
  display: none;
}

.tween-stage-shell {
  position: relative;
  width: 100vw;
  height: 100vh;
  display: grid;
  place-items: center;
  overflow: hidden;
  background:
    radial-gradient(rgba(4, 95, 100, 0.07) 1px, transparent 1px) 0 0 / 20px 20px,
    linear-gradient(180deg, #fafcfc 0%, #f1f6f6 100%);
}

.tween-stage-shell.dark-stage {
  background:
    radial-gradient(rgba(159, 212, 214, 0.08) 1px, transparent 1px) 0 0 / 20px 20px,
    linear-gradient(180deg, #071d1b 0%, #03110f 100%);
  color: #fafafa;
}

.tween-fit-box {
  position: absolute;
  left: 50%;
  top: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  transform: translate(-50%, -50%);
  transform-origin: center center;
  will-change: transform;
}

html[data-fit="1"] .tween-fit-box {
  padding: 12px;
}

.tween-ui-frame {
  min-width: 340px;
  max-width: 820px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tween-ui-frame.wide {
  width: 780px;
}

.tween-block-frame {
  width: 1120px;
  border-radius: 20px;
  overflow: hidden;
  transform: translateZ(0);
}

.tween-block-frame.fixed-h {
  height: 620px;
}

.stage-error {
  margin: 0;
  padding: 24px;
  font: 14px/1.6 ui-sans-serif, sans-serif;
  color: #09090b;
}
`;

const TWEEN_SHIM_THEMES_TSX = `import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type ThemeCtx = {
  theme: string;
  resolvedTheme: string;
  setTheme: (next: string) => void;
};

const Ctx = createContext<ThemeCtx>({
  theme: "light",
  resolvedTheme: "light",
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState("light");
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);
  return <Ctx.Provider value={{ theme, resolvedTheme: theme, setTheme }}>{children}</Ctx.Provider>;
}

export function useTheme() {
  return useContext(Ctx);
}
`;

const TWEEN_SHIM_DYNAMIC_TSX = `import { lazy, Suspense, type ComponentType } from "react";

export default function dynamic<P extends object>(
  loader: () => Promise<{ default: ComponentType<P> } | ComponentType<P>>,
  _opts?: { ssr?: boolean; loading?: () => unknown },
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

const TWEEN_PLACEHOLDERS_TS = `// Deterministic procedural SVG placeholders replacing external Unsplash URLs inside the isolated stage.
const THEMES: Array<[string, string, string, string]> = [
  ["#045f64", "#0f3f42", "#c6f56f", "#9fd4d6"],
  ["#1e293b", "#0f172a", "#38bdf8", "#cbd5e1"],
  ["#312e81", "#1e1b4b", "#c084fc", "#e0e7ff"],
  ["#14532d", "#052e16", "#86efac", "#dcfce7"],
  ["#7c2d12", "#431407", "#fdba74", "#ffedd5"],
  ["#3f3f46", "#18181b", "#f4f4f5", "#a1a1aa"],
  ["#0c4a6e", "#082f49", "#67e8f9", "#cffafe"],
  ["#4c1d95", "#2e1065", "#f0abfc", "#f5d0fe"],
];

function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function tweenImg(seed: string): string {
  const h = hashStr(seed);
  const [c1, c2, acc, light] = THEMES[h % THEMES.length];
  const cx = 180 + (h % 440);
  const cy = 120 + ((h >> 4) % 240);
  const r = 90 + ((h >> 8) % 90);
  const svg = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560" width="800" height="560">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="\${c1}"/>
        <stop offset="100%" stop-color="\${c2}"/>
      </linearGradient>
      <radialGradient id="o" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="\${acc}" stop-opacity="0.78"/>
        <stop offset="100%" stop-color="\${acc}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="800" height="560" fill="url(#g)"/>
    <circle cx="\${cx}" cy="\${cy}" r="\${r * 1.9}" fill="url(#o)"/>
    <circle cx="\${cx}" cy="\${cy}" r="\${Math.round(r * 0.55)}" fill="\${light}" opacity="0.22"/>
    <path d="M0 420 Q220 \${310 + (h % 80)} 420 390 T800 350 L800 560 L0 560 Z" fill="\${c2}" opacity="0.65"/>
    <g stroke="\${light}" stroke-opacity="0.12" stroke-width="1">
      <line x1="0" y1="140" x2="800" y2="140"/><line x1="0" y1="280" x2="800" y2="280"/><line x1="0" y1="420" x2="800" y2="420"/>
      <line x1="200" y1="0" x2="200" y2="560"/><line x1="400" y1="0" x2="400" y2="560"/><line x1="600" y1="0" x2="600" y2="560"/>
    </g>
  </svg>\`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
`;

const TWEEN_WRAPPER_TSX = `import { useEffect, useRef, type ReactNode } from "react";
import { ThemeProvider } from "./shims/next-themes";

export function TweenStage({
  mode = "ui",
  wide = false,
  fixedHeight = false,
  dark = false,
  children,
}: {
  mode?: "ui" | "block";
  wide?: boolean;
  fixedHeight?: boolean;
  dark?: boolean;
  children: ReactNode;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const fit = document.documentElement.dataset.fit === "1";

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const updateScale = () => {
      box.style.transform = "translate(-50%, -50%)";
      const rect = box.getBoundingClientRect();
      const vw = window.innerWidth - (fit ? 14 : 28);
      const vh = window.innerHeight - (fit ? 14 : 28);
      if (rect.width > 0 && rect.height > 0) {
        const scale = Math.min(1, vw / rect.width, vh / rect.height);
        box.style.transform = scale < 0.99 ? \`translate(-50%, -50%) scale(\${scale.toFixed(3)})\` : "translate(-50%, -50%)";
      }
    };
    const ro = new ResizeObserver(updateScale);
    ro.observe(box);
    window.addEventListener("resize", updateScale);
    const raf = requestAnimationFrame(updateScale);
    const t1 = window.setTimeout(updateScale, 150);
    const t2 = window.setTimeout(updateScale, 480);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateScale);
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [fit, mode, wide, fixedHeight]);

  return (
    <ThemeProvider>
      <div className={\`tween-stage-shell\${dark ? " dark-stage dark" : ""}\`}>
        <div ref={boxRef} className="tween-fit-box" data-tweenui="ok">
          {mode === "block" ? (
            <div className={\`tween-block-frame\${fixedHeight ? " fixed-h" : ""}\`}>{children}</div>
          ) : (
            <div className={\`tween-ui-frame\${wide ? " wide" : ""}\`}>{children}</div>
          )}
        </div>
      </div>
    </ThemeProvider>
  );
}
`;

const TWEEN_STAGE_TSX = `import { Component, Suspense, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./stage.css";

const loaders = import.meta.glob("./mounts/*.tsx");

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-tweenui="error">Preview error: {this.state.error.message}</p>;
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
    createRoot(rootEl).render(<p className="stage-error" data-tweenui="error">Preview not found: {name || "unnamed"}</p>);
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
    createRoot(rootEl).render(<p className="stage-error" data-tweenui="error">Preview error: {message}</p>);
  }
}

void boot();
`;

const TWEEN_DARK_SLUGS = new Set([
  "cta-starfall",
  "footer-wordmark-rise",
  "footer-pulse-links",
  "kinetic-type-ring",
  "testimonial-ring",
  "gyro-gallery",
  "loader-line-fold",
  "loader-iris-ring",
]);

const TWEEN_FIXED_H_BLOCKS = new Set([
  "loader-line-fold",
  "loader-iris-ring",
  "navbar-push-menu",
  "navbar-pill-glide",
  "navbar-corner-panel",
  "navbar-gooey-bloom",
  "testimonial-reel-focus",
  "process-sticky-steps",
  "gyro-gallery",
  "testimonial-ring",
  "kinetic-type-ring",
]);

const TWEEN_WIDE_UI = new Set([
  "faq-accordion",
  "logo-orbit",
  "logo-cycle",
  "logo-wave",
  "image-fan-slider",
  "morphing-text",
  "wordmark-reveal",
  "morphing-search",
  "elastic-slider",
  "package-command",
  "morph-dropzone",
  "number-counter",
  "theme-toggle-reveal",
]);

function rewriteTweenCode(relFile, code) {
  let out = code;
  out = out.replace(
    /(from\s+["']|import\s*\(\s*["'])@\/(?:components|registry)\/tweenui\/([^"']+)(["'])/g,
    (_, pre, target, post) => `${pre}${relImport(relFile, `tweenui/${target}`)}${post}`,
  );
  out = out.replace(
    /(from\s+["'])@\/lib\/utils(["'])/g,
    (_, pre, post) => `${pre}${relImport(relFile, "lib/utils")}${post}`,
  );
  out = out.replace(
    /(from\s+["'])next-themes(["'])/g,
    (_, pre, post) => `${pre}${relImport(relFile, "shims/next-themes")}${post}`,
  );
  out = out.replace(
    /(from\s+["'])next\/dynamic(["'])/g,
    (_, pre, post) => `${pre}${relImport(relFile, "shims/next-dynamic")}${post}`,
  );
  out = out.replace(
    /['"]\/audio\/tween-ui-voice-sample\.mp3['"]/g,
    "undefined",
  );
  // Replace external Unsplash image URLs inside stage runtime with deterministic procedural SVGs
  if (out.includes("images.unsplash.com")) {
    const hasTemplate = /`https:\/\/images\.unsplash\.com\/\$\{/.test(out);
    if (hasTemplate) {
      const phImp = relImport(relFile, "placeholders");
      out = `import { tweenImg } from ${JSON.stringify(phImp)};\n` + out.replace(
        /`https:\/\/images\.unsplash\.com\/\$\{([^}]+)\}[^`]*`/g,
        (_, expr) => `tweenImg(String(${expr}))`,
      );
    }
    out = out.replace(
      /https:\/\/images\.unsplash\.com\/([^"'\s`)]+)/g,
      (_, rest) => makeTweenImgUri(rest),
    );
  }
  return out;
}

function generateTweenUi() {
  const stageDir = join(root, "tweenui-src");
  rmSync(stageDir, { recursive: true, force: true });
  mkdirSync(stageDir, { recursive: true });

  const tweenItems = items.filter((i) => i.sourceId === "tweenui");
  if (!tweenItems.length) throw new Error("No tweenui items found in items.json");

  writeOut(stageDir, "stage.css", TWEEN_STAGE_CSS);
  writeOut(stageDir, "shims/next-themes.tsx", TWEEN_SHIM_THEMES_TSX);
  writeOut(stageDir, "shims/next-dynamic.tsx", TWEEN_SHIM_DYNAMIC_TSX);
  writeOut(stageDir, "placeholders.ts", TWEEN_PLACEHOLDERS_TS);
  writeOut(stageDir, "wrapper.tsx", TWEEN_WRAPPER_TSX);
  writeOut(stageDir, "stage.tsx", TWEEN_STAGE_TSX);
  writeFileSync(join(root, "tweenui-stage.html"), stageHtml("tweenui", "Tween UI 预览舞台"));

  for (const item of tweenItems) {
    const slug = item.id.slice("tweenui-".length);
    for (const f of item.files || []) {
      if (f.path === "lib/utils.ts") {
        writeOut(stageDir, "lib/utils.ts", f.content);
      } else if (f.path.startsWith("components/tweenui/")) {
        const rel = `tweenui/${f.path.slice("components/tweenui/".length)}`;
        writeOut(stageDir, rel, rewriteTweenCode(rel, f.content));
      } else if (f.path.startsWith("examples/")) {
        const rel = `demos/${slug}.tsx`;
        writeOut(stageDir, rel, rewriteTweenCode(rel, f.content));
      }
    }

    const isBlock = (item.tags || []).includes("区块");
    const dark = TWEEN_DARK_SLUGS.has(slug);
    const fixedHeight = TWEEN_FIXED_H_BLOCKS.has(slug);
    const wide = TWEEN_WIDE_UI.has(slug);

    writeOut(
      stageDir,
      `mounts/${slug}.tsx`,
      `import { TweenStage } from "../wrapper";
import Demo from "../demos/${slug}";

export default function Mount() {
  return (
    <TweenStage mode=${JSON.stringify(isBlock ? "block" : "ui")}${wide ? " wide" : ""}${fixedHeight ? " fixedHeight" : ""}${dark ? " dark" : ""}>
      <Demo />
    </TweenStage>
  );
}
`,
    );
  }
  return tweenItems.length;
}

const specCount = generateSpec01();
const skinsCount = generateSkinsUi();
const tweenCount = generateTweenUi();
console.log(`Generated Jan-02 stages: spec01 (${specCount}), skinsui (${skinsCount}), tweenui (${tweenCount}).`);
