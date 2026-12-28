/**
 * Generate isolated preview stages for the 3 Dec-28 MIT sources:
 *   - gallium    (42 liquid-metal WebGL2 React components + GalliumProvider & prefixed CSS)
 *   - clackables (143 free MIT 3D interactive toy components + 8-module Three.js/WebAudio engine)
 *   - wizardcn   (82 free MIT Spellwork components, blocks & visual UI/FX pieces + shared cores)
 *
 * All component sources are extracted directly from src/data/items.json so CI builds
 * are 100% reproducible without external network access.
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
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
 * 1. GALLIUM STAGE (42 items)
 * ============================================================================ */
const GA_STAGE_CSS = `html, body, #root {
  margin: 0;
  width: 100%;
  min-height: 100%;
  background: var(--ga-ground, #e7e4df);
  color: var(--ga-ink, #15171a);
  font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}

.ga-demo-stage {
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px 20px;
  background:
    radial-gradient(circle at 22% 18%, rgba(255, 255, 255, 0.55), transparent 50%),
    radial-gradient(circle at 80% 84%, rgba(200, 147, 58, 0.14), transparent 52%),
    var(--ga-ground, #e7e4df);
}

.ga-demo-inner {
  width: 100%;
  max-width: 580px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.ga-demo-inner--wide {
  max-width: 780px;
}

.ga-demo-stack {
  width: 100%;
  max-width: 440px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ga-demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 14px;
}

.ga-demo-note {
  margin: 0;
  font-size: 13px;
  color: var(--ga-ink-muted, #545a62);
  text-align: center;
}

.stage-error {
  margin: 0;
  padding: 24px;
  font: 14px/1.6 ui-sans-serif, sans-serif;
  color: #1f2937;
}
`;

const GA_STAGE_TSX = `import { Component, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./dist/tokens.prefixed.css";
import "./dist/gallium.css";
import "./dist/looks.prefixed.css";
import "./stage.css";
import { GalliumProvider } from "./src/provider";

const loaders = import.meta.glob("./mounts/*.tsx");

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-gallium="error">Preview error: {this.state.error.message}</p>;
    }
    return this.props.children;
  }
}

function setupFit(fit: boolean) {
  if (!fit) return;
  const style = document.createElement("style");
  style.textContent = "html,body,#root{overflow:hidden!important;height:100%!important;scrollbar-width:none!important}.ga-demo-stage{min-height:100vh!important;padding:10px!important}";
  document.head.appendChild(style);
  const rescale = () => {
    const body = document.body;
    const inner = document.querySelector<HTMLElement>(".ga-demo-inner");
    if (!body || !inner) return;
    body.style.zoom = "1";
    const vw = window.innerWidth || 1;
    const vh = window.innerHeight || 1;
    const rect = inner.getBoundingClientRect();
    const sw = Math.max(rect.width + 20, 1);
    const sh = Math.max(rect.height + 20, 1);
    const scale = Math.max(0.42, Math.min(1, vw / sw, vh / sh));
    if (scale < 0.99) body.style.zoom = scale.toFixed(3);
  };
  window.addEventListener("resize", rescale);
  setTimeout(() => { rescale(); requestAnimationFrame(rescale); setTimeout(rescale, 280); }, 60);
}

async function boot() {
  const rootEl = document.getElementById("root");
  if (!rootEl) return;
  document.documentElement.dataset.theme = "light";
  const sp = new URLSearchParams(location.search);
  const name = sp.get("name") || "";
  setupFit(sp.get("fit") === "1");
  enableStageEn(rootEl);
  const load = loaders[\`./mounts/\${name}.tsx\`];
  if (!name || !load) {
    createRoot(rootEl).render(<p className="stage-error" data-gallium="error">Preview not found: {name || "unnamed"}</p>);
    return;
  }
  try {
    const mod = (await load()) as { default: () => ReactNode; wide?: boolean };
    const Mount = mod.default;
    createRoot(rootEl).render(
      <Boundary>
        <GalliumProvider alloy="gallium">
          <div className="ga-demo-stage" data-gallium="ok">
            <div className={mod.wide ? "ga-demo-inner ga-demo-inner--wide" : "ga-demo-inner"}>
              <Mount />
            </div>
          </div>
        </GalliumProvider>
      </Boundary>,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    createRoot(rootEl).render(<p className="stage-error" data-gallium="error">Preview error: {message}</p>);
  }
}

void boot();
`;

const GA_MOUNTS = {
  button: `import { useState } from "react";
import { Button } from "../src/components/Button";

export default function Mount() {
  const [count, setCount] = useState(0);
  return (
    <div className="ga-demo-row">
      <Button onClick={() => setCount((c) => c + 1)}>Pour alloy{count ? \` (\${count})\` : ""}</Button>
      <Button alloy="gilt" onClick={() => setCount((c) => c + 1)}>Gilt action</Button>
      <Button variant="quiet" onClick={() => setCount(0)}>Reset</Button>
    </div>
  );
}
`,
  toggle: `import { useState } from "react";
import { Toggle } from "../src/components/Toggle";

export default function Mount() {
  const [on, setOn] = useState(true);
  const [gilt, setGilt] = useState(false);
  return (
    <div className="ga-demo-stack" style={{ maxWidth: 280 }}>
      <Toggle checked={on} onChange={setOn}>Ambient reflections</Toggle>
      <Toggle checked={gilt} onChange={setGilt}>Low-power room spring</Toggle>
    </div>
  );
}
`,
  segmented: `import { useState } from "react";
import { Segmented } from "../src/components/Segmented";

export default function Mount() {
  const [view, setView] = useState("overview");
  return (
    <>
      <Segmented
        aria-label="Workspace view"
        value={view}
        onChange={setView}
        options={[
          { value: "overview", label: "Overview" },
          { value: "metrics", label: "Metrics" },
          { value: "shaders", label: "Shaders" },
        ]}
      />
      <p className="ga-demo-note">Active mode: {view}</p>
    </>
  );
}
`,
  slider: `import { useState } from "react";
import { Slider } from "../src/components/Slider";

export default function Mount() {
  const [val, setVal] = useState(64);
  const [range, setRange] = useState<[number, number]>([24, 78]);
  return (
    <div className="ga-demo-stack">
      <Slider label="Surface tension" min={0} max={100} value={val} onChange={setVal} format={(n) => \`\${n}%\`} />
      <Slider label="Temperature band" min={0} max={100} value={range} onChange={setRange} format={(n) => \`\${n}°C\`} />
    </div>
  );
}
`,
  pool: `import { Pool } from "../src/components/Pool";

export default function Mount() {
  return (
    <div className="ga-demo-row">
      <Pool droplets={4} seed={7} style={{ padding: "28px 42px", textAlign: "center" }}>
        <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.02em" }}>29.76 °C</div>
        <div style={{ fontSize: 12, opacity: 0.72, marginTop: 4 }}>Gallium melting point</div>
      </Pool>
      <Pool alloy="gilt" droplets={3} seed={19} style={{ padding: "24px 32px", textAlign: "center" }}>
        <div style={{ fontSize: 28, fontWeight: 700 }}>99.9%</div>
        <div style={{ fontSize: 12, opacity: 0.72, marginTop: 4 }}>Refined purity</div>
      </Pool>
    </div>
  );
}
`,
  glyph: `import { Glyph } from "../src/components/Glyph";

export default function Mount() {
  return (
    <div className="ga-demo-row">
      <Glyph shape="sparkle" size={76} alloy="gallium" label="Sparkle" />
      <Glyph shape="star" size={76} alloy="gilt" points={6} label="Star" />
      <Glyph shape="petals" size={76} alloy="copper" label="Petals" />
      <Glyph shape="knot" size={76} alloy="bismuth" label="Knot" />
    </div>
  );
}
`,
  badge: `import { Badge } from "../src/components/Badge";

export default function Mount() {
  return (
    <div className="ga-demo-row">
      <Badge tone="neutral">Draft</Badge>
      <Badge tone="patina">Verified</Badge>
      <Badge tone="brass">Pending</Badge>
      <Badge tone="rust">Attention</Badge>
    </div>
  );
}
`,
  "text-field": `import { useState } from "react";
import { TextField } from "../src/components/TextField";

export default function Mount() {
  const [val, setVal] = useState("gallium-loft");
  return (
    <div className="ga-demo-stack">
      <TextField
        label="Alloy profile"
        prefix="@"
        value={val}
        onChange={(e) => setVal(e.currentTarget.value)}
        hint="Shared across all WebGL2 surfaces in this scope."
      />
    </div>
  );
}
`,
  checkbox: `import { useState } from "react";
import { Checkbox } from "../src/components/Checkbox";

export default function Mount() {
  const [a, setA] = useState(true);
  const [b, setB] = useState(false);
  return (
    <div className="ga-demo-stack" style={{ maxWidth: 300 }}>
      <Checkbox checked={a} onChange={setA}>Track room pointer tilt</Checkbox>
      <Checkbox checked={b} onChange={setB}>Force flat CSS fallback</Checkbox>
      <Checkbox indeterminate checked={false} onChange={() => {}}>Mixed alloy override</Checkbox>
    </div>
  );
}
`,
  "radio-group": `import { useState } from "react";
import { RadioGroup } from "../src/components/RadioGroup";

export default function Mount() {
  const [alloy, setAlloy] = useState("gallium");
  return (
    <div className="ga-demo-stack" style={{ maxWidth: 320 }}>
      <RadioGroup
        aria-label="Choose alloy"
        value={alloy}
        onChange={setAlloy}
        options={[
          { value: "gallium", label: "Gallium", hint: "Liquid chrome neutral" },
          { value: "gilt", label: "Gilt", hint: "Warm specular gold" },
          { value: "bismuth", label: "Bismuth", hint: "Iridescent oxide film" },
        ]}
      />
    </div>
  );
}
`,
  progress: `import { useEffect, useState } from "react";
import { Progress } from "../src/components/Progress";

export default function Mount() {
  const [value, setValue] = useState(62);
  useEffect(() => {
    const id = window.setInterval(() => setValue((v) => (v >= 96 ? 18 : v + 8)), 1100);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="ga-demo-stack">
      <Progress label="Compiling shader atlas" value={value} max={100} format={(n) => \`\${n}%\`} />
      <Progress label="Streaming environment map" alloy="gilt" />
    </div>
  );
}
`,
  spinner: `import { Spinner } from "../src/components/Spinner";

export default function Mount() {
  return (
    <div className="ga-demo-row" style={{ gap: 28 }}>
      <Spinner size={36} alloy="gallium" label="Loading gallium" />
      <Spinner size={48} alloy="gilt" label="Loading gilt" />
      <Spinner size={40} alloy="copper" label="Loading copper" />
    </div>
  );
}
`,
  toast: `import { useState } from "react";
import { Toast } from "../src/components/Toast";
import { Button } from "../src/components/Button";

export default function Mount() {
  const [open, setOpen] = useState(true);
  return (
    <div className="ga-demo-stack" style={{ alignItems: "center" }}>
      <Toast
        open={open}
        tone="success"
        onDismiss={() => setOpen(false)}
        action={<Button size="sm" variant="quiet" onClick={() => setOpen(false)}>Undo</Button>}
      >
        Alloy preset saved to workspace.
      </Toast>
      {!open && <Button size="sm" onClick={() => setOpen(true)}>Show toast again</Button>}
    </div>
  );
}
`,
  dialog: `import { useState } from "react";
import { Dialog } from "../src/components/Dialog";
import { Button } from "../src/components/Button";

export default function Mount() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
      trigger={<Button>Open liquid dialog</Button>}
      title="Publish release v2.4"
      description="All 42 liquid-metal components share a single WebGL2 context."
      actions={(close) => (
        <>
          <Button variant="quiet" onClick={close}>Cancel</Button>
          <Button alloy="gilt" onClick={close}>Publish</Button>
        </>
      )}
    >
      <p style={{ margin: 0 }}>Confirm publishing the current alloy tokens and shader build.</p>
    </Dialog>
  );
}
`,
  menu: `import { useState } from "react";
import { Menu } from "../src/components/Menu";

export default function Mount() {
  const [picked, setPicked] = useState("Gallium");
  const [grid, setGrid] = useState(true);
  return (
    <div className="ga-demo-stack" style={{ alignItems: "center" }}>
      <Menu
        label="Surface actions"
        items={[
          { group: "Alloy" },
          { label: "Switch to Gallium", hint: "⌘1", onSelect: () => setPicked("Gallium") },
          { label: "Switch to Gilt", hint: "⌘2", onSelect: () => setPicked("Gilt") },
          { separator: true },
          { type: "checkbox", label: "Show studio grid", checked: grid, onCheckedChange: setGrid },
          { label: "Reset room tilt", tone: "rust", onSelect: () => setPicked("Reset") },
        ]}
      />
      <p className="ga-demo-note">Last choice: {picked} · Grid {grid ? "on" : "off"}</p>
    </div>
  );
}
`,
  tooltip: `import { Tooltip } from "../src/components/Tooltip";
import { Button } from "../src/components/Button";

export default function Mount() {
  return (
    <div className="ga-demo-row">
      <Tooltip content="Single WebGL2 context" open>
        <Button>Hover or focus</Button>
      </Tooltip>
    </div>
  );
}
`,
  popover: `import { useState } from "react";
import { Popover } from "../src/components/Popover";
import { Button } from "../src/components/Button";
import { Toggle } from "../src/components/Toggle";

export default function Mount() {
  const [specular, setSpecular] = useState(true);
  return (
    <Popover
      defaultOpen
      showClose
      title="Studio lighting"
      trigger={<Button>Lighting options</Button>}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 10, minWidth: 210 }}>
        <Toggle checked={specular} onChange={setSpecular}>Key window reflection</Toggle>
      </div>
    </Popover>
  );
}
`,
  select: `import { useState } from "react";
import { Select } from "../src/components/Select";

export default function Mount() {
  const [val, setVal] = useState("loft");
  return (
    <div className="ga-demo-stack" style={{ maxWidth: 320 }}>
      <Select
        label="Studio environment"
        value={val}
        onChange={setVal}
        options={[
          { value: "loft", label: "North Loft", hint: "Soft skylight" },
          { value: "foundry", label: "Foundry", hint: "Warm amber rim" },
          { value: "observatory", label: "Observatory", hint: "Cool night chrome" },
        ]}
      />
    </div>
  );
}
`,
  toaster: `import { useEffect } from "react";
import { Toaster, toast } from "../src/components/Toaster";
import { Button } from "../src/components/Button";

export default function Mount() {
  useEffect(() => {
    const id = toast.success("WebGL2 renderer ready.", { duration: 12000 });
    return () => toast.dismiss(id);
  }, []);
  return (
    <>
      <div className="ga-demo-row">
        <Button onClick={() => toast.success("Alloy exported.")}>Success toast</Button>
        <Button variant="quiet" onClick={() => toast.error("Shader link failed.")}>Error toast</Button>
      </div>
      <Toaster placement="bottom-center" />
    </>
  );
}
`,
  tabs: `import { Tabs } from "../src/components/Tabs";

export default function Mount() {
  return (
    <div className="ga-demo-stack">
      <Tabs
        aria-label="Renderer sections"
        defaultValue="physics"
        tabs={[
          { value: "physics", label: "Springs", content: <p style={{ margin: 0 }}>Underdamped lead, trail and press springs drive each surface.</p> },
          { value: "shaders", label: "Shaders", content: <p style={{ margin: 0 }}>Signed-distance capsules blend seamlessly inside one WebGL2 pass.</p> },
          { value: "fallback", label: "Fallback", content: <p style={{ margin: 0 }}>Gracefully degrades to matte flat CSS when WebGL2 is unavailable.</p> },
        ]}
      />
    </div>
  );
}
`,
  "scroll-area": `import { ScrollArea } from "../src/components/ScrollArea";

const entries = [
  "01 · Single WebGL2 context",
  "02 · Prefixed --ga-* tokens",
  "03 · Seven built-in metallic alloys",
  "04 · Meniscus highlight shading",
  "05 · Underdamped spring physics",
  "06 · Pointer room-tilt tracking",
  "07 · Accessible keyboard focus",
  "08 · Zero-flash flat CSS fallback",
];

export default function Mount() {
  return (
    <ScrollArea
      type="always"
      aria-label="Gallium features"
      style={{ width: "100%", maxWidth: 360, height: 170, border: "1px solid var(--ga-hairline)", borderRadius: 14, padding: 14, background: "var(--ga-ground-raised)" }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {entries.map((item) => <div key={item} style={{ fontSize: 14 }}>{item}</div>)}
      </div>
    </ScrollArea>
  );
}
`,
  "toggle-group": `import { useState } from "react";
import { ToggleGroup } from "../src/components/ToggleGroup";

export default function Mount() {
  const [vals, setVals] = useState(["specular", "tilt"]);
  return (
    <ToggleGroup
      aria-label="Surface layers"
      value={vals}
      onChange={setVals}
      options={[
        { value: "specular", label: "Specular" },
        { value: "tilt", label: "Room tilt" },
        { value: "film", label: "Oxide film" },
      ]}
    />
  );
}
`,
  accordion: `import { Accordion } from "../src/components/Accordion";

export default function Mount() {
  return (
    <div className="ga-demo-stack">
      <Accordion
        defaultValue={["webgl"]}
        items={[
          { value: "webgl", title: "How many WebGL contexts are used?", content: "Exactly one shared WebGL2 context renders every visible surface." },
          { value: "tokens", title: "Does it clash with Tailwind CSS?", content: "tokens.prefixed.css namespaces every variable under --ga-* inside @layer." },
          { value: "motion", title: "What about reduced motion?", content: "Springs snap immediately and room tracking pauses automatically." },
        ]}
      />
    </div>
  );
}
`,
  drawer: `import { useState } from "react";
import { Drawer } from "../src/components/Drawer";
import { Button } from "../src/components/Button";
import { Toggle } from "../src/components/Toggle";

export default function Mount() {
  const [open, setOpen] = useState(false);
  const [tilt, setTilt] = useState(true);
  return (
    <Drawer
      open={open}
      onOpenChange={setOpen}
      side="end"
      size={320}
      trigger={<Button>Open side drawer</Button>}
      title="Material inspector"
      description="Tune surface alloy and room reflection settings."
      actions={(close) => <Button onClick={close}>Done</Button>}
    >
      <Toggle checked={tilt} onChange={setTilt}>Pointer room tracking</Toggle>
    </Drawer>
  );
}
`,
  alert: `import { Alert } from "../src/components/Alert";
import { Button } from "../src/components/Button";

export default function Mount() {
  return (
    <div className="ga-demo-stack">
      <Alert tone="patina" title="WebGL2 active">
        All liquid-metal controls are rendering on a single GPU context.
      </Alert>
      <Alert tone="warning" title="High viscosity" action={<Button size="sm" variant="quiet">Reset</Button>}>
        Slow spring damping is currently enabled for this preview.
      </Alert>
    </div>
  );
}
`,
  card: `import { Card } from "../src/components/Card";
import { Button } from "../src/components/Button";
import { Badge } from "../src/components/Badge";

export default function Mount() {
  return (
    <Card
      accent
      alloy="gilt"
      title="Liquid Metal Surface"
      description="Matte container with an accent gallium droplet."
      style={{ width: "100%", maxWidth: 360 }}
      actions={
        <>
          <Button size="sm">Inspect</Button>
          <Button size="sm" variant="quiet">Docs</Button>
        </>
      }
    >
      <div style={{ display: "flex", gap: 8 }}>
        <Badge tone="patina">WebGL2</Badge>
        <Badge tone="neutral">MIT</Badge>
      </div>
    </Card>
  );
}
`,
  textarea: `import { useState } from "react";
import { Textarea } from "../src/components/Textarea";

export default function Mount() {
  const [text, setText] = useState("Notes on specular rim width and spring damping.");
  return (
    <div className="ga-demo-stack">
      <Textarea
        label="Shader notes"
        value={text}
        onChange={(e) => setText(e.currentTarget.value)}
        maxLength={140}
        showCount
        rows={3}
      />
    </div>
  );
}
`,
  field: `import { Field } from "../src/components/Field";

export default function Mount() {
  return (
    <div className="ga-demo-stack" style={{ maxWidth: 340 }}>
      <Field label="Alloy hex tint" hint="Used for custom --alloy-f0 specular colour." required>
        <input
          type="text"
          defaultValue="#f0c97a"
          style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: "1px solid var(--ga-hairline)", background: "var(--ga-ground-raised)", color: "var(--ga-ink)", boxSizing: "border-box" }}
        />
      </Field>
    </div>
  );
}
`,
  "number-input": `import { useState } from "react";
import { NumberInput } from "../src/components/NumberInput";

export default function Mount() {
  const [n, setN] = useState<number | null>(420);
  return (
    <div className="ga-demo-stack" style={{ maxWidth: 280 }}>
      <NumberInput label="Spring stiffness" value={n} onChange={setN} min={60} max={900} step={20} hint="Lead spring k value" />
    </div>
  );
}
`,
  skeleton: `import { Skeleton } from "../src/components/Skeleton";

export default function Mount() {
  return (
    <div className="ga-demo-stack" style={{ maxWidth: 340 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <Skeleton variant="circle" width={44} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
          <Skeleton width="65%" height={14} />
          <Skeleton width="42%" height={12} />
        </div>
      </div>
      <Skeleton variant="rect" height={72} />
      <Skeleton lines={2} />
    </div>
  );
}
`,
  avatar: `import { Avatar } from "../src/components/Avatar";

export default function Mount() {
  return (
    <div className="ga-demo-row" style={{ gap: 18 }}>
      <Avatar alt="Ada Lovelace" name="Ada Lovelace" size="lg" status="online" />
      <Avatar alt="Alan Turing" name="Alan Turing" size="md" status="away" />
      <Avatar alt="Grace Hopper" name="Grace Hopper" size="md" shape="rounded" status="busy" />
      <Avatar alt="Margaret Hamilton" name="Margaret Hamilton" size="sm" status="offline" />
    </div>
  );
}
`,
  breadcrumbs: `import { Breadcrumbs } from "../src/components/Breadcrumbs";

export default function Mount() {
  return (
    <Breadcrumbs
      items={[
        { label: "Foundry", href: "#foundry" },
        { label: "Alloys", href: "#alloys" },
        { label: "Gallium", href: "#gallium" },
        { label: "Breadcrumbs" },
      ]}
    />
  );
}
`,
  "nav-list": `import { useState } from "react";
import { NavList } from "../src/components/NavList";

export default function Mount() {
  const [active, setActive] = useState("surfaces");
  return (
    <div style={{ width: "100%", maxWidth: 260 }}>
      <NavList
        aria-label="Library sections"
        value={active}
        items={[
          { value: "overview", label: "Overview", onClick: () => setActive("overview") },
          { value: "surfaces", label: "Surfaces", count: 42, onClick: () => setActive("surfaces") },
          { value: "tokens", label: "Tokens", count: 7, onClick: () => setActive("tokens") },
          { value: "diagnostics", label: "Diagnostics", onClick: () => setActive("diagnostics") },
        ]}
      />
    </div>
  );
}
`,
  pagination: `import { useState } from "react";
import { Pagination } from "../src/components/Pagination";

export default function Mount() {
  const [page, setPage] = useState(3);
  return (
    <>
      <Pagination page={page} count={12} onChange={setPage} />
      <p className="ga-demo-note">Page {page} of 12</p>
    </>
  );
}
`,
  stepper: `import { useState } from "react";
import { Stepper } from "../src/components/Stepper";

export default function Mount() {
  const [step, setStep] = useState(1);
  return (
    <div className="ga-demo-stack" style={{ maxWidth: 480 }}>
      <Stepper
        current={step}
        onStepClick={setStep}
        steps={[
          { label: "Alloy", description: "Pick metal" },
          { label: "Studio", description: "Set lighting" },
          { label: "Ship", description: "Bundle CSS" },
        ]}
      />
    </div>
  );
}
`,
  "data-table": `import { DataTable } from "../src/components/DataTable";
import { Badge } from "../src/components/Badge";

export const wide = true;

interface AlloyRow { id: string; name: string; melt: string; finish: string; status: "patina" | "brass" | "neutral"; }
const ROWS: AlloyRow[] = [
  { id: "1", name: "Gallium", melt: "29.8 °C", finish: "Mirror", status: "patina" },
  { id: "2", name: "Gilt", melt: "1064 °C", finish: "Warm gold", status: "brass" },
  { id: "3", name: "Copper", melt: "1085 °C", finish: "Satin", status: "neutral" },
  { id: "4", name: "Bismuth", melt: "271.4 °C", finish: "Oxide film", status: "patina" },
];

export default function Mount() {
  return (
    <div style={{ width: "100%" }}>
      <DataTable
        caption="Metal alloys"
        data={ROWS}
        columns={[
          { key: "name", header: "Alloy", sortable: true },
          { key: "melt", header: "Melting point", sortable: true },
          { key: "finish", header: "Finish" },
          { key: "status", header: "Status", accessor: (r) => <Badge tone={r.status}>{r.status}</Badge> },
        ]}
      />
    </div>
  );
}
`,
  combobox: `import { useState } from "react";
import { Combobox } from "../src/components/Combobox";

export default function Mount() {
  const [val, setVal] = useState("bismuth");
  return (
    <div className="ga-demo-stack" style={{ maxWidth: 340 }}>
      <Combobox
        label="Filter alloy"
        value={val}
        onChange={setVal}
        clearable
        options={[
          { value: "gallium", label: "Gallium", hint: "Liquid chrome" },
          { value: "gilt", label: "Gilt", hint: "Warm gold" },
          { value: "copper", label: "Copper", hint: "Brushed amber" },
          { value: "bismuth", label: "Bismuth", hint: "Iridescent crystal" },
          { value: "obsidian", label: "Obsidian", hint: "Dark volcanic glass" },
        ]}
      />
    </div>
  );
}
`,
  "date-range-picker": `import { useState } from "react";
import { DateRangePicker, type DateRange } from "../src/components/DateRangePicker";

export const wide = true;

export default function Mount() {
  const [range, setRange] = useState<DateRange>({ start: "2026-12-21", end: "2026-12-28" });
  return (
    <div className="ga-demo-stack" style={{ maxWidth: 360 }}>
      <DateRangePicker
        mode="range"
        label="Release window"
        presets
        value={range}
        onChange={setRange}
      />
    </div>
  );
}
`,
  "command-palette": `import { useState } from "react";
import { CommandPalette } from "../src/components/CommandPalette";
import { Button } from "../src/components/Button";

export default function Mount() {
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState("Ready");
  return (
    <div className="ga-demo-stack" style={{ alignItems: "center" }}>
      <Button onClick={() => setOpen(true)}>Open Command Palette (⌘K)</Button>
      <p className="ga-demo-note">Last command: {last}</p>
      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        items={[
          { id: "gallium", label: "Switch alloy to Gallium", group: "Alloys", shortcut: "⌘1", onSelect: () => setLast("Gallium") },
          { id: "gilt", label: "Switch alloy to Gilt", group: "Alloys", shortcut: "⌘2", onSelect: () => setLast("Gilt") },
          { id: "diag", label: "Inspect WebGL2 diagnostics", group: "Renderer", shortcut: "⌘D", onSelect: () => setLast("Diagnostics") },
        ]}
      />
    </div>
  );
}
`,
  "app-shell": `import { useState } from "react";
import { AppShell } from "../src/components/AppShell";
import { NavList } from "../src/components/NavList";
import { Stat } from "../src/components/Stat";
import { Button } from "../src/components/Button";

export const wide = true;

export default function Mount() {
  const [tab, setTab] = useState("overview");
  return (
    <div style={{ width: "100%", height: 340, borderRadius: 14, overflow: "hidden", border: "1px solid var(--ga-hairline)" }}>
      <AppShell
        collapsible
        sidebarWidth={180}
        sidebarHeader={<strong style={{ fontSize: 14 }}>Gallium</strong>}
        header={<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}><span>Foundry Console</span><Button size="sm">Deploy</Button></div>}
        sidebar={
          <NavList
            aria-label="Shell nav"
            value={tab}
            items={[
              { value: "overview", label: "Overview", onClick: () => setTab("overview") },
              { value: "alloys", label: "Alloys", count: 7, onClick: () => setTab("alloys") },
              { value: "logs", label: "Logs", onClick: () => setTab("logs") },
            ]}
          />
        }
      >
        <div style={{ padding: 16 }}>
          <Stat label="Active surfaces" value="42" delta="+100%" deltaTone="patina" deltaDirection="up" hint="Single WebGL2 context" />
        </div>
      </AppShell>
    </div>
  );
}
`,
  stat: `import { Stat } from "../src/components/Stat";

export default function Mount() {
  return (
    <div className="ga-demo-row" style={{ alignItems: "stretch" }}>
      <Stat label="Frame time" value="1.8 ms" delta="-14%" deltaTone="patina" deltaDirection="down" hint="vs. 16.7 ms budget" />
      <Stat label="GPU contexts" value="1" delta="Shared" deltaTone="neutral" deltaDirection="flat" hint="42 components" />
    </div>
  );
}
`,
  "empty-state": `import { EmptyState } from "../src/components/EmptyState";
import { Glyph } from "../src/components/Glyph";
import { Button } from "../src/components/Button";

export default function Mount() {
  return (
    <EmptyState
      icon={<Glyph shape="sparkle" size={56} alloy="gilt" />}
      title="No alloys saved yet"
      description="Create your first custom metallic finish to share across this workspace."
      action={<Button size="sm">New alloy</Button>}
      secondaryAction={<Button size="sm" variant="quiet">Import tokens</Button>}
    />
  );
}
`,
};

function generateGallium() {
  const dir = join(root, "gallium-src");
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(join(dir, "mounts"), { recursive: true });

  const gaItems = items.filter((it) => it.sourceId === "gallium");
  if (!gaItems.length) throw new Error("No gallium items in src/data/items.json");

  for (const item of gaItems) {
    for (const f of item.files || []) {
      writeOut(dir, f.path, f.content);
    }
  }

  for (const item of gaItems) {
    const slug = item.id.slice("gallium-".length);
    const code = GA_MOUNTS[slug];
    if (!code) throw new Error(`Missing Gallium mount for ${slug}`);
    writeOut(dir, `mounts/${slug}.tsx`, code);
  }

  writeOut(dir, "stage.css", GA_STAGE_CSS);
  writeOut(dir, "stage.tsx", GA_STAGE_TSX);
  writeFileSync(join(root, "gallium-stage.html"), stageHtml("gallium", "Gallium Stage"));
  return gaItems.length;
}

/* ============================================================================
 * 2. CLACKABLES STAGE (143 items — lazy dynamic chunk per toy!)
 * ============================================================================ */
const CK_STAGE_CSS = `html, body, #root {
  margin: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #f6f3ec;
  color: #131316;
  font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}

.ck-stage {
  position: relative;
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.85), rgba(240, 234, 222, 0.92) 72%),
    #f3efe6;
}

.ck-box {
  position: relative;
  width: min(86vw, 380px);
  height: min(82vh, 360px);
  display: flex;
  align-items: center;
  justify-content: center;
}

.ck-stage--fit .ck-box {
  width: 100vw;
  height: 100vh;
  padding: 6px;
  box-sizing: border-box;
}

.ck-hint {
  position: fixed;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 12px;
  color: rgba(19, 19, 22, 0.54);
  pointer-events: none;
  white-space: nowrap;
}

.stage-error {
  margin: 0;
  padding: 24px;
  font: 14px/1.6 ui-sans-serif, sans-serif;
  color: #1f2937;
}
`;

const CK_STAGE_TSX = `import { Component, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./stage.css";

const loaders = import.meta.glob("./mounts/*.tsx");

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-clackables="error">Preview error: {this.state.error.message}</p>;
    }
    return this.props.children;
  }
}

async function boot() {
  const rootEl = document.getElementById("root");
  if (!rootEl) return;
  const sp = new URLSearchParams(location.search);
  const name = sp.get("name") || "";
  const fit = sp.get("fit") === "1";
  enableStageEn(rootEl);
  const load = loaders[\`./mounts/\${name}.tsx\`];
  if (!name || !load) {
    createRoot(rootEl).render(<p className="stage-error" data-clackables="error">Preview not found: {name || "unnamed"}</p>);
    return;
  }
  try {
    const mod = (await load()) as { default: () => ReactNode };
    const Mount = mod.default;
    createRoot(rootEl).render(
      <Boundary>
        <div className={fit ? "ck-stage ck-stage--fit" : "ck-stage"} data-roam="" data-clackables="ok">
          <div className="ck-box">
            <Mount />
          </div>
          {!fit && <span className="ck-hint">Click or drag to play</span>}
        </div>
      </Boundary>,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    createRoot(rootEl).render(<p className="stage-error" data-clackables="error">Preview error: {message}</p>);
  }
}

void boot();
`;

function generateClackables() {
  const dir = join(root, "clackables-src");
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(join(dir, "mounts"), { recursive: true });

  const ckItems = items.filter((it) => it.sourceId === "clackables");
  if (!ckItems.length) throw new Error("No clackables items in src/data/items.json");

  for (const item of ckItems) {
    for (const f of item.files || []) {
      writeOut(dir, f.path, f.content);
    }
  }

  for (const item of ckItems) {
    const slug = item.id.slice("clackables-".length);
    const compFile = (item.files || []).find((f) => f.path === `components/clackables/${slug}.tsx`);
    if (!compFile) throw new Error(`Missing component file for clackables/${slug}`);
    const m = compFile.content.match(/export\s+function\s+(\w+)/);
    if (!m) throw new Error(`Could not find exported function in clackables/${slug}.tsx`);
    const exportName = m[1];
    const mountCode = `import { ${exportName} } from "../components/clackables/${slug}";

export default function Mount() {
  return <${exportName} style={{ width: "100%", height: "100%", aspectRatio: "auto" }} />;
}
`;
    writeOut(dir, `mounts/${slug}.tsx`, mountCode);
  }

  writeOut(dir, "stage.css", CK_STAGE_CSS);
  writeOut(dir, "stage.tsx", CK_STAGE_TSX);
  writeFileSync(join(root, "clackables-stage.html"), stageHtml("clackables", "Clackables Stage"));
  return ckItems.length;
}

/* ============================================================================
 * 3. WIZARDCN STAGE (82 items)
 * ============================================================================ */
const WZ_STAGE_CSS = `html, body, #root {
  margin: 0;
  width: 100%;
  min-height: 100%;
  color: #fce5cc;
  background: radial-gradient(at 48% 0%, #22333e, transparent 71%), #121d26;
  font: 400 0.92rem / 1.5 system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  color-scheme: dark;
  -webkit-font-smoothing: antialiased;
}

.wz-stage {
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: clamp(14px, 3vw, 28px);
}

.wz-stage-inner {
  width: 100%;
  max-width: 620px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
}

.wz-stage-inner--wide {
  max-width: 960px;
}

.wz-specimen {
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.wz-specimen img {
  max-width: 100%;
  height: auto;
  border-radius: 4px;
  display: block;
}

.wz-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.wz-status {
  margin: 0;
  font-size: 0.84rem;
  color: var(--sw-muted, #b6c3ca);
  min-height: 1.2em;
}

.wz-owner {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.wz-lantern {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 4px;
  overflow: hidden;
}

.wz-lantern img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.wz-shelf {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 24px;
}

.wz-letter-msg {
  text-align: center;
  padding: 8px;
}

.wz-letter-msg h3 {
  margin: 0 0 6px;
  font-family: var(--wz-font-engraved, Georgia, serif);
  font-size: 1.15rem;
}

.wz-letter-msg p {
  margin: 0;
  font-size: 0.9rem;
}

.stage-error {
  margin: 0;
  padding: 24px;
  font: 14px/1.6 ui-sans-serif, sans-serif;
  color: #fce5cc;
}
`;

const WZ_STAGE_TSX = `import { Component, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./registry/default/tokens/tokens.css";
import "./registry/default/spellwork-core/generated/spellwork.css";
import "./registry/default/spellwork-foundations/spellwork-foundations.css";
import "./stage.css";

const loaders = import.meta.glob("./mounts/*.tsx");

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-wizardcn="error">Preview error: {this.state.error.message}</p>;
    }
    return this.props.children;
  }
}

function setupFit(fit: boolean) {
  if (!fit) return;
  const style = document.createElement("style");
  style.textContent = "html,body,#root{overflow:hidden!important;height:100%!important;scrollbar-width:none!important}.wz-stage{min-height:100vh!important;padding:10px!important}";
  document.head.appendChild(style);
  const rescale = () => {
    const body = document.body;
    const inner = document.querySelector<HTMLElement>(".wz-stage-inner");
    if (!body || !inner) return;
    body.style.zoom = "1";
    const vw = window.innerWidth || 1;
    const vh = window.innerHeight || 1;
    const rect = inner.getBoundingClientRect();
    const sw = Math.max(rect.width + 16, 1);
    const sh = Math.max(rect.height + 16, 1);
    const scale = Math.max(0.36, Math.min(1, vw / sw, vh / sh));
    if (scale < 0.99) body.style.zoom = scale.toFixed(3);
  };
  window.addEventListener("resize", rescale);
  setTimeout(() => { rescale(); requestAnimationFrame(rescale); setTimeout(rescale, 300); }, 80);
}

async function boot() {
  const rootEl = document.getElementById("root");
  if (!rootEl) return;
  const sp = new URLSearchParams(location.search);
  const name = sp.get("name") || "";
  const fit = sp.get("fit") === "1";
  setupFit(fit);
  enableStageEn(rootEl);
  const load = loaders[\`./mounts/\${name}.tsx\`];
  if (!name || !load) {
    createRoot(rootEl).render(<p className="stage-error" data-wizardcn="error">Preview not found: {name || "unnamed"}</p>);
    return;
  }
  try {
    const mod = (await load()) as { default: (props: { fit?: boolean }) => ReactNode; wide?: boolean };
    const Mount = mod.default;
    createRoot(rootEl).render(
      <Boundary>
        <div className="wz-stage sw-foundation spellwork-ui" data-wizardcn="ok">
          <div className={mod.wide ? "wz-stage-inner wz-stage-inner--wide" : "wz-stage-inner"}>
            <Mount fit={fit} />
          </div>
        </div>
      </Boundary>,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    createRoot(rootEl).render(<p className="stage-error" data-wizardcn="error">Preview error: {message}</p>);
  }
}

void boot();
`;

const WZ_ASSETS = `export const WZ_ART = {
  observatory: "./wizardcn/art/observatory.webp",
  atlas: "./wizardcn/art/atlas.webp",
  lantern: "./wizardcn/art/lantern.webp",
  lanternLit: "./wizardcn/art/lantern-lit.webp",
  lanternUnlit: "./wizardcn/art/lantern-unlit.webp",
} as const;

export const WZ_AVATARS = {
  alma: { name: "Alma Vesper", src: "./wizardcn/portraits/hedge-witch.webp", role: "Hedge witch" },
  elias: { name: "Elias Thorn", src: "./wizardcn/portraits/wandkeeper.webp", role: "Wandkeeper" },
  mara: { name: "Mara Reed", src: "./wizardcn/portraits/night-reader.webp", role: "Night reader" },
} as const;
`;

const WZ_MOUNTS = {
  "owl-post": `import { useState } from "react";
import { OwlPost } from "../registry/default/owl-post/owl-post";
import { SpellworkButton } from "../registry/default/spellwork-button/spellwork-button";

export default function Mount() {
  const [dispatch, setDispatch] = useState(1);
  return (
    <div className="wz-specimen" style={{ alignItems: "center" }}>
      <OwlPost key={dispatch} sound={false} postmark={\`North tower · No. \${dispatch}\`} style={{ width: "100%", maxWidth: 420 }}>
        <div className="wz-letter-msg">
          <h3>Your report has arrived</h3>
          <p>The latest observations are ready to read.</p>
        </div>
      </OwlPost>
      <SpellworkButton quiet onClick={() => setDispatch((n) => n + 1)}>Send another owl</SpellworkButton>
    </div>
  );
}
`,
  "sealed-letter": `import { useState } from "react";
import { SealedLetter } from "../registry/default/sealed-letter/sealed-letter";
import { SpellworkButton } from "../registry/default/spellwork-button/spellwork-button";

export default function Mount() {
  const [open, setOpen] = useState(false);
  return (
    <div className="wz-specimen" style={{ alignItems: "center" }}>
      <SealedLetter open={open} onOpenChange={setOpen} sound={false} style={{ width: "100%", maxWidth: 420 }}>
        <div className="wz-letter-msg">
          <h3>The Scriptorium</h3>
          <p>You have been invited to the editorial workspace.</p>
        </div>
      </SealedLetter>
      <SpellworkButton quiet disabled={!open} onClick={() => setOpen(false)}>Seal it again</SpellworkButton>
    </div>
  );
}
`,
  "ink-map": `import { InkMap } from "../registry/default/ink-map/ink-map";

export const wide = true;

export default function Mount() {
  return (
    <div style={{ width: "100%", maxWidth: 720 }}>
      <InkMap
        label="The archive"
        destinations={[
          { id: "letter", title: "Sealed Letter", href: "#letter", x: 180, y: 150 },
          { id: "owl", title: "Owl Post", href: "#owl", x: 430, y: 210 },
          { id: "potion", title: "Potion Meter", href: "#potion", x: 610, y: 310 },
        ]}
      />
    </div>
  );
}
`,
  "potion-meter": `import { useState } from "react";
import { PotionMeter } from "../registry/default/potion-meter/potion-meter";
import { SpellworkSlider } from "../registry/default/spellwork-slider/spellwork-slider";

export default function Mount() {
  const [used, setUsed] = useState(64);
  return (
    <div className="wz-specimen" style={{ alignItems: "center" }}>
      <div className="wz-shelf">
        <PotionMeter label="Storage used" value={used} tone="moonwater" />
        <PotionMeter label="Credits left" value={100 - used} tone="ember" />
      </div>
      <div style={{ width: "100%", maxWidth: 320 }}>
        <SpellworkSlider label="Pour" value={used} onChange={(e) => setUsed(Number(e.currentTarget.value))} format={(n) => \`\${n}%\`} />
      </div>
    </div>
  );
}
`,
  "spellwork-button": `import { useState } from "react";
import { SpellworkButton } from "../registry/default/spellwork-button/spellwork-button";

export default function Mount() {
  const [open, setOpen] = useState(false);
  return (
    <div className="wz-specimen" style={{ alignItems: "center" }}>
      <div className="wz-row">
        <SpellworkButton aria-pressed={open} onClick={() => setOpen((v) => !v)}>Reveal the plate</SpellworkButton>
        <SpellworkButton quiet onClick={() => setOpen(false)}>Quiet action</SpellworkButton>
      </div>
      <p role="status" className="wz-status">{open ? "Plate revealed · Parchment, brass and candlelight." : "Click to ignite the brass rim."}</p>
    </div>
  );
}
`,
  "spellwork-input": `import { SpellworkInput } from "../registry/default/spellwork-input/spellwork-input";

export default function Mount() {
  return (
    <div className="wz-specimen">
      <SpellworkInput label="Workspace name" name="name" placeholder="North cabinet" hint="Type to see the ink trace." />
    </div>
  );
}
`,
  "spellwork-textarea": `import { SpellworkTextarea } from "../registry/default/spellwork-textarea/spellwork-textarea";

export default function Mount() {
  return (
    <div className="wz-specimen">
      <SpellworkTextarea label="Field notes" name="notes" placeholder="Record an observation…" />
    </div>
  );
}
`,
  "spellwork-file-input": `import { SpellworkFileInput } from "../registry/default/spellwork-file-input/spellwork-file-input";

export default function Mount() {
  return (
    <div className="wz-specimen">
      <SpellworkFileInput label="Attachment" name="attachment" hint="Files stay on this device." />
    </div>
  );
}
`,
  "spellwork-checkbox": `import { SpellworkCheckbox } from "../registry/default/spellwork-checkbox/spellwork-checkbox";

export default function Mount() {
  return (
    <div className="wz-specimen" style={{ maxWidth: 280 }}>
      <SpellworkCheckbox name="review" defaultChecked>Require review</SpellworkCheckbox>
      <SpellworkCheckbox name="seal">Attach wax seal</SpellworkCheckbox>
    </div>
  );
}
`,
  "spellwork-radio-group": `import { SpellworkRadioGroup } from "../registry/default/spellwork-radio-group/spellwork-radio-group";

export default function Mount() {
  return (
    <div className="wz-specimen" style={{ maxWidth: 300 }}>
      <SpellworkRadioGroup
        label="Visibility"
        name="visibility"
        defaultValue="private"
        options={[
          { value: "private", label: "Private archive" },
          { value: "shared", label: "Shared reading room" },
        ]}
      />
    </div>
  );
}
`,
  "spellwork-switch": `import { SpellworkSwitch } from "../registry/default/spellwork-switch/spellwork-switch";

export default function Mount() {
  return (
    <div className="wz-specimen" style={{ maxWidth: 280 }}>
      <SpellworkSwitch name="digest" defaultChecked>Weekly digest</SpellworkSwitch>
      <SpellworkSwitch name="sound">Candlelight sound</SpellworkSwitch>
    </div>
  );
}
`,
  "spellwork-slider": `import { useState } from "react";
import { SpellworkSlider } from "../registry/default/spellwork-slider/spellwork-slider";
import { WZ_ART } from "../assets";

export default function Mount() {
  const [light, setLight] = useState(56);
  return (
    <div className="wz-specimen">
      <div className="wz-lantern">
        <img src={WZ_ART.lanternUnlit} alt="Lantern unlit" />
        <img src={WZ_ART.lanternLit} alt="" style={{ opacity: light / 100, transition: "opacity 120ms linear" }} />
      </div>
      <SpellworkSlider label="Light intensity" name="light" value={light} onChange={(e) => setLight(e.currentTarget.valueAsNumber)} format={(n) => \`\${n}%\`} />
    </div>
  );
}
`,
  "spellwork-select": `import { SpellworkSelect } from "../registry/default/spellwork-select/spellwork-select";

export default function Mount() {
  return (
    <div className="wz-specimen" style={{ maxWidth: 340 }}>
      <SpellworkSelect
        label="Access level"
        name="role"
        options={[
          { value: "viewer", label: "Viewer" },
          { value: "editor", label: "Editor" },
          { value: "admin", label: "Administrator" },
        ]}
      />
    </div>
  );
}
`,
  "spellwork-date-picker": `import { SpellworkDatePicker } from "../registry/default/spellwork-date-picker/spellwork-date-picker";

export default function Mount() {
  return (
    <div className="wz-specimen" style={{ maxWidth: 340 }}>
      <SpellworkDatePicker label="Review date" name="review" />
    </div>
  );
}
`,
  "spellwork-dialog": `import { SpellworkDialog } from "../registry/default/spellwork-dialog/spellwork-dialog";
import { SpellworkCheckbox } from "../registry/default/spellwork-checkbox/spellwork-checkbox";

export default function Mount() {
  return (
    <SpellworkDialog
      title="Settings summary"
      openLabel="Open dialog"
      description="Choose whether a reviewer is required before filing a new report."
      closeLabel="Done"
    >
      <SpellworkCheckbox defaultChecked>Require review</SpellworkCheckbox>
    </SpellworkDialog>
  );
}
`,
  "spellwork-drawer": `import { SpellworkDrawer } from "../registry/default/spellwork-drawer/spellwork-drawer";
import { SpellworkSwitch } from "../registry/default/spellwork-switch/spellwork-switch";

export default function Mount() {
  return (
    <SpellworkDrawer
      title="Digest delivery"
      openLabel="Open drawer"
      description="Manage delivery frequency from the side panel without leaving the archive."
      closeLabel="Done"
    >
      <SpellworkSwitch defaultChecked>Weekly digest</SpellworkSwitch>
    </SpellworkDrawer>
  );
}
`,
  "spellwork-disclosure": `import { SpellworkDisclosure } from "../registry/default/spellwork-disclosure/spellwork-disclosure";

export default function Mount() {
  return (
    <div className="wz-specimen">
      <SpellworkDisclosure label="About this cabinet">
        Only invited archivists and editors have access to this collection.
      </SpellworkDisclosure>
    </div>
  );
}
`,
  "spellwork-card": `import { SpellworkCard } from "../registry/default/spellwork-card/spellwork-card";
import { WZ_ART } from "../assets";

export default function Mount() {
  return (
    <div className="wz-specimen" style={{ maxWidth: 380 }}>
      <SpellworkCard
        title="Field report"
        description="Latest observations from the north cabinet."
        media={<img src={WZ_ART.observatory} alt="Stone observatory under a full moon" />}
      >
        <p style={{ margin: 0 }}>14 plates catalogued.</p>
      </SpellworkCard>
    </div>
  );
}
`,
  "spellwork-alert": `import { SpellworkAlert } from "../registry/default/spellwork-alert/spellwork-alert";

export default function Mount() {
  return (
    <div className="wz-specimen">
      <SpellworkAlert tone="info" title="Catalog updated">Three new reports are available.</SpellworkAlert>
      <SpellworkAlert tone="success" title="Report saved">The draft is ready for review.</SpellworkAlert>
      <SpellworkAlert tone="warning" title="Review due tomorrow">The west stair survey is still pending.</SpellworkAlert>
    </div>
  );
}
`,
  "spellwork-badge": `import { SpellworkBadge } from "../registry/default/spellwork-badge/spellwork-badge";

export default function Mount() {
  return (
    <div className="wz-row">
      <SpellworkBadge>Draft</SpellworkBadge>
      <SpellworkBadge tone="success">Ready</SpellworkBadge>
      <SpellworkBadge tone="warning">Review</SpellworkBadge>
      <SpellworkBadge tone="danger">Failed</SpellworkBadge>
    </div>
  );
}
`,
  "spellwork-avatar": `import { SpellworkAvatar } from "../registry/default/spellwork-avatar/spellwork-avatar";
import { WZ_AVATARS } from "../assets";

export default function Mount() {
  return (
    <div className="wz-row" style={{ gap: 18 }}>
      <SpellworkAvatar name={WZ_AVATARS.alma.name} src={WZ_AVATARS.alma.src} size={48} />
      <SpellworkAvatar name={WZ_AVATARS.elias.name} src={WZ_AVATARS.elias.src} size={48} />
      <SpellworkAvatar name={WZ_AVATARS.mara.name} src={WZ_AVATARS.mara.src} size={48} />
      <SpellworkAvatar name="Fallback initials" size={48} />
    </div>
  );
}
`,
  "spellwork-kbd": `import { SpellworkKbd } from "../registry/default/spellwork-kbd/spellwork-kbd";

export default function Mount() {
  return (
    <p style={{ margin: 0 }}>
      Open archive search with <SpellworkKbd>⌘</SpellworkKbd> + <SpellworkKbd>K</SpellworkKbd> or close with <SpellworkKbd>Esc</SpellworkKbd>.
    </p>
  );
}
`,
  "spellwork-separator": `import { SpellworkSeparator } from "../registry/default/spellwork-separator/spellwork-separator";

export default function Mount() {
  return (
    <div className="wz-specimen">
      <p style={{ margin: 0 }}>Field notes · North tower</p>
      <SpellworkSeparator />
      <p style={{ margin: 0 }}>Archived plates · Volume IV</p>
    </div>
  );
}
`,
  "spellwork-progress": `import { useState } from "react";
import { SpellworkProgress } from "../registry/default/spellwork-progress/spellwork-progress";
import { SpellworkButton } from "../registry/default/spellwork-button/spellwork-button";

export default function Mount() {
  const [uploaded, setUploaded] = useState(52);
  return (
    <div className="wz-specimen">
      <SpellworkProgress label="Archive upload" value={uploaded} />
      <div>
        <SpellworkButton quiet onClick={() => setUploaded((v) => (v >= 100 ? 28 : Math.min(100, v + 24)))}>
          {uploaded >= 100 ? "Reset sample" : "Add next batch"}
        </SpellworkButton>
      </div>
    </div>
  );
}
`,
  "spellwork-skeleton": `import { SpellworkSkeleton } from "../registry/default/spellwork-skeleton/spellwork-skeleton";

export default function Mount() {
  return (
    <div className="wz-specimen" style={{ maxWidth: 360 }}>
      <SpellworkSkeleton height="7rem" />
      <SpellworkSkeleton width="65%" />
      <SpellworkSkeleton width="84%" />
    </div>
  );
}
`,
  "spellwork-spinner": `import { SpellworkSpinner } from "../registry/default/spellwork-spinner/spellwork-spinner";

export default function Mount() {
  return <SpellworkSpinner label="Checking the archive" />;
}
`,
  "spellwork-empty": `import { SpellworkEmpty } from "../registry/default/spellwork-empty/spellwork-empty";

export default function Mount() {
  return <SpellworkEmpty title="No reports" description="Filed reports will appear here once catalogued." />;
}
`,
  "spellwork-aspect-ratio": `import { SpellworkAspectRatio } from "../registry/default/spellwork-aspect-ratio/spellwork-aspect-ratio";
import { WZ_ART } from "../assets";

export default function Mount() {
  return (
    <div className="wz-specimen" style={{ maxWidth: 420 }}>
      <SpellworkAspectRatio ratio={16 / 9}>
        <img src={WZ_ART.observatory} alt="Observatory plate" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </SpellworkAspectRatio>
    </div>
  );
}
`,
  "spellwork-breadcrumb": `import { SpellworkBreadcrumb } from "../registry/default/spellwork-breadcrumb/spellwork-breadcrumb";

export default function Mount() {
  return (
    <SpellworkBreadcrumb
      items={[
        { label: "Spellwork", href: "#docs" },
        { label: "Components", href: "#components" },
        { label: "Breadcrumb", href: "#breadcrumb" },
      ]}
    />
  );
}
`,
  "spellwork-pagination": `import { useState } from "react";
import { SpellworkPagination } from "../registry/default/spellwork-pagination/spellwork-pagination";

export default function Mount() {
  const [page, setPage] = useState(2);
  return (
    <div className="wz-specimen" style={{ alignItems: "center" }}>
      <SpellworkPagination page={page} pages={12} onPageChange={setPage} />
      <p role="status" className="wz-status">Page {page} of 12</p>
    </div>
  );
}
`,
  "spellwork-tabs": `import { SpellworkTabs } from "../registry/default/spellwork-tabs/spellwork-tabs";

const tabContent = [
  { value: "overview", label: "Overview", content: "14 plates have been catalogued." },
  { value: "members", label: "Members", content: "Only invited contributors can edit reports." },
  { value: "history", label: "History", content: "The first report was filed this morning." },
];

export default function Mount() {
  return (
    <div className="wz-specimen">
      <SpellworkTabs label="Engraved brass" variant="engraved" tabs={tabContent} />
      <SpellworkTabs label="Wet ink" variant="ink" tabs={tabContent} />
    </div>
  );
}
`,
  "spellwork-table": `import { SpellworkTable } from "../registry/default/spellwork-table/spellwork-table";
import { SpellworkAvatar } from "../registry/default/spellwork-avatar/spellwork-avatar";
import { WZ_AVATARS } from "../assets";

const rows = [
  { id: "1", name: "Night inventory", shelf: "North", pages: 14, owner: WZ_AVATARS.alma },
  { id: "2", name: "Ink recipes", shelf: "West", pages: 8, owner: WZ_AVATARS.elias },
  { id: "3", name: "Glass specimens", shelf: "South", pages: 27, owner: WZ_AVATARS.mara },
];

export default function Mount() {
  return (
    <div className="wz-specimen" style={{ maxWidth: 560 }}>
      <SpellworkTable caption="Filed reports">
        <thead>
          <tr><th scope="col">Title</th><th scope="col">Owner</th><th scope="col">Shelf</th><th scope="col">Pages</th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td>{r.name}</td>
              <td><span className="wz-owner"><SpellworkAvatar name={r.owner.name} src={r.owner.src} size={24} />{r.owner.name}</span></td>
              <td>{r.shelf}</td>
              <td>{r.pages}</td>
            </tr>
          ))}
        </tbody>
      </SpellworkTable>
    </div>
  );
}
`,
  "spellwork-data-table": `import { SpellworkDataTable } from "../registry/default/spellwork-data-table/spellwork-data-table";
import { SpellworkAvatar } from "../registry/default/spellwork-avatar/spellwork-avatar";
import { WZ_AVATARS } from "../assets";

export const wide = true;

const rows = [
  { id: "1", name: "Night inventory", shelf: "North", pages: 14, owner: WZ_AVATARS.alma },
  { id: "2", name: "Ink recipes", shelf: "West", pages: 8, owner: WZ_AVATARS.elias },
  { id: "3", name: "Glass specimens", shelf: "South", pages: 27, owner: WZ_AVATARS.mara },
  { id: "4", name: "Copper seals", shelf: "East", pages: 16, owner: WZ_AVATARS.elias },
];

export default function Mount() {
  return (
    <div style={{ width: "100%", maxWidth: 680 }}>
      <SpellworkDataTable
        caption="Filed reports"
        rows={rows}
        rowKey={(r) => r.id}
        pageSize={3}
        columns={[
          { id: "name", label: "Title", value: (r) => r.name },
          { id: "owner", label: "Owner", value: (r) => r.owner.name, render: (r) => <span className="wz-owner"><SpellworkAvatar name={r.owner.name} src={r.owner.src} size={24} />{r.owner.name}</span> },
          { id: "shelf", label: "Shelf", value: (r) => r.shelf },
          { id: "pages", label: "Pages", value: (r) => r.pages },
        ]}
      />
    </div>
  );
}
`,
  "spellwork-collapsible": `import { SpellworkCollapsible } from "../registry/default/spellwork-collapsible/spellwork-collapsible";

export default function Mount() {
  return (
    <div className="wz-specimen">
      <SpellworkCollapsible label="View archivist notes">
        Review the plate index before sealing the cabinet drawer.
      </SpellworkCollapsible>
    </div>
  );
}
`,
  "spellwork-accordion": `import { SpellworkAccordion } from "../registry/default/spellwork-accordion/spellwork-accordion";

export default function Mount() {
  return (
    <div className="wz-specimen">
      <SpellworkAccordion
        items={[
          { id: "access", label: "Who has access?", content: "Only invited archivists and contributors." },
          { id: "digest", label: "When are digests sent?", content: "Once a week on Sunday evening." },
          { id: "retention", label: "Can I archive reports?", content: "Filed reports remain in your private library." },
        ]}
      />
    </div>
  );
}
`,
  "spellwork-toggle": `import { SpellworkToggle } from "../registry/default/spellwork-toggle/spellwork-toggle";

export default function Mount() {
  return <SpellworkToggle defaultPressed>Pin report</SpellworkToggle>;
}
`,
  "spellwork-toggle-group": `import { SpellworkToggleGroup } from "../registry/default/spellwork-toggle-group/spellwork-toggle-group";

export default function Mount() {
  return (
    <SpellworkToggleGroup
      label="Density"
      defaultValue={["normal"]}
      items={[
        { value: "normal", label: "Normal" },
        { value: "compact", label: "Compact" },
        { value: "wide", label: "Wide" },
      ]}
    />
  );
}
`,
  "spellwork-dropdown-menu": `import { useState } from "react";
import { SpellworkDropdownMenu } from "../registry/default/spellwork-dropdown-menu/spellwork-dropdown-menu";

export default function Mount() {
  const [feedback, setFeedback] = useState("");
  return (
    <div className="wz-specimen" style={{ alignItems: "center" }}>
      <SpellworkDropdownMenu
        label="Display options"
        items={[
          { id: "normal", label: "Normal", onSelect: () => setFeedback("Normal layout") },
          { id: "compact", label: "Compact", onSelect: () => setFeedback("Compact layout") },
          { id: "custom", label: "Custom", disabled: true, onSelect: () => {} },
        ]}
      />
      <p role="status" className="wz-status">{feedback || "Choose a layout option"}</p>
    </div>
  );
}
`,
  "spellwork-popover": `import { SpellworkPopover } from "../registry/default/spellwork-popover/spellwork-popover";
import { SpellworkSwitch } from "../registry/default/spellwork-switch/spellwork-switch";

export default function Mount() {
  return (
    <SpellworkPopover label="View options" title="Cabinet preferences">
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <p style={{ margin: 0 }}>Choose which fields appear in the report list.</p>
        <SpellworkSwitch defaultChecked>Show assignees</SpellworkSwitch>
        <SpellworkSwitch>Show filed reports</SpellworkSwitch>
      </div>
    </SpellworkPopover>
  );
}
`,
  "spellwork-tooltip": `import { SpellworkTooltip } from "../registry/default/spellwork-tooltip/spellwork-tooltip";
import { SpellworkButton } from "../registry/default/spellwork-button/spellwork-button";

export default function Mount() {
  return (
    <SpellworkTooltip content="Invitation only">
      <SpellworkButton quiet>Workspace access</SpellworkButton>
    </SpellworkTooltip>
  );
}
`,
  "spellwork-alert-dialog": `import { useState } from "react";
import { SpellworkAlertDialog } from "../registry/default/spellwork-alert-dialog/spellwork-alert-dialog";
import { SpellworkButton } from "../registry/default/spellwork-button/spellwork-button";

export default function Mount() {
  const [discarded, setDiscarded] = useState(false);
  return (
    <div className="wz-specimen" style={{ alignItems: "center" }}>
      {discarded ? (
        <SpellworkButton quiet onClick={() => setDiscarded(false)}>Restore sample draft</SpellworkButton>
      ) : (
        <SpellworkAlertDialog
          title="Discard sample draft?"
          description="This removes the draft from this preview only."
          openLabel="Discard sample draft"
          cancelLabel="Keep draft"
          actionLabel="Discard draft"
          onConfirm={() => setDiscarded(true)}
        />
      )}
    </div>
  );
}
`,
  "spellwork-toast": `import { useState } from "react";
import { SpellworkToast, SpellworkToastProvider } from "../registry/default/spellwork-toast/spellwork-toast";
import { SpellworkButton } from "../registry/default/spellwork-button/spellwork-button";

export default function Mount() {
  const [open, setOpen] = useState(true);
  return (
    <SpellworkToastProvider>
      <SpellworkButton quiet onClick={() => setOpen(true)}>Show notification</SpellworkButton>
      <SpellworkToast title="Report saved" description="West stair survey was added to the archive." open={open} onOpenChange={setOpen} />
    </SpellworkToastProvider>
  );
}
`,
  "spellwork-attachment": `import { SpellworkAttachment } from "../registry/default/spellwork-attachment/spellwork-attachment";
import { WZ_ART } from "../assets";

export default function Mount() {
  return (
    <div className="wz-specimen">
      <SpellworkAttachment name="Observatory elevation" detail="WebP plate" href={WZ_ART.observatory} image={WZ_ART.observatory} />
      <SpellworkAttachment name="Survey notes" detail="Draft · not shared" />
    </div>
  );
}
`,
  "spellwork-bubble": `import { SpellworkBubble } from "../registry/default/spellwork-bubble/spellwork-bubble";

export default function Mount() {
  return (
    <div className="wz-specimen">
      <SpellworkBubble>Is the north observatory open tonight?</SpellworkBubble>
      <SpellworkBubble align="end" tone="muted">Only until midnight.</SpellworkBubble>
    </div>
  );
}
`,
  "spellwork-button-group": `import { useState } from "react";
import { SpellworkButtonGroup } from "../registry/default/spellwork-button-group/spellwork-button-group";
import { SpellworkButton } from "../registry/default/spellwork-button/spellwork-button";

export default function Mount() {
  const [msg, setMsg] = useState("");
  return (
    <div className="wz-specimen" style={{ alignItems: "center" }}>
      <SpellworkButtonGroup label="Draft actions">
        <SpellworkButton quiet onClick={() => setMsg("Draft saved.")}>Save draft</SpellworkButton>
        <SpellworkButton quiet onClick={() => setMsg("Preview opened.")}>Preview report</SpellworkButton>
      </SpellworkButtonGroup>
      <p role="status" className="wz-status">{msg}</p>
    </div>
  );
}
`,
  "spellwork-calendar": `import { useState } from "react";
import { SpellworkCalendar } from "../registry/default/spellwork-calendar/spellwork-calendar";

export default function Mount() {
  const [date, setDate] = useState<Date | undefined>(() => new Date(2026, 11, 28));
  return <SpellworkCalendar aria-label="Review schedule" mode="single" fixedWeeks selected={date} onSelect={setDate} />;
}
`,
  "spellwork-carousel": `import { SpellworkCarousel } from "../registry/default/spellwork-carousel/spellwork-carousel";
import { WZ_ART } from "../assets";

export default function Mount() {
  return (
    <div className="wz-specimen">
      <SpellworkCarousel
        label="Expedition plates"
        slides={[
          { id: "cover", content: <figure style={{ margin: 0 }}><img src={WZ_ART.observatory} alt="Observatory" /><figcaption>Plate I · Observatory</figcaption></figure> },
          { id: "atlas", content: <figure style={{ margin: 0 }}><img src={WZ_ART.atlas} alt="Atlas" /><figcaption>Plate II · Passage chart</figcaption></figure> },
          { id: "lantern", content: <figure style={{ margin: 0 }}><img src={WZ_ART.lantern} alt="Lantern" /><figcaption>Plate III · Survey lantern</figcaption></figure> },
        ]}
      />
    </div>
  );
}
`,
  "spellwork-chart": `import { SpellworkChart } from "../registry/default/spellwork-chart/spellwork-chart";

export default function Mount() {
  return (
    <div className="wz-specimen">
      <SpellworkChart
        title="Reports filed this week"
        series={[
          { label: "North", value: 14 },
          { label: "West", value: 8 },
          { label: "South", value: 27 },
          { label: "East", value: 16 },
        ]}
      />
    </div>
  );
}
`,
  "spellwork-code-block": `import { SpellworkCodeBlock } from "../registry/default/spellwork-code-block/spellwork-code-block";

export default function Mount() {
  return (
    <div className="wz-specimen">
      <SpellworkCodeBlock label="Registry command" code="npx shadcn@latest add @wizardcn/spellwork-button" />
    </div>
  );
}
`,
  "spellwork-combobox": `import { useState } from "react";
import { SpellworkCombobox } from "../registry/default/spellwork-combobox/spellwork-combobox";

export default function Mount() {
  const [shelf, setShelf] = useState<string | undefined>("north");
  return (
    <div className="wz-specimen" style={{ maxWidth: 340 }}>
      <SpellworkCombobox
        label="Choose a cabinet"
        value={shelf}
        onValueChange={setShelf}
        options={[
          { label: "North cabinet", value: "north" },
          { label: "West workshop", value: "west" },
          { label: "South archive", value: "south" },
        ]}
      />
    </div>
  );
}
`,
  "spellwork-command": `import { useState } from "react";
import { SpellworkCommand } from "../registry/default/spellwork-command/spellwork-command";

export default function Mount() {
  const [msg, setMsg] = useState("");
  return (
    <div className="wz-specimen">
      <SpellworkCommand
        label="Search report actions"
        actions={[
          { id: "open", label: "Open inventory", onSelect: () => setMsg("Inventory opened.") },
          { id: "export", label: "Export report", onSelect: () => setMsg("Report exported.") },
          { id: "audit", label: "Review activity", onSelect: () => setMsg("Activity opened.") },
        ]}
      />
      <p role="status" className="wz-status">{msg}</p>
    </div>
  );
}
`,
  "spellwork-context-menu": `import { useState } from "react";
import { SpellworkContextMenu } from "../registry/default/spellwork-context-menu/spellwork-context-menu";

export default function Mount() {
  const [msg, setMsg] = useState("");
  return (
    <div className="wz-specimen">
      <SpellworkContextMenu
        label="Night inventory actions"
        items={[
          { id: "copy", label: "Copy reference", onSelect: () => setMsg("Reference copied.") },
          { id: "archive", label: "Archive report", onSelect: () => setMsg("Report archived.") },
        ]}
      >
        Night inventory · Right-click or press Shift + F10
      </SpellworkContextMenu>
      <p role="status" className="wz-status">{msg}</p>
    </div>
  );
}
`,
  "spellwork-direction": `import { SpellworkDirection } from "../registry/default/spellwork-direction/spellwork-direction";
import { SpellworkItem } from "../registry/default/spellwork-item/spellwork-item";
import { SpellworkAvatar } from "../registry/default/spellwork-avatar/spellwork-avatar";
import { WZ_AVATARS } from "../assets";

export default function Mount() {
  return (
    <div className="wz-specimen">
      <SpellworkDirection dir="rtl">
        <SpellworkItem
          title="North Archive"
          description="Right-to-left reading flow specimen"
          media={<SpellworkAvatar name={WZ_AVATARS.alma.name} src={WZ_AVATARS.alma.src} />}
        />
      </SpellworkDirection>
    </div>
  );
}
`,
  "spellwork-field": `import { SpellworkField } from "../registry/default/spellwork-field/spellwork-field";

export default function Mount() {
  return (
    <div className="wz-specimen">
      <SpellworkField label="Report title" description="Shown on the archive search page.">
        {(binding) => <input {...binding} name="title" placeholder="Night inventory" />}
      </SpellworkField>
      <SpellworkField label="Reference" error="Use a unique reference.">
        {(binding) => <input {...binding} name="ref" defaultValue="ARC-001" />}
      </SpellworkField>
    </div>
  );
}
`,
  "spellwork-hover-card": `import { SpellworkHoverCard } from "../registry/default/spellwork-hover-card/spellwork-hover-card";
import { WZ_ART } from "../assets";

export default function Mount() {
  return (
    <SpellworkHoverCard label="Preview the observatory plate" href="#observatory">
      <img src={WZ_ART.observatory} alt="" style={{ width: "100%", borderRadius: 4, marginBottom: 8 }} />
      <strong>Observatory elevation</strong>
      <p style={{ margin: "4px 0 0" }}>The north tower and its brass dome by moonlight.</p>
    </SpellworkHoverCard>
  );
}
`,
  "spellwork-input-group": `import { SpellworkInputGroup } from "../registry/default/spellwork-input-group/spellwork-input-group";

export default function Mount() {
  return (
    <div className="wz-specimen">
      <SpellworkInputGroup name="handle" label="Cabinet handle" prefix="@" placeholder="night-archive" />
      <SpellworkInputGroup name="quota" label="Storage quota" type="number" suffix="GB" defaultValue={12} />
    </div>
  );
}
`,
  "spellwork-input-otp": `import { useState } from "react";
import { SpellworkInputOtp } from "../registry/default/spellwork-input-otp/spellwork-input-otp";

export default function Mount() {
  const [msg, setMsg] = useState("");
  return (
    <div className="wz-specimen" style={{ alignItems: "center" }}>
      <SpellworkInputOtp label="Verification code" name="code" length={6} onComplete={() => setMsg("Six digits entered.")} onChange={() => setMsg("")} />
      <p role="status" className="wz-status">{msg}</p>
    </div>
  );
}
`,
  "spellwork-item": `import { SpellworkItem } from "../registry/default/spellwork-item/spellwork-item";
import { SpellworkAvatar } from "../registry/default/spellwork-avatar/spellwork-avatar";
import { WZ_AVATARS } from "../assets";

export default function Mount() {
  return (
    <div className="wz-specimen">
      <SpellworkItem
        title={WZ_AVATARS.alma.name}
        description="North archive · Editor"
        media={<SpellworkAvatar name={WZ_AVATARS.alma.name} src={WZ_AVATARS.alma.src} />}
        action={<a href="#reports">Reports</a>}
      />
    </div>
  );
}
`,
  "spellwork-label": `import { SpellworkLabel } from "../registry/default/spellwork-label/spellwork-label";

export default function Mount() {
  return (
    <div className="wz-specimen" style={{ maxWidth: 340 }}>
      <div className="field">
        <SpellworkLabel htmlFor="demo-title">Report title</SpellworkLabel>
        <div className="sw-field-control">
          <input id="demo-title" placeholder="Night inventory" />
        </div>
      </div>
    </div>
  );
}
`,
  "spellwork-marker": `import { SpellworkMarker } from "../registry/default/spellwork-marker/spellwork-marker";

export default function Mount() {
  return (
    <p style={{ margin: 0, maxWidth: 420, textAlign: "center", fontSize: "1.05rem" }}>
      The <SpellworkMarker>observatory survey</SpellworkMarker> is ready. The <SpellworkMarker tone="lilac">west stair</SpellworkMarker> still needs review.
    </p>
  );
}
`,
  "spellwork-menubar": `import { useState } from "react";
import { SpellworkMenubar } from "../registry/default/spellwork-menubar/spellwork-menubar";

export default function Mount() {
  const [msg, setMsg] = useState("");
  return (
    <div className="wz-specimen" style={{ alignItems: "center" }}>
      <SpellworkMenubar
        label="Archive actions"
        menus={[
          { id: "file", label: "File", items: [{ id: "save", label: "Save report", onSelect: () => setMsg("Saved.") }, { id: "export", label: "Export report", onSelect: () => setMsg("Exported.") }] },
          { id: "view", label: "View", items: [{ id: "activity", label: "Show activity", onSelect: () => setMsg("Activity.") }, { id: "history", label: "Show history", onSelect: () => setMsg("History.") }] },
        ]}
      />
      <p role="status" className="wz-status">{msg}</p>
    </div>
  );
}
`,
  "spellwork-message": `import { SpellworkMessage } from "../registry/default/spellwork-message/spellwork-message";
import { WZ_AVATARS } from "../assets";

export default function Mount() {
  return (
    <div className="wz-specimen">
      <SpellworkMessage author={WZ_AVATARS.alma.name} timestamp="09:40" avatar={WZ_AVATARS.alma.src} align="start">
        The west stairs are clear.
      </SpellworkMessage>
      <SpellworkMessage author={WZ_AVATARS.elias.name} timestamp="09:44" avatar={WZ_AVATARS.elias.src} align="end">
        I left the brass lens in the observatory.
      </SpellworkMessage>
    </div>
  );
}
`,
  "spellwork-message-scroller": `import { useState } from "react";
import { SpellworkMessageScroller } from "../registry/default/spellwork-message-scroller/spellwork-message-scroller";
import { SpellworkMessage } from "../registry/default/spellwork-message/spellwork-message";
import { SpellworkButton } from "../registry/default/spellwork-button/spellwork-button";
import { WZ_AVATARS } from "../assets";

const MSGS = [
  [WZ_AVATARS.alma, "09:40", "The west stairs are clear."],
  [WZ_AVATARS.elias, "09:44", "I left the lens in the observatory."],
  [WZ_AVATARS.alma, "09:49", "Found it. The glass needs a new mount."],
  [WZ_AVATARS.elias, "10:02", "I will add that to the report."],
] as const;

export default function Mount() {
  const [count, setCount] = useState(3);
  return (
    <div className="wz-specimen">
      <SpellworkMessageScroller height="10rem">
        {MSGS.slice(0, count).map(([person, time, body]) => (
          <SpellworkMessage key={time} author={person.name} timestamp={time} avatar={person.src}>{body}</SpellworkMessage>
        ))}
      </SpellworkMessageScroller>
      <div>
        <SpellworkButton quiet disabled={count >= MSGS.length} onClick={() => setCount((c) => c + 1)}>Reveal next message</SpellworkButton>
      </div>
    </div>
  );
}
`,
  "spellwork-native-select": `import { SpellworkNativeSelect } from "../registry/default/spellwork-native-select/spellwork-native-select";

export default function Mount() {
  return (
    <div className="wz-specimen" style={{ maxWidth: 320 }}>
      <SpellworkNativeSelect label="Cabinet" name="cabinet" defaultValue="west">
        <option value="north">North cabinet</option>
        <option value="west">West workshop</option>
        <option value="south">South archive</option>
      </SpellworkNativeSelect>
    </div>
  );
}
`,
  "spellwork-navigation-menu": `import { SpellworkNavigationMenu } from "../registry/default/spellwork-navigation-menu/spellwork-navigation-menu";

export default function Mount() {
  return (
    <SpellworkNavigationMenu
      label="Archive navigation"
      items={[
        { href: "#catalog", label: "Catalog" },
        {
          id: "reports",
          label: "Reporting",
          links: [
            { href: "#data-table", label: "Data table", description: "Sort and filter reports." },
            { href: "#coverage", label: "Coverage", description: "Browse the full catalog." },
          ],
        },
      ]}
    />
  );
}
`,
  "spellwork-questionnaire": `import { useState } from "react";
import { SpellworkQuestionnaire } from "../registry/default/spellwork-questionnaire/spellwork-questionnaire";

export default function Mount() {
  const [done, setDone] = useState(false);
  return (
    <div className="wz-specimen">
      <SpellworkQuestionnaire
        questions={[
          { id: "shelf", label: "Which cabinet did you survey?", type: "single", options: [{ label: "North cabinet", value: "north" }, { label: "West workshop", value: "west" }] },
          { id: "notes", label: "Notes for the next reviewer?", type: "text", optional: true },
        ]}
        onComplete={() => setDone(true)}
      />
      {done && <p role="status" className="wz-status">Sample answers submitted.</p>}
    </div>
  );
}
`,
  "spellwork-resizable": `import { SpellworkResizable } from "../registry/default/spellwork-resizable/spellwork-resizable";

export default function Mount() {
  return (
    <div className="wz-specimen">
      <SpellworkResizable first={<strong>Report index</strong>} second={<p style={{ margin: 0 }}>Night inventory · 14 pages</p>} />
    </div>
  );
}
`,
  "spellwork-scroll-area": `import { SpellworkScrollArea } from "../registry/default/spellwork-scroll-area/spellwork-scroll-area";

const passages = ["Lower archive", "Copper stair", "Observatory", "North cabinet", "West workshop", "Glasshouse", "Owl loft", "South gallery"];

export default function Mount() {
  return (
    <div className="wz-specimen" style={{ maxWidth: 360 }}>
      <SpellworkScrollArea label="Passage index" height="9rem">
        {passages.map((p) => <div key={p} style={{ padding: "4px 0" }}>{p}</div>)}
      </SpellworkScrollArea>
    </div>
  );
}
`,
  "spellwork-sheet": `import { SpellworkSheet } from "../registry/default/spellwork-sheet/spellwork-sheet";

export default function Mount() {
  return (
    <SpellworkSheet side="bottom" title="Report filters" openLabel="Show filters" closeLabel="Done">
      <p style={{ margin: 0 }}>Review the available archive filters.</p>
    </SpellworkSheet>
  );
}
`,
  "spellwork-sidebar": `import { SpellworkSidebar } from "../registry/default/spellwork-sidebar/spellwork-sidebar";

export default function Mount() {
  return (
    <div style={{ width: "100%", maxWidth: 280 }}>
      <SpellworkSidebar
        label="Archive workspace"
        groups={[
          { label: "Records", links: [{ label: "Reports", href: "#reports" }, { label: "Component coverage", href: "#coverage" }] },
          { label: "Workspace", links: [{ label: "Sidebar specimen", href: "#sidebar", current: true }] },
        ]}
      />
    </div>
  );
}
`,
  "spellwork-trace": `import { SpellworkTrace } from "../registry/default/spellwork-trace/spellwork-trace";

export default function Mount() {
  return (
    <div className="wz-specimen">
      <SpellworkTrace
        steps={[
          { id: "read", title: "Read report", status: "done", detail: "14 pages reviewed." },
          { id: "stamp", title: "Validate archive seal", status: "running" },
          { id: "index", title: "Update the catalog", status: "waiting" },
        ]}
      />
    </div>
  );
}
`,
  "spellwork-typography": `import { SpellworkTypography } from "../registry/default/spellwork-typography/spellwork-typography";

export default function Mount() {
  return (
    <div className="wz-specimen">
      <SpellworkTypography as="h3" variant="display">Field notes</SpellworkTypography>
      <SpellworkTypography variant="lead">The observatory, after midnight.</SpellworkTypography>
      <SpellworkTypography as="blockquote" variant="quote">Keep a record of what the light reveals.</SpellworkTypography>
      <SpellworkTypography as="small" variant="caption">Volume II · Plate 03</SpellworkTypography>
    </div>
  );
}
`,
  "spellwork-report-ledger": `import { SpellworkReportLedger } from "../registry/default/spellwork-report-ledger/spellwork-report-ledger";
import { WZ_AVATARS } from "../assets";

export const wide = true;

export default function Mount() {
  return (
    <div style={{ width: "100%" }}>
      <SpellworkReportLedger
        reports={[
          { id: "r-01", title: "Night inventory", assignee: WZ_AVATARS.alma.name, avatar: WZ_AVATARS.alma.src, state: "Filed", pages: 14 },
          { id: "r-02", title: "West stair survey", assignee: WZ_AVATARS.elias.name, avatar: WZ_AVATARS.elias.src, state: "In review", pages: 8 },
          { id: "r-03", title: "Glass atlas", assignee: WZ_AVATARS.mara.name, avatar: WZ_AVATARS.mara.src, state: "Draft", pages: 27 },
        ]}
      />
    </div>
  );
}
`,
  "spellwork-digest-settings": `import { SpellworkDigestSettings } from "../registry/default/spellwork-digest-settings/spellwork-digest-settings";

export const wide = true;

export default function Mount() {
  return (
    <div style={{ width: "100%", maxWidth: 560 }}>
      <SpellworkDigestSettings
        initial={{ delivery: true, email: "archivist@wizardcn.dev", frequency: "weekly" }}
        onSave={() => {}}
      />
    </div>
  );
}
`,
  "spellwork-auth-block": `import { SpellworkAuthBlock } from "../registry/default/spellwork-auth-block/spellwork-auth-block";

export const wide = true;

export default function Mount() {
  return (
    <div style={{ width: "100%", maxWidth: 460 }}>
      <SpellworkAuthBlock
        mode="login"
        variant={1}
        alternativeHref="#signup"
        resetHref="#reset"
        onEmail={() => {}}
        onProvider={() => {}}
      />
    </div>
  );
}
`,
  "spellwork-sidebar-block": `import { SpellworkSidebarBlock } from "../registry/default/spellwork-sidebar-block/spellwork-sidebar-block";

export const wide = true;

export default function Mount() {
  return (
    <div style={{ width: "100%" }}>
      <SpellworkSidebarBlock
        title="Scriptorium"
        collapsible
        versions={["v2.4", "v2.3"]}
        sections={[
          { title: "Archive", links: [{ label: "Overview", href: "#overview", current: true }, { label: "Plates", href: "#plates" }] },
          { title: "Study", links: [{ label: "Charts", href: "#charts" }, { label: "Familiars", href: "#familiars" }] },
        ]}
      >
        <div style={{ padding: 12 }}>
          <h3 style={{ margin: "0 0 6px" }}>North reading room</h3>
          <p style={{ margin: 0, opacity: 0.8 }}>14 field reports indexed across 3 cabinets.</p>
        </div>
      </SpellworkSidebarBlock>
    </div>
  );
}
`,
  "spellwork-dashboard-block": `import { SpellworkDashboardBlock } from "../registry/default/spellwork-dashboard-block/spellwork-dashboard-block";
import { WZ_AVATARS } from "../assets";

export const wide = true;

export default function Mount() {
  return (
    <div style={{ width: "100%" }}>
      <SpellworkDashboardBlock
        periods={[
          {
            id: "week",
            label: "This week",
            reports: [
              { id: "r-01", title: "Night inventory", assignee: WZ_AVATARS.alma.name, avatar: WZ_AVATARS.alma.src, state: "Filed", pages: 14 },
              { id: "r-02", title: "West stair survey", assignee: WZ_AVATARS.elias.name, avatar: WZ_AVATARS.elias.src, state: "In review", pages: 8 },
            ],
            activity: [
              { label: "Mon", value: 12 },
              { label: "Tue", value: 19 },
              { label: "Wed", value: 14 },
              { label: "Thu", value: 24 },
              { label: "Fri", value: 21 },
            ],
          },
          {
            id: "month",
            label: "This month",
            reports: [
              { id: "r-03", title: "Glass atlas", assignee: WZ_AVATARS.mara.name, avatar: WZ_AVATARS.mara.src, state: "Filed", pages: 27 },
            ],
            activity: [
              { label: "W1", value: 42 },
              { label: "W2", value: 58 },
              { label: "W3", value: 49 },
              { label: "W4", value: 67 },
            ],
          },
        ]}
      />
    </div>
  );
}
`,
  "spellwork-chart-suite": `import { useState } from "react";
import { SpellworkChartSuite, type SpellworkChartFamily } from "../registry/default/spellwork-chart-suite/spellwork-chart-suite";
import { SpellworkButton } from "../registry/default/spellwork-button/spellwork-button";

export const wide = true;

const DATA = [
  { label: "Mon", reports: 14, plates: 9 },
  { label: "Tue", reports: 22, plates: 15 },
  { label: "Wed", reports: 18, plates: 13 },
  { label: "Thu", reports: 29, plates: 21 },
  { label: "Fri", reports: 25, plates: 18 },
];

export default function Mount() {
  const [family, setFamily] = useState<SpellworkChartFamily>("area");
  return (
    <div style={{ width: "100%", maxWidth: 620, display: "flex", flexDirection: "column", gap: 12 }}>
      <div className="wz-row">
        {(["area", "bar", "line", "radar"] as const).map((f) => (
          <SpellworkButton key={f} quiet={family !== f} onClick={() => setFamily(f)}>{f}</SpellworkButton>
        ))}
      </div>
      <SpellworkChartSuite
        title="Archive throughput"
        family={family}
        variant="gradient"
        data={DATA}
        height={240}
        series={[
          { key: "reports", label: "Reports" },
          { key: "plates", label: "Plates" },
        ]}
      />
    </div>
  );
}
`,
  "spellwork-beam": `import { SpellworkBeam } from "../registry/default/spellwork-beam/spellwork-beam";

export default function Mount() {
  return (
    <SpellworkBeam trigger="always" colorVariant="gold" size="md" style={{ borderRadius: 10 }}>
      <div style={{ padding: "22px 28px", background: "#17232c", borderRadius: 10, maxWidth: 360 }}>
        <strong style={{ display: "block", marginBottom: 6 }}>Gilded Border Beam</strong>
        <span style={{ opacity: 0.8 }}>Candlelight gold halo orbiting a Spellwork card.</span>
      </div>
    </SpellworkBeam>
  );
}
`,
  "spellwork-voice": `import { useState } from "react";
import { SpellworkVoice } from "../registry/default/spellwork-voice/spellwork-voice";
import { SpellworkButton } from "../registry/default/spellwork-button/spellwork-button";

export default function Mount() {
  const [processing, setProcessing] = useState(true);
  return (
    <div className="wz-specimen" style={{ alignItems: "center" }}>
      <SpellworkVoice active processing={processing} colorVariant="gold" style={{ width: "100%", maxWidth: 380, borderRadius: 12 }}>
        <div style={{ padding: "28px 24px", textAlign: "center", background: "#141f28", borderRadius: 12 }}>
          <strong style={{ display: "block", marginBottom: 4 }}>Voice Relay</strong>
          <span style={{ opacity: 0.78 }}>{processing ? "Listening for incantation…" : "Idle glow"}</span>
        </div>
      </SpellworkVoice>
      <SpellworkButton quiet onClick={() => setProcessing((p) => !p)}>
        {processing ? "Pause processing" : "Resume processing"}
      </SpellworkButton>
    </div>
  );
}
`,
  "spellwork-veil": `import { useRef, useState } from "react";
import { SpellworkVeil, SpellworkVeilProvider, type SpellworkVeilHandle } from "../registry/default/spellwork-veil/spellwork-veil";
import { SpellworkButton } from "../registry/default/spellwork-button/spellwork-button";

const CHAPTERS = [
  { title: "Plate I · Observatory", body: "Brass dome instrumentation and moonlit elevation sketches." },
  { title: "Plate II · Scriptorium", body: "Wax seals, iron-gall ink recipes and archival bindings." },
];

export default function Mount() {
  const veil = useRef<SpellworkVeilHandle>(null);
  const [idx, setIdx] = useState(0);
  const toggle = () => {
    const next = (idx + 1) % CHAPTERS.length;
    setIdx(next);
    void veil.current?.play();
  };
  return (
    <SpellworkVeilProvider>
      <div className="wz-specimen" style={{ alignItems: "center" }}>
        <SpellworkVeil ref={veil} style={{ width: "100%", maxWidth: 400, borderRadius: 10 }}>
          <div style={{ padding: "24px 26px", background: "#1a2831", border: "1px solid rgba(240,191,136,0.28)", borderRadius: 10 }}>
            <strong style={{ display: "block", marginBottom: 6 }}>{CHAPTERS[idx].title}</strong>
            <p style={{ margin: 0, opacity: 0.84 }}>{CHAPTERS[idx].body}</p>
          </div>
        </SpellworkVeil>
        <SpellworkButton quiet onClick={toggle}>Sweep veil transition</SpellworkButton>
      </div>
    </SpellworkVeilProvider>
  );
}
`,
  "spellwork-familiar": `import { useState } from "react";
import { SpellworkFamiliar, familiarKinds, type FamiliarKind, type FamiliarState } from "../registry/default/spellwork-familiar/spellwork-familiar";
import { SpellworkButton } from "../registry/default/spellwork-button/spellwork-button";

export default function Mount() {
  const [kind, setKind] = useState<FamiliarKind>("owl");
  const [state, setState] = useState<FamiliarState>("thinking");
  return (
    <div className="wz-specimen" style={{ alignItems: "center" }}>
      <SpellworkFamiliar kind={kind} state={state} size={116} material="fluffy" />
      <div className="wz-row">
        {familiarKinds.map((k) => (
          <SpellworkButton key={k} quiet={kind !== k} onClick={() => setKind(k)}>{k}</SpellworkButton>
        ))}
      </div>
      <div className="wz-row">
        {(["idle", "thinking", "working", "done"] as const).map((st) => (
          <SpellworkButton key={st} quiet={state !== st} onClick={() => setState(st)}>{st}</SpellworkButton>
        ))}
      </div>
    </div>
  );
}
`,
};

function generateWizardcn() {
  const dir = join(root, "wizardcn-src");
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(join(dir, "mounts"), { recursive: true });

  const wzItems = items.filter((it) => it.sourceId === "wizardcn");
  if (!wzItems.length) throw new Error("No wizardcn items in src/data/items.json");

  for (const item of wzItems) {
    for (const f of item.files || []) {
      let content = f.content;
      // Rewrite single upstream @/ alias in owl-post.tsx to relative path for isolated stage
      if (f.path.endsWith("owl-post/owl-post.tsx")) {
        content = content.replaceAll("@/components/sealed-letter/sealed-letter", "../sealed-letter/sealed-letter");
      }
      writeOut(dir, f.path, content);
    }
  }

  writeOut(dir, "assets.ts", WZ_ASSETS);

  for (const item of wzItems) {
    const slug = item.id.slice("wizardcn-".length);
    const code = WZ_MOUNTS[slug];
    if (!code) throw new Error(`Missing Wizardcn mount for ${slug}`);
    writeOut(dir, `mounts/${slug}.tsx`, code);
  }

  writeOut(dir, "stage.css", WZ_STAGE_CSS);
  writeOut(dir, "stage.tsx", WZ_STAGE_TSX);
  writeFileSync(join(root, "wizardcn-stage.html"), stageHtml("wizardcn", "Wizardcn Stage"));
  return wzItems.length;
}

const gCount = generateGallium();
const cCount = generateClackables();
const wCount = generateWizardcn();
console.log(`Generated Dec-28 stages: gallium=${gCount}, clackables=${cCount}, wizardcn=${wCount} (total ${gCount + cCount + wCount})`);
