/**
 * Generate isolated preview stages for the 3 Dec-31 MIT sources:
 *   - jellyui (36 zero-dependency soft-body physics Web Components)
 *   - plopui  (33 hand-drawn boiling-ink sticker components & blocks + Sketchpop fonts)
 *   - monohud (38 sci-fi HUD, WebGL2 starfield, 3D wireframe & Base UI cockpit components)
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
 * 1. JELLY UI STAGE (36 items)
 * ============================================================================ */
const JELLY_STAGE_CSS = `html, body, #root {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #f6f7fb;
  color: #181a20;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}

.jelly-stage-shell {
  position: relative;
  width: 100vw;
  height: 100vh;
  display: grid;
  place-items: center;
  overflow: hidden;
  background:
    radial-gradient(circle at 20% 18%, rgba(56, 189, 248, 0.14), transparent 46%),
    radial-gradient(circle at 82% 82%, rgba(244, 114, 182, 0.14), transparent 48%),
    radial-gradient(rgba(15, 23, 42, 0.06) 1px, transparent 1px) 0 0 / 18px 18px,
    linear-gradient(180deg, #fafbff 0%, #f1f4fa 100%);
}

.jelly-fit-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 28px 34px;
  transform-origin: center center;
  will-change: transform;
}

html[data-fit="1"] .jelly-fit-box {
  padding: 16px 20px;
}

.jelly-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 14px;
}

.jelly-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
}

.jelly-status {
  min-height: 1.3em;
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
  text-align: center;
}

html[data-fit="1"] .jelly-status {
  display: none;
}

.pg-tab {
  padding: 12px 4px 4px;
  max-width: 340px;
}
.pg-tab h3 {
  margin: 0 0 6px;
  font-size: 15px;
  font-weight: 650;
}
.pg-tab p {
  margin: 0;
  font-size: 13px;
  line-height: 1.5;
  opacity: 0.78;
}

.pg-pane {
  display: grid;
  place-items: center;
  height: 100%;
  min-height: 120px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(15, 23, 42, 0.08);
  font-size: 14px;
  font-weight: 600;
  color: #334155;
  user-select: none;
}

.stage-error {
  margin: 0;
  padding: 24px;
  font: 14px/1.6 ui-sans-serif, sans-serif;
  color: #181a20;
}
`;

const JELLY_RUNNER_TSX = `import { useEffect, useRef, useState } from "react";
import { jellyIcon, jellyToast } from "./lib/jelly";

export function JellyDemo({
  slug,
  markup,
  minWidth,
}: {
  slug: string;
  markup: string;
  minWidth?: number;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("");
  const fit = document.documentElement.dataset.fit === "1";

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const resolved = markup
      .replaceAll("__ICON_STAR__", jellyIcon("star", { size: 20 }))
      .replaceAll("__ICON_HEART__", jellyIcon("heart", { size: 20 }))
      .replaceAll("__ICON_SETTINGS__", jellyIcon("settings", { size: 20 }))
      .replaceAll("__ICON_LINK__", jellyIcon("link", { size: 18 }));

    host.innerHTML = resolved;
    const timers: number[] = [];

    host.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        setStatus(\`Navigated: \${a.textContent?.trim() || ""}\`);
      });
    });

    if (slug === "theme") {
      const themeEl = host.querySelector("jelly-theme") as any;
      host.querySelectorAll("[data-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const mode = btn.getAttribute("data-mode") || "light";
          if (themeEl) themeEl.setAttribute("mode", mode);
          setStatus(\`Theme mode: \${mode}\`);
        });
      });
      host.querySelectorAll("[data-accent]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const accent = btn.getAttribute("data-accent") || "#7C3AED";
          if (themeEl) themeEl.setAttribute("accent", accent);
          setStatus(\`Accent: \${accent}\`);
        });
      });
    } else if (slug === "dialog" || slug === "drawer") {
      const overlay = host.querySelector(slug === "dialog" ? "jelly-dialog" : "jelly-drawer") as any;
      host.querySelectorAll("[data-open]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (overlay) overlay.open = true;
          setStatus(\`Opened \${slug}\`);
        });
      });
      overlay?.addEventListener("close", () => setStatus(\`Closed \${slug}\`));
    } else if (slug === "toast") {
      const fire = (tone: "info" | "success" | "warning" | "danger") => {
        const msg =
          tone === "success"
            ? "Changes saved!"
            : tone === "warning"
              ? "Low storage remaining"
              : tone === "danger"
                ? "Connection interrupted"
                : "Soft-body physics active";
        jellyToast(msg, { tone });
        setStatus(\`Toast (\${tone})\`);
      };
      host.querySelectorAll("[data-toast]").forEach((btn) => {
        btn.addEventListener("click", () => {
          fire((btn.getAttribute("data-toast") as any) || "success");
        });
      });
      if (!fit) {
        timers.push(window.setTimeout(() => fire("success"), 380));
      }
    } else {
      host.addEventListener("change", (e: any) => {
        const t = e.target as any;
        const val = t?.value ?? t?.checked ?? t?.selected ?? t?.page ?? "";
        if (val !== "") setStatus(\`Value: \${String(val)}\`);
      });
      host.addEventListener("input", (e: any) => {
        const t = e.target as any;
        if (t?.value !== undefined) setStatus(\`Input: \${String(t.value)}\`);
      });
      host.addEventListener("click", (e: any) => {
        const target = e.target as HTMLElement | null;
        if (target?.tagName?.startsWith("JELLY-")) {
          const text = target.textContent?.trim();
          if (text) setStatus(\`Clicked: \${text.slice(0, 32)}\`);
        }
      });
    }

    return () => {
      for (const id of timers) window.clearTimeout(id);
    };
  }, [slug, markup, fit]);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const updateScale = () => {
      box.style.transform = "none";
      const rect = box.getBoundingClientRect();
      const vw = window.innerWidth - (fit ? 16 : 28);
      const vh = window.innerHeight - (fit ? 16 : 28);
      if (rect.width > 0 && rect.height > 0) {
        const scale = Math.min(1, vw / rect.width, vh / rect.height);
        box.style.transform = scale < 0.99 ? \`scale(\${scale.toFixed(3)})\` : "none";
      }
    };
    const ro = new ResizeObserver(updateScale);
    ro.observe(box);
    window.addEventListener("resize", updateScale);
    const raf = requestAnimationFrame(updateScale);
    const t = window.setTimeout(updateScale, 160);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateScale);
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, [slug, fit]);

  return (
    <div ref={boxRef} className="jelly-fit-box" data-jellyui="ok">
      <div
        ref={hostRef}
        className="jelly-row"
        style={minWidth ? { minWidth } : undefined}
      />
      {!fit && <div className="jelly-status" aria-live="polite">{status}</div>}
    </div>
  );
}
`;

const JELLY_STAGE_TSX = `import { Component, Suspense, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./stage.css";

const loaders = import.meta.glob("./mounts/*.tsx");

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-jellyui="error">Preview error: {this.state.error.message}</p>;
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
    createRoot(rootEl).render(<p className="stage-error" data-jellyui="error">Preview not found: {name || "unnamed"}</p>);
    return;
  }
  try {
    const mod = (await load()) as { default: () => ReactNode };
    const Mount = mod.default;
    createRoot(rootEl).render(
      <Boundary>
        <div className="jelly-stage-shell">
          <Suspense fallback={null}>
            <Mount />
          </Suspense>
        </div>
      </Boundary>,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    createRoot(rootEl).render(<p className="stage-error" data-jellyui="error">Preview error: {message}</p>);
  }
}

void boot();
`;

const JELLY_MARKUPS = {
  "theme": `<div class="jelly-col">
  <jelly-theme mode="light" accent="#7C3AED">
    <jelly-card style="padding: 24px; min-width: 310px;">
      <div style="display: grid; gap: 18px;">
        <div style="display: grid; gap: 3px;">
          <strong style="font-size: 16px;">Workspace controls</strong>
          <span style="font-size: 12px; opacity: 0.68;">Scoped soft-body theme</span>
        </div>
        <jelly-slider label="Volume" value="62" style="width: 100%;"></jelly-slider>
        <jelly-progress label="Completion" value="62" style="width: 100%;"></jelly-progress>
        <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 14px 18px;">
          <jelly-checkbox checked>Sync</jelly-checkbox>
          <jelly-switch checked>Alerts</jelly-switch>
        </div>
      </div>
    </jelly-card>
  </jelly-theme>
  <div class="jelly-row">
    <jelly-button size="small" variant="white" data-mode="light">Light</jelly-button>
    <jelly-button size="small" variant="graphite" data-mode="dark">Dark</jelly-button>
    <jelly-button size="small" variant="azure" data-accent="#2563EB">Azure</jelly-button>
    <jelly-button size="small" variant="rose" data-accent="#E11D48">Rose</jelly-button>
  </div>
</div>`,
  "button": `<div class="jelly-row">
  <jelly-button variant="azure">Publish</jelly-button>
  <jelly-button variant="mint">Approve</jelly-button>
  <jelly-button variant="rose">Delete</jelly-button>
  <jelly-button variant="amber" shape="square">Save</jelly-button>
</div>`,
  "icon-button": `<div class="jelly-row">
  <jelly-icon-button variant="amber" shape="square" label="Star">__ICON_STAR__</jelly-icon-button>
  <jelly-icon-button variant="rose" shape="circle" label="Favorite">__ICON_HEART__</jelly-icon-button>
  <jelly-icon-button variant="azure" shape="square" label="Settings">__ICON_SETTINGS__</jelly-icon-button>
  <jelly-icon-button variant="mint" shape="circle" label="Copy link">__ICON_LINK__</jelly-icon-button>
</div>`,
  "input": `<div class="jelly-col" style="width: 280px;">
  <jelly-input label="Your name" placeholder="Ada Lovelace" style="width: 100%;"></jelly-input>
  <jelly-input label="Email" type="email" value="ada@jelly-ui.com" style="width: 100%;"></jelly-input>
</div>`,
  "textarea": `<div style="width: 300px;">
  <jelly-textarea label="Release notes" rows="3" placeholder="Write a squishy note…" style="width: 100%;"></jelly-textarea>
</div>`,
  "checkbox": `<div class="jelly-col" style="align-items: flex-start;">
  <jelly-checkbox checked variant="azure">Subscribe to updates</jelly-checkbox>
  <jelly-checkbox indeterminate variant="mint">Partial subsystems</jelly-checkbox>
  <jelly-checkbox variant="rose">Enable beta physics</jelly-checkbox>
</div>`,
  "radio": `<div class="jelly-row">
  <jelly-radio name="r-demo" value="wireless" checked variant="azure">Wireless</jelly-radio>
  <jelly-radio name="r-demo" value="wired" variant="mint">Wired</jelly-radio>
  <jelly-radio name="r-demo" value="optical" variant="rose">Optical</jelly-radio>
</div>`,
  "radio-group": `<jelly-radio-group label="Plan" direction="horizontal">
  <jelly-radio name="pg-plan" value="free" checked>Free</jelly-radio>
  <jelly-radio name="pg-plan" value="pro">Pro</jelly-radio>
  <jelly-radio name="pg-plan" value="team">Team</jelly-radio>
</jelly-radio-group>`,
  "switch": `<div class="jelly-col" style="align-items: flex-start;">
  <jelly-switch checked variant="mint">Notifications</jelly-switch>
  <jelly-switch variant="azure">Auto-sync workspace</jelly-switch>
  <jelly-switch checked variant="rose">Tactile bounce</jelly-switch>
</div>`,
  "slider": `<div class="jelly-col" style="width: 280px;">
  <jelly-slider label="Spring tension" value="58" variant="azure" style="width: 100%;"></jelly-slider>
  <jelly-slider label="Damping" value="76" variant="mint" style="width: 100%;"></jelly-slider>
</div>`,
  "range": `<div style="width: 300px;">
  <jelly-range label="Price interval" low="25" high="75" min="0" max="100" variant="azure" style="width: 100%;"></jelly-range>
</div>`,
  "select": `<div style="min-width: 220px;">
  <jelly-select label="Fruit" value="kiwi" variant="azure">
    <jelly-option value="kiwi">Kiwi</jelly-option>
    <jelly-option value="fig">Fig</jelly-option>
    <jelly-option value="plum">Plum</jelly-option>
    <jelly-option value="mango">Mango</jelly-option>
  </jelly-select>
</div>`,
  "segmented": `<jelly-segmented label="Period" value="week">
  <jelly-segment value="day">Day</jelly-segment>
  <jelly-segment value="week">Week</jelly-segment>
  <jelly-segment value="month">Month</jelly-segment>
</jelly-segmented>`,
  "otp": `<jelly-otp label="Verification code" length="6" variant="azure"></jelly-otp>`,
  "label": `<div class="jelly-col" style="align-items: flex-start; gap: 10px;">
  <jelly-label required>Email address</jelly-label>
  <jelly-input placeholder="you@example.com" style="width: 260px;"></jelly-input>
</div>`,
  "alert": `<div class="jelly-col" style="width: 320px;">
  <jelly-alert tone="success" dismissible style="width: 100%;">Your changes are live.</jelly-alert>
  <jelly-alert tone="info" style="width: 100%;">Soft-body physics runs at 60 fps.</jelly-alert>
</div>`,
  "badge": `<div class="jelly-row">
  <jelly-badge variant="rose" live>7</jelly-badge>
  <jelly-badge variant="azure">New</jelly-badge>
  <jelly-badge variant="mint" outline>MIT</jelly-badge>
  <jelly-badge variant="amber" shape="square">v1.1</jelly-badge>
</div>`,
  "progress": `<div class="jelly-col" style="width: 280px;">
  <jelly-progress label="Completion" value="66" variant="azure" style="width: 100%;"></jelly-progress>
  <jelly-progress label="Syncing" indeterminate variant="mint" style="width: 100%;"></jelly-progress>
</div>`,
  "spinner": `<div class="jelly-row" style="gap: 28px;">
  <jelly-spinner type="blob" variant="azure" size="large"></jelly-spinner>
  <jelly-spinner type="dots" variant="rose" size="large"></jelly-spinner>
  <jelly-spinner type="blob" variant="mint" size="medium"></jelly-spinner>
</div>`,
  "skeleton": `<div class="jelly-row" style="align-items: center; gap: 16px; width: 290px;">
  <jelly-skeleton shape="circle" style="width: 48px; height: 48px;"></jelly-skeleton>
  <div style="display: grid; gap: 10px; flex: 1;">
    <jelly-skeleton shape="line" style="width: 85%;"></jelly-skeleton>
    <jelly-skeleton shape="line" style="width: 60%;"></jelly-skeleton>
    <jelly-skeleton shape="rect" style="width: 100%; height: 46px;"></jelly-skeleton>
  </div>
</div>`,
  "toast": `<div class="jelly-col">
  <jelly-toaster position="bottom"></jelly-toaster>
  <div class="jelly-row">
    <jelly-button data-toast="success" variant="mint">Success</jelly-button>
    <jelly-button data-toast="info" variant="azure">Info</jelly-button>
    <jelly-button data-toast="warning" variant="amber">Warning</jelly-button>
    <jelly-button data-toast="danger" variant="rose">Danger</jelly-button>
  </div>
</div>`,
  "card": `<jelly-card squish style="padding: 24px 28px; max-width: 300px;">
  <h3 style="margin: 0 0 6px; font-size: 16px;">Soft surface</h3>
  <p style="margin: 0; font-size: 13px; line-height: 1.5; opacity: 0.78;">Press or click anywhere — the jelly membrane squishes while typography stays razor-sharp.</p>
</jelly-card>`,
  "chip": `<div class="jelly-row">
  <jelly-chip selectable selected variant="azure">Design</jelly-chip>
  <jelly-chip selectable selected variant="mint">Physics</jelly-chip>
  <jelly-chip selectable variant="rose" removable>Web Components</jelly-chip>
</div>`,
  "kbd": `<div class="jelly-row" style="gap: 10px;">
  <jelly-kbd key="Meta" size="large">⌘</jelly-kbd>
  <jelly-kbd key="k" size="large">K</jelly-kbd>
  <jelly-kbd key="j" size="large">J</jelly-kbd>
</div>`,
  "divider": `<div style="width: 280px; display: grid; gap: 18px;">
  <jelly-divider>or</jelly-divider>
  <jelly-divider>Continue with passkey</jelly-divider>
</div>`,
  "collapsible": `<div style="width: 300px;">
  <jelly-collapsible open style="width: 100%;">
    <span slot="header">What moves?</span>
    The soft-body membrane squishes beneath the text, never blurring the copy.
  </jelly-collapsible>
</div>`,
  "accordion": `<div style="width: 320px;">
  <jelly-accordion single style="width: 100%;">
    <jelly-collapsible open><span slot="header">Motion</span>Soft, tactile, and physically damped.</jelly-collapsible>
    <jelly-collapsible><span slot="header">Forms</span>Native form association with zero dependencies.</jelly-collapsible>
  </jelly-accordion>
</div>`,
  "tabs": `<div style="width: 350px;">
  <jelly-tabs value="overview">
    <jelly-tab-panel label="Overview" value="overview" active>
      <div class="pg-tab"><h3>Overview</h3><p>A calm summary of where the project stands and what shipped this week.</p></div>
    </jelly-tab-panel>
    <jelly-tab-panel label="Activity" value="activity">
      <div class="pg-tab"><h3>Activity</h3><p>Ada deployed v1.1 · Grace opened 3 pull requests · 12 issues closed.</p></div>
    </jelly-tab-panel>
    <jelly-tab-panel label="Settings" value="settings">
      <div class="pg-tab"><h3>Settings</h3><p>Theme, notifications and workspace preferences live here.</p></div>
    </jelly-tab-panel>
  </jelly-tabs>
</div>`,
  "breadcrumbs": `<jelly-breadcrumbs>
  <a href="#home">Home</a>
  <a href="#library">Library</a>
  <span>Switch</span>
</jelly-breadcrumbs>`,
  "pagination": `<jelly-pagination total="12" page="3"></jelly-pagination>`,
  "resizable": `<div style="width: 380px; height: 150px;">
  <jelly-resizable style="width: 100%; height: 100%;">
    <div class="pg-pane">One</div>
    <div class="pg-pane">Two</div>
    <div class="pg-pane">Three</div>
  </jelly-resizable>
</div>`,
  "tooltip": `<div class="jelly-row" style="gap: 20px;">
  <jelly-tooltip text="Copy link" placement="top">
    <jelly-icon-button variant="azure" label="Copy">__ICON_LINK__</jelly-icon-button>
  </jelly-tooltip>
  <jelly-tooltip text="Add to favorites" placement="bottom">
    <jelly-icon-button variant="rose" shape="circle" label="Favorite">__ICON_HEART__</jelly-icon-button>
  </jelly-tooltip>
</div>`,
  "popover": `<jelly-popover placement="bottom" label="Workspace options">
  <jelly-button slot="trigger" variant="azure">Options</jelly-button>
  <div slot="content" style="padding: 4px 2px; max-width: 210px; font-size: 13px; line-height: 1.5;">
    <strong>Soft-body Popover</strong><br />Anything can live inside an anchored jelly surface.
  </div>
</jelly-popover>`,
  "menu": `<jelly-menu placement="bottom">
  <jelly-button slot="trigger" variant="mint">Actions</jelly-button>
  <jelly-menu-item value="edit">Edit</jelly-menu-item>
  <jelly-menu-item value="duplicate">Duplicate</jelly-menu-item>
  <jelly-menu-item value="delete" danger>Delete</jelly-menu-item>
</jelly-menu>`,
  "dialog": `<div class="jelly-col">
  <jelly-button data-open variant="mint">Open dialog</jelly-button>
  <jelly-dialog label="Confirm action">
    <h2 style="margin: 0 0 8px; font-size: 18px;">Confirm publish</h2>
    <p style="margin: 0; font-size: 14px; opacity: 0.8;">Press Escape, click ✕, or click the backdrop to close.</p>
  </jelly-dialog>
</div>`,
  "drawer": `<div class="jelly-col">
  <jelly-button data-open variant="azure">Open drawer</jelly-button>
  <jelly-drawer side="end" label="Navigation drawer">
    <h3 style="margin: 0 0 8px; font-size: 17px;">Navigation</h3>
    <p style="margin: 0; font-size: 14px; opacity: 0.8;">Slides in smoothly with a soft-body membrane edge.</p>
  </jelly-drawer>
</div>`,
};

function generateJellyUI() {
  const dir = join(root, "jellyui-src");
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(root, "jellyui-stage.html"), stageHtml("jellyui", "Jelly UI 预览舞台"));
  writeOut(dir, "stage.css", JELLY_STAGE_CSS);
  writeOut(dir, "runner.tsx", JELLY_RUNNER_TSX);
  writeOut(dir, "stage.tsx", JELLY_STAGE_TSX);

  const jItems = items.filter((i) => i.sourceId === "jellyui");
  for (const item of jItems) {
    for (const f of item.files || []) {
      if (f.path.startsWith("src/")) {
        writeOut(dir, `lib/${f.path.slice("src/".length)}`, f.content);
      }
    }
  }

  let count = 0;
  for (const item of jItems) {
    const slug = item.id.slice("jellyui-".length);
    const markup = JELLY_MARKUPS[slug];
    if (!markup) throw new Error(`Missing Jelly UI markup for ${slug}`);
    writeOut(
      dir,
      `mounts/${slug}.tsx`,
      `import { JellyDemo } from "../runner";\n\nconst MARKUP = ${JSON.stringify(markup)};\n\nexport default function Mount() {\n  return <JellyDemo slug=${JSON.stringify(slug)} markup={MARKUP} />;\n}\n`,
    );
    count++;
  }
  console.log(`generate-dec31-stages [jellyui]: ${count} mounts`);
}

/* ============================================================================
 * 2. PLOPUI STAGE (33 items)
 * ============================================================================ */
const PLOP_FONT_HEAD = `
    <style>
      @font-face { font-family: "Sketchpop"; src: url("./plopui/fonts/sketchpop-light-italic.woff2") format("woff2"); font-weight: 300; font-style: italic; font-display: swap; }
      @font-face { font-family: "Sketchpop"; src: url("./plopui/fonts/sketchpop-light.woff2") format("woff2"); font-weight: 300; font-style: normal; font-display: swap; }
      @font-face { font-family: "Sketchpop"; src: url("./plopui/fonts/sketchpop-regular-italic.woff2") format("woff2"); font-weight: 400; font-style: italic; font-display: swap; }
      @font-face { font-family: "Sketchpop"; src: url("./plopui/fonts/sketchpop-regular.woff2") format("woff2"); font-weight: 400; font-style: normal; font-display: swap; }
      @font-face { font-family: "Sketchpop"; src: url("./plopui/fonts/sketchpop-bold-italic.woff2") format("woff2"); font-weight: 700; font-style: italic; font-display: swap; }
      @font-face { font-family: "Sketchpop"; src: url("./plopui/fonts/sketchpop-bold.woff2") format("woff2"); font-weight: 700; font-style: normal; font-display: swap; }
      @font-face { font-family: "Sketchpop"; src: url("./plopui/fonts/sketchpop-black-italic.woff2") format("woff2"); font-weight: 900; font-style: italic; font-display: swap; }
      @font-face { font-family: "Sketchpop"; src: url("./plopui/fonts/sketchpop-black.woff2") format("woff2"); font-weight: 900; font-style: normal; font-display: swap; }
    </style>`;

const PLOP_STAGE_CSS = `@import "./tokens/tokens.css";

html, body, #root {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.plop-stage-root {
  position: relative;
  width: 100vw;
  height: 100vh;
  display: grid;
  place-items: center;
  overflow: hidden;
}

.plop-fit-box {
  position: absolute;
  left: 50%;
  top: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 28px 32px;
  transform: translate(-50%, -50%);
  transform-origin: center center;
  will-change: transform;
}

html[data-fit="1"] .plop-fit-box {
  padding: 18px 20px;
}

.plop-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 14px;
}

.plop-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
}

.stage-error {
  margin: 0;
  padding: 24px;
  font: 14px/1.6 ui-sans-serif, sans-serif;
  color: #1c2e8c;
}
`;

const PLOP_SHELL_TSX = `import { useEffect, useRef, type ReactNode } from "react";
import { PlopProvider, Toaster } from "./react/index";
import type { SurfaceName } from "./tokens/index";

export function PlopStageShell({
  children,
  surface = "poster",
  theme = "light",
}: {
  children: ReactNode;
  surface?: SurfaceName;
  theme?: "light" | "dark";
}) {
  const fit = document.documentElement.dataset.fit === "1";
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const update = () => {
      box.style.transform = "translate(-50%, -50%)";
      const rect = box.getBoundingClientRect();
      const vw = window.innerWidth - (fit ? 16 : 28);
      const vh = window.innerHeight - (fit ? 16 : 28);
      if (rect.width > 0 && rect.height > 0) {
        const s = Math.min(1, vw / rect.width, vh / rect.height);
        box.style.transform = s < 0.99 ? \`translate(-50%, -50%) scale(\${s.toFixed(3)})\` : "translate(-50%, -50%)";
      }
    };
    const ro = new ResizeObserver(update);
    ro.observe(box);
    window.addEventListener("resize", update);
    const raf = requestAnimationFrame(update);
    const t = window.setTimeout(update, 180);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, [fit, surface, theme]);

  return (
    <PlopProvider surface={surface} theme={theme} sound={false} haptics={false} className="plop-stage-root">
      <div ref={boxRef} className="plop-fit-box" data-plopui="ok">
        {children}
      </div>
      <Toaster />
    </PlopProvider>
  );
}
`;

const PLOP_STAGE_TSX = `import { Component, Suspense, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./stage.css";

const loaders = import.meta.glob("./mounts/*.tsx");

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-plopui="error">Preview error: {this.state.error.message}</p>;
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
    createRoot(rootEl).render(<p className="stage-error" data-plopui="error">Preview not found: {name || "unnamed"}</p>);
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
    createRoot(rootEl).render(<p className="stage-error" data-plopui="error">Preview error: {message}</p>);
  }
}

void boot();
`;

const PLOP_MOUNTS = {
  "provider": `import { useState } from "react";
import { Button, Heading, Sheet, Tag } from "../react/index";
import type { SurfaceName } from "../tokens/index";
import { PlopStageShell } from "../shell";

const SURFACES: SurfaceName[] = ["poster", "mat", "notebook", "kraft", "riso"];

export default function Mount() {
  const [surface, setSurface] = useState<SurfaceName>("poster");
  return (
    <PlopStageShell surface={surface}>
      <Sheet tape="mustard" style={{ maxWidth: 360 }}>
        <Heading level={3}>PlopProvider</Heading>
        <p style={{ margin: "6px 0 14px", color: "var(--plop-ink-soft)" }}>
          Switch the paper grain & boiling ink surface live:
        </p>
        <div className="plop-row" style={{ justifyContent: "flex-start" }}>
          {SURFACES.map((s) => (
            <Button key={s} size="sm" variant={surface === s ? "ink" : "plain"} burst onClick={() => setSurface(s)}>
              {s}
            </Button>
          ))}
        </div>
        <div style={{ marginTop: 12 }}>
          <Tag tone="mint" pattern="dots">Active: {surface}</Tag>
        </div>
      </Sheet>
    </PlopStageShell>
  );
}
`,
  "button": `import { Button } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  return (
    <PlopStageShell>
      <div className="plop-col" style={{ paddingTop: 26 }}>
        <Button size="lg" variant="ink" tilt={-3} buddy burst="confetti">
          Post sketch
        </Button>
        <div className="plop-row">
          <Button variant="mint" burst="stars" seed="b1">Ship it</Button>
          <Button variant="mustard" burst="sparkle" seed="b2">Pin note</Button>
          <Button variant="tomato" burst="poof" seed="b3">Delete</Button>
          <Button variant="periwinkle" burst="hearts" seed="b4">Remix</Button>
        </div>
      </div>
    </PlopStageShell>
  );
}
`,
  "icon-button": `import { BellIcon, CloseIcon, IconButton, PhoneIcon, PlusIcon } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  return (
    <PlopStageShell>
      <div className="plop-row">
        <IconButton icon={<PlusIcon />} label="New sketch" variant="mustard" tilt={6} />
        <IconButton icon={<PhoneIcon />} label="Start call" variant="tomato" tilt={-5} />
        <IconButton icon={<BellIcon />} label="Ping a friend" variant="periwinkle" size="lg" tilt={-2} />
        <IconButton icon={<CloseIcon />} label="Close" variant="plain" size="sm" tilt={4} />
      </div>
    </PlopStageShell>
  );
}
`,
  "tag": `import { useState } from "react";
import { Button, Tag, type TagTone } from "../react/index";
import { PlopStageShell } from "../shell";

const INITIAL: Array<[string, TagTone]> = [
  ["Doodles", "bubblegum"],
  ["Shipped", "mint"],
  ["Cobalt ink", "periwinkle"],
  ["Mustard", "mustard"],
];

export default function Mount() {
  const [tags, setTags] = useState(INITIAL);
  return (
    <PlopStageShell>
      <div className="plop-col">
        <div className="plop-row">
          <Tag status="critical">Wild idea</Tag>
          <Tag status="dispatched">Inked</Tag>
          <Tag status="resolved">Shipped</Tag>
        </div>
        <div className="plop-row">
          {tags.map(([label, tone]) => (
            <Tag
              key={label}
              tone={tone}
              pattern={tone === "bubblegum" ? "dots" : tone === "mint" ? "grid" : "stripes"}
              onRemove={() => setTags((cur) => cur.filter(([x]) => x !== label))}
            >
              {label}
            </Tag>
          ))}
          {tags.length === 0 && (
            <Button size="sm" variant="plain" onClick={() => setTags(INITIAL)}>Restore tags</Button>
          )}
        </div>
      </div>
    </PlopStageShell>
  );
}
`,
  "switch": `import { useState } from "react";
import { Switch } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  const [sharing, setSharing] = useState(true);
  const [boil, setBoil] = useState(true);
  return (
    <PlopStageShell>
      <div style={{ display: "grid", gap: 14 }}>
        <Switch checked={sharing} onCheckedChange={setSharing}>
          Share sketchbook {sharing ? "(on)" : "(off)"}
        </Switch>
        <Switch color="ink" checked={boil} onCheckedChange={setBoil}>
          Boiling ink outlines
        </Switch>
        <Switch color="tomato">Mute comment pings</Switch>
      </div>
    </PlopStageShell>
  );
}
`,
  "checkbox": `import { useState } from "react";
import { Checkbox } from "../react/index";
import { PlopStageShell } from "../shell";

const ITEMS = ["Someone comments", "A friend remixes my sketch", "Weekly digest"];

export default function Mount() {
  const [picked, setPicked] = useState<string[]>(["Someone comments", "Weekly digest"]);
  const all = picked.length === ITEMS.length;
  return (
    <PlopStageShell>
      <div style={{ display: "grid", gap: 12 }}>
        <Checkbox checked={all} indeterminate={!all && picked.length > 0} onCheckedChange={(c) => setPicked(c ? ITEMS : [])}>
          Select all notifications
        </Checkbox>
        {ITEMS.map((item) => (
          <Checkbox
            key={item}
            style={{ marginLeft: 26 }}
            checked={picked.includes(item)}
            onCheckedChange={(c) => setPicked((cur) => (c ? [...cur, item] : cur.filter((x) => x !== item)))}
          >
            {item}
          </Checkbox>
        ))}
      </div>
    </PlopStageShell>
  );
}
`,
  "radio": `import { useState } from "react";
import { Radio, RadioGroup } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  const [paper, setPaper] = useState("poster");
  return (
    <PlopStageShell>
      <RadioGroup legend="Choose sketchbook paper" value={paper} onValueChange={setPaper}>
        <Radio value="poster">Cream poster stock</Radio>
        <Radio value="notebook">Ruled notebook</Radio>
        <Radio value="riso">Risograph dots</Radio>
      </RadioGroup>
    </PlopStageShell>
  );
}
`,
  "select": `import { useState } from "react";
import { MultiSelect, Select, type SelectOption } from "../react/index";
import { PlopStageShell } from "../shell";

const INKS: SelectOption[] = [
  { value: "cobalt", label: "Cobalt Blue" },
  { value: "tomato", label: "Tomato Red" },
  { value: "mustard", label: "Mustard Gold" },
  { value: "mint", label: "Mint Leaf" },
];

export default function Mount() {
  const [ink, setInk] = useState("cobalt");
  const [tags, setTags] = useState<string[]>(["cobalt", "mint"]);
  return (
    <PlopStageShell>
      <div style={{ display: "grid", gap: 16, width: 290 }}>
        <Select label="Primary marker" options={INKS} value={ink} onValueChange={setInk} />
        <MultiSelect label="Sticker palette" options={INKS} value={tags} onValueChange={setTags} />
      </div>
    </PlopStageShell>
  );
}
`,
  "search": `import { useState } from "react";
import { Button, CommandPalette, SearchField, toast, type SearchGroup } from "../react/index";
import { PlopStageShell } from "../shell";

const GROUPS: SearchGroup[] = [
  {
    label: "Quick actions",
    items: [
      { id: "new", label: "New sketch page", hint: "N", onSelect: () => toast.success("Opened blank sheet") },
      { id: "stamp", label: "Stamp card", hint: "S", onSelect: () => toast("Stamped!") },
      { id: "export", label: "Export sticker pack", hint: "E", onSelect: () => toast.success("Exported PNG pack") },
    ],
  },
];

export default function Mount() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  return (
    <PlopStageShell>
      <div className="plop-col" style={{ width: 300 }}>
        <SearchField label="Search sketchbook" placeholder="Filter stickers..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <Button variant="mustard" size="sm" onClick={() => setOpen(true)}>Open Command Palette</Button>
        <CommandPalette open={open} onOpenChange={setOpen} groups={GROUPS} />
      </div>
    </PlopStageShell>
  );
}
`,
  "text-field": `import { useState } from "react";
import { TextArea, TextField } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  const [title, setTitle] = useState("Sunday Zine #04");
  return (
    <PlopStageShell>
      <div style={{ display: "grid", gap: 14, width: 300 }}>
        <TextField label="Sketch title" value={title} onChange={(e) => setTitle(e.target.value)} hint="Lettered in Sketchpop" />
        <TextArea label="Margin notes" rows={3} defaultValue="Keep the cobalt ink bold and slightly imperfect." />
      </div>
    </PlopStageShell>
  );
}
`,
  "slider": `import { useState } from "react";
import { Slider } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  const [pressure, setPressure] = useState(64);
  const [roundness, setRoundness] = useState(1.2);
  return (
    <PlopStageShell>
      <div style={{ display: "grid", gap: 18, width: 300 }}>
        <Slider label="Marker pressure" value={pressure} onValueChange={setPressure} showValue />
        <Slider label="Corner roundness" min={0} max={2} step={0.1} value={roundness} onValueChange={setRoundness} showValue formatValue={(v) => \`\${v.toFixed(1)}×\`} />
      </div>
    </PlopStageShell>
  );
}
`,
  "number-stepper": `import { useState } from "react";
import { NumberStepper } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  const [copies, setCopies] = useState(3);
  return (
    <PlopStageShell>
      <div className="plop-col">
        <NumberStepper label="Print copies" min={1} max={12} value={copies} onValueChange={setCopies} />
      </div>
    </PlopStageShell>
  );
}
`,
  "breadcrumb": `import { Breadcrumb } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  return (
    <PlopStageShell>
      <Breadcrumb
        items={[
          { label: "Sketchbook", href: "#home" },
          { label: "Stickers", href: "#stickers" },
          { label: "Die-cut pack" },
        ]}
      />
    </PlopStageShell>
  );
}
`,
  "pagination": `import { useState } from "react";
import { Pagination } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  const [page, setPage] = useState(3);
  return (
    <PlopStageShell>
      <Pagination page={page} pageCount={12} onPageChange={setPage} />
    </PlopStageShell>
  );
}
`,
  "accordion": `import { Accordion, AccordionItem } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  return (
    <PlopStageShell>
      <div style={{ width: 330 }}>
        <Accordion type="single" defaultValue={["boil"]}>
          <AccordionItem value="boil" summary="Why do outlines wiggle?">
            PlopFilters runs a 3-frame SVG displacement boil at 6 fps like hand-inked animation.
          </AccordionItem>
          <AccordionItem value="a11y" summary="Is it WCAG AA accessible?">
            Every spot color pairs with measured ink or cream text for contrast compliance.
          </AccordionItem>
        </Accordion>
      </div>
    </PlopStageShell>
  );
}
`,
  "tabs": `import { Tab, TabList, TabPanel, Tabs } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  return (
    <PlopStageShell>
      <div style={{ width: 340 }}>
        <Tabs defaultValue="ink">
          <TabList label="Studio tabs">
            <Tab value="ink">Ink</Tab>
            <Tab value="paper" badge={3}>Paper</Tab>
            <Tab value="stamps">Stamps</Tab>
          </TabList>
          <TabPanel value="ink">Cobalt blue outlines drawn with a thick chisel marker.</TabPanel>
          <TabPanel value="paper">Cream poster, cutting mat, notebook, kraft & risograph textures.</TabPanel>
          <TabPanel value="stamps">Press vintage rubber stamps with seeded imperfections.</TabPanel>
        </Tabs>
      </div>
    </PlopStageShell>
  );
}
`,
  "menu": `import { Button, CopyIcon, EditIcon, Menu, MoreIcon, TrashIcon, toast } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  return (
    <PlopStageShell>
      <Menu
        trigger={<Button variant="mustard" iconLeft={<MoreIcon />}>Sketch actions</Button>}
        items={[
          { label: "Rename sheet", icon: <EditIcon />, onSelect: () => toast("Renamed sheet") },
          { label: "Copy sticker SVG", icon: <CopyIcon />, onSelect: () => toast.success("Copied SVG!") },
          { label: "Trash draft", icon: <TrashIcon />, tone: "danger", onSelect: () => toast.error("Moved to trash") },
        ]}
      />
    </PlopStageShell>
  );
}
`,
  "dialog": `import { useState } from "react";
import { Button, Dialog, toast } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  const [open, setOpen] = useState(false);
  return (
    <PlopStageShell>
      <Button variant="ink" burst onClick={() => setOpen(true)}>Open paper dialog</Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Publish this zine?"
        description="A printed sheet lands in the browser top layer and traps keyboard focus."
        actions={
          <div className="plop-row">
            <Button variant="plain" size="sm" onClick={() => setOpen(false)}>Keep editing</Button>
            <Button variant="mint" size="sm" burst onClick={() => { setOpen(false); toast.success("Published!"); }}>Publish</Button>
          </div>
        }
      />
    </PlopStageShell>
  );
}
`,
  "sheet-heading": `import { Heading, Lettering, Sheet, Tag } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  return (
    <PlopStageShell>
      <Sheet tape="bubblegum" tilt={-1} style={{ maxWidth: 340 }}>
        <Heading level={2}>Fresh off the press</Heading>
        <p style={{ margin: "8px 0 12px", color: "var(--plop-ink-soft)" }}>
          Printed cream paper pinned with colored washi tape and <Lettering>wobbly</Lettering> marker display lettering.
        </p>
        <Tag tone="mustard" pattern="dots">Hand-inked</Tag>
      </Sheet>
    </PlopStageShell>
  );
}
`,
  "tooltip": `import { Button, IconButton, InfoIcon, Tooltip } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  return (
    <PlopStageShell>
      <div className="plop-row">
        <Tooltip content="Priority sets who gets paged first.">
          <IconButton icon={<InfoIcon />} label="What does priority do?" variant="mustard" />
        </Tooltip>
        <Tooltip content="Clicks burst ink drops!">
          <Button variant="periwinkle" burst>Hover me</Button>
        </Tooltip>
      </div>
    </PlopStageShell>
  );
}
`,
  "toast": `import { useEffect } from "react";
import { Button, toast } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  const fit = document.documentElement.dataset.fit === "1";
  useEffect(() => {
    if (!fit) {
      const id = window.setTimeout(() => toast.success("Sketch saved to board!", { buddy: true }), 400);
      return () => window.clearTimeout(id);
    }
  }, [fit]);
  return (
    <PlopStageShell>
      <div className="plop-row">
        <Button variant="mint" burst onClick={() => toast.success("Sketch published!", { buddy: true })}>Success toast</Button>
        <Button variant="mustard" onClick={() => toast("Paper note pinned")}>Note toast</Button>
        <Button variant="tomato" onClick={() => toast.error("Ink jar almost empty")}>Error toast</Button>
      </div>
    </PlopStageShell>
  );
}
`,
  "callout": `import { Button, Callout, toast } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  return (
    <PlopStageShell>
      <div style={{ display: "grid", gap: 14, width: 350 }}>
        <Callout
          tone="info"
          title="Sketchbook sync is on"
          buddy
          action={<Button size="sm" variant="plain" onClick={() => toast("Synced!")}>Sync now</Button>}
        >
          Every doodle saves locally and snaps cleanly onto the grid.
        </Callout>
      </div>
    </PlopStageShell>
  );
}
`,
  "status-timeline": `import { useState } from "react";
import { Button, StatusTimeline } from "../react/index";
import { PlopStageShell } from "../shell";

const STEPS = ["Sketched", "Inked", "Colored", "Shipped"];
const TIMES = ["9:02 AM", "9:04 AM", "9:05 AM", "9:17 AM"];

export default function Mount() {
  const [current, setCurrent] = useState(2);
  return (
    <PlopStageShell>
      <div className="plop-col" style={{ gap: 22 }}>
        <StatusTimeline
          steps={STEPS}
          current={current}
          orientation="horizontal"
          label="Sketch progress"
          times={STEPS.map((_, i) => (i < current ? TIMES[i] : i === current ? "Now" : "Waiting"))}
        />
        <div className="plop-row">
          <Button size="sm" disabled={current >= STEPS.length} onClick={() => setCurrent((c) => c + 1)}>Next step</Button>
          <Button size="sm" variant="plain" onClick={() => setCurrent(0)}>Reset</Button>
        </div>
      </div>
    </PlopStageShell>
  );
}
`,
  "stamp-card": `import { useState } from "react";
import { Button, StampCard } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  const [filled, setFilled] = useState(5);
  return (
    <PlopStageShell>
      <div className="plop-col">
        <StampCard title="Morning Sketch Club" total={8} filled={filled} seed="club-card" />
        <div className="plop-row">
          <Button size="sm" variant="mint" burst disabled={filled >= 8} onClick={() => setFilled((n) => Math.min(8, n + 1))}>
            Press stamp
          </Button>
          <Button size="sm" variant="plain" onClick={() => setFilled(0)}>Clear</Button>
        </div>
      </div>
    </PlopStageShell>
  );
}
`,
  "cards": `import { Avatar, Eta, StickyNote, Tag, TicketCard, UnitCard } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  return (
    <PlopStageShell>
      <div className="plop-row" style={{ alignItems: "stretch", maxWidth: 660 }}>
        <TicketCard meta="Sketch #1042 · 9:14 AM" title="Cobalt sticker sheet" stub="OPEN" tilt={-1}>
          <Tag status="dispatched">Inked</Tag>
        </TicketCard>
        <UnitCard name="Mina Park" subtitle="Lead Illustrator" avatar={<Avatar name="Mina Park" status="online" />} tilt={1}>
          <Eta value="6" unit="min" />
        </UnitCard>
        <StickyNote tone="mustard" footer="Pinned by Studio" tilt={-2}>
          Don't forget boiling ink frames!
        </StickyNote>
      </div>
    </PlopStageShell>
  );
}
`,
  "avatar": `import { Avatar, AvatarStack } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  return (
    <PlopStageShell>
      <div className="plop-col">
        <div className="plop-row">
          <Avatar name="Lark Babao" status="online" size="lg" />
          <Avatar name="Mina Park" status="busy" size="lg" />
          <Avatar name="Kenji Sato" status="offline" size="lg" />
        </div>
        <AvatarStack names={["Lark Babao", "Mina Park", "Kenji Sato", "Ada Lovelace", "Grace Hopper"]} max={3} />
      </div>
    </PlopStageShell>
  );
}
`,
  "badges": `import { Count, StatusDot } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  return (
    <PlopStageShell>
      <div className="plop-col">
        <div className="plop-row">
          <Count tone="tomato">12</Count>
          <Count tone="mustard">4</Count>
          <Count tone="mint">99+</Count>
        </div>
        <div className="plop-row">
          <StatusDot tone="online">Online</StatusDot>
          <StatusDot tone="busy">Sketching</StatusDot>
          <StatusDot tone="offline">Away</StatusDot>
        </div>
      </div>
    </PlopStageShell>
  );
}
`,
  "loading": `import { Progress, ProgressRing, SkeletonText, Spinner } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  return (
    <PlopStageShell>
      <div className="plop-col" style={{ width: 320 }}>
        <div className="plop-row" style={{ gap: 22 }}>
          <Spinner size="lg" />
          <ProgressRing value={72} label="Ink level" />
        </div>
        <div style={{ width: "100%" }}>
          <Progress value={68} label="Printing zine" showValue />
        </div>
        <div style={{ width: "100%" }}>
          <SkeletonText lines={2} />
        </div>
      </div>
    </PlopStageShell>
  );
}
`,
  "word-sticker": `import { Doodle, WordSticker } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  return (
    <PlopStageShell>
      <div className="plop-row" style={{ gap: 18 }}>
        <Doodle kind="star" tone="tomato" size={44} tilt={-10} />
        <WordSticker tone="mustard" size={50} tilt={-4}>PLOP!</WordSticker>
        <WordSticker tone="mint" size={42} tilt={3}>NEW</WordSticker>
        <Doodle kind="sparkle" tone="periwinkle" size={44} tilt={8} />
      </div>
    </PlopStageShell>
  );
}
`,
  "buddy": `import { useState } from "react";
import { Buddy, Button, type BuddyMood } from "../react/index";
import { PlopStageShell } from "../shell";

const MOODS: BuddyMood[] = ["happy", "preview", "curious", "celebrate", "oops"];

export default function Mount() {
  const [mood, setMood] = useState<BuddyMood>("happy");
  return (
    <PlopStageShell>
      <div className="plop-col">
        <Buddy mood={mood} size="lg" />
        <div className="plop-row">
          {MOODS.map((m) => (
            <Button key={m} size="sm" variant={mood === m ? "ink" : "plain"} burst onClick={() => setMood(m)}>
              {m}
            </Button>
          ))}
        </div>
      </div>
    </PlopStageShell>
  );
}
`,
  "empty-state": `import { EmptyStateBlock } from "../blocks/empty-state";
import { toast } from "../react/index";
import { PlopStageShell } from "../shell";

export default function Mount() {
  return (
    <PlopStageShell>
      <EmptyStateBlock onAction={() => toast.success("Started your first sketch!", { buddy: true })} />
    </PlopStageShell>
  );
}
`,
  "settings-panel": `import { SettingsPanel } from "../blocks/settings-panel";
import { PlopStageShell } from "../shell";

export default function Mount() {
  return (
    <PlopStageShell>
      <SettingsPanel />
    </PlopStageShell>
  );
}
`,
  "signup-card": `import { SignupCard } from "../blocks/signup-card";
import { PlopStageShell } from "../shell";

export default function Mount() {
  return (
    <PlopStageShell>
      <SignupCard />
    </PlopStageShell>
  );
}
`,
};

function generatePlopUI() {
  const dir = join(root, "plopui-src");
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(root, "plopui-stage.html"), stageHtml("plopui", "PlopUI 预览舞台", PLOP_FONT_HEAD));
  writeOut(dir, "stage.css", PLOP_STAGE_CSS);
  writeOut(dir, "shell.tsx", PLOP_SHELL_TSX);
  writeOut(dir, "stage.tsx", PLOP_STAGE_TSX);

  const pItems = items.filter((i) => i.sourceId === "plopui");
  for (const item of pItems) {
    for (const f of item.files || []) {
      if (f.path === "packages/tokens/dist/tokens.css") {
        writeOut(dir, "tokens/tokens.css", f.content);
      } else if (f.path.startsWith("packages/tokens/src/")) {
        writeOut(dir, `tokens/${f.path.slice("packages/tokens/src/".length)}`, f.content);
      } else if (f.path.startsWith("packages/react/src/")) {
        const rel = f.path.slice("packages/react/src/".length);
        const depth = rel.split("/").length - 1;
        const prefix = "../".repeat(depth + 1);
        let code = f.content
          .replaceAll('"@plop-ui/tokens/tokens.css"', `"${prefix}tokens/tokens.css"`)
          .replaceAll("'@plop-ui/tokens/tokens.css'", `'${prefix}tokens/tokens.css'`)
          .replaceAll('"@plop-ui/tokens"', `"${prefix}tokens/index"`)
          .replaceAll("'@plop-ui/tokens'", `'${prefix}tokens/index'`);
        writeOut(dir, `react/${rel}`, code);
      } else if (f.path.startsWith("registry/blocks/")) {
        const rel = f.path.slice("registry/blocks/".length);
        const code = f.content
          .replaceAll('"@plop-ui/react"', '"../react/index"')
          .replaceAll("'@plop-ui/react'", "'../react/index'");
        writeOut(dir, `blocks/${rel}`, code);
      }
    }
  }

  let count = 0;
  for (const item of pItems) {
    const slug = item.id.slice("plopui-".length);
    const code = PLOP_MOUNTS[slug];
    if (!code) throw new Error(`Missing PlopUI mount for ${slug}`);
    writeOut(dir, `mounts/${slug}.tsx`, code);
    count++;
  }
  console.log(`generate-dec31-stages [plopui]: ${count} mounts`);
}

/* ============================================================================
 * 3. MONOHUD STAGE (38 items)
 * ============================================================================ */
const MONOHUD_STAGE_CSS = `@import "./css/index.css";

html, body, #root {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: var(--mh-bg-0, #0b0c0f);
  color: var(--mh-fg, #f0f2f5);
}

.mh-stage-root {
  position: relative;
  width: 100vw;
  height: 100vh;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: var(--mh-bg-0);
}

.mh-fit-box {
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 28px 34px;
  transform: translate(-50%, -50%);
  transform-origin: center center;
  will-change: transform;
}

html[data-fit="1"] .mh-fit-box {
  padding: 16px 20px;
}

.mh-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.mh-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.mh-full-scene {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

.mh-hud-overlay {
  position: relative;
  z-index: 3;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 18px 22px;
  pointer-events: none;
}

.mh-hud-overlay button,
.mh-hud-overlay [role="slider"],
.mh-hud-controls {
  pointer-events: auto;
}

html[data-fit="1"] .mh-hide-fit {
  display: none !important;
}

.stage-error {
  margin: 0;
  padding: 24px;
  font: 14px/1.6 ui-monospace, monospace;
  color: #f0f2f5;
}
`;

const MONOHUD_SHELL_TSX = `import { useEffect, useRef, type ReactNode } from "react";
import { GridBackground, MonohudProvider, type Alert, type Theme } from "./react/index";

export function MonohudStageShell({
  children,
  theme = "mono",
  alert = "none",
  fullBleed = false,
  showGrid = true,
}: {
  children: ReactNode;
  theme?: Theme;
  alert?: Alert;
  fullBleed?: boolean;
  showGrid?: boolean;
}) {
  const fit = document.documentElement.dataset.fit === "1";
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (fullBleed) return;
    const box = boxRef.current;
    if (!box) return;
    const update = () => {
      box.style.transform = "translate(-50%, -50%)";
      const rect = box.getBoundingClientRect();
      const vw = window.innerWidth - (fit ? 16 : 28);
      const vh = window.innerHeight - (fit ? 16 : 28);
      if (rect.width > 0 && rect.height > 0) {
        const s = Math.min(1, vw / rect.width, vh / rect.height);
        box.style.transform = s < 0.99 ? \`translate(-50%, -50%) scale(\${s.toFixed(3)})\` : "translate(-50%, -50%)";
      }
    };
    const ro = new ResizeObserver(update);
    ro.observe(box);
    window.addEventListener("resize", update);
    const raf = requestAnimationFrame(update);
    const t = window.setTimeout(update, 160);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, [fit, fullBleed, theme, alert]);

  return (
    <MonohudProvider theme={theme} alert={alert} sound={false} className="mh-stage-root">
      {showGrid && !fullBleed && <GridBackground scanlines />}
      {fullBleed ? (
        <div className="mh-full-scene" data-monohud="ok">
          {children}
        </div>
      ) : (
        <div ref={boxRef} className="mh-fit-box" data-monohud="ok">
          {children}
        </div>
      )}
    </MonohudProvider>
  );
}
`;

const MONOHUD_STAGE_TSX = `import { Component, Suspense, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./stage.css";

const loaders = import.meta.glob("./mounts/*.tsx");

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-monohud="error">Preview error: {this.state.error.message}</p>;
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
    createRoot(rootEl).render(<p className="stage-error" data-monohud="error">Preview not found: {name || "unnamed"}</p>);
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
    createRoot(rootEl).render(<p className="stage-error" data-monohud="error">Preview error: {message}</p>);
  }
}

void boot();
`;

const MONOHUD_MOUNTS = {
  "button": `import { Button } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <div className="mh-row" style={{ maxWidth: 420 }}>
        <Button variant="primary">Engage</Button>
        <Button>Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Abort</Button>
        <Button loading>Charging</Button>
        <Button size="sm">Compact</Button>
      </div>
    </MonohudStageShell>
  );
}
`,
  "input": `import { Input } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <div className="mh-stack" style={{ width: 280 }}>
        <Input defaultValue="VESPER-04" aria-label="Callsign" />
        <Input placeholder="Enter sector coordinates..." aria-label="Coordinates" />
      </div>
    </MonohudStageShell>
  );
}
`,
  "field": `import { Field, Input } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <div className="mh-stack" style={{ width: 300 }}>
        <Field name="callsign" label="Pilot callsign" description="Broadcast on fleet channel 07">
          <Input defaultValue="Morningstar" />
        </Field>
      </div>
    </MonohudStageShell>
  );
}
`,
  "form": `import { Button, Field, Form, Input, Select, useToast } from "../react/index";
import { MonohudStageShell } from "../shell";

function FormInner() {
  const { toast } = useToast();
  return (
    <Form
      style={{ display: "grid", gap: 12, width: 300 }}
      onFormSubmit={(values) =>
        toast({ title: "Flight plan filed", description: String(values.callsign || "VESPER"), type: "ok" })
      }
    >
      <Field name="callsign" label="Pilot callsign" error="Enter a callsign">
        <Input required defaultValue="Morningstar" />
      </Field>
      <Select
        label="Fleet"
        defaultValue="ursa"
        items={[
          { value: "ursa", label: "Ursa" },
          { value: "sagitta", label: "Sagitta" },
          { value: "lyra", label: "Lyra (closed)", disabled: true },
        ]}
      />
      <Button variant="primary" type="submit">Transmit</Button>
    </Form>
  );
}

export default function Mount() {
  return (
    <MonohudStageShell>
      <FormInner />
    </MonohudStageShell>
  );
}
`,
  "checkbox": `import { Checkbox } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <div className="mh-stack">
        <Checkbox defaultChecked>Auto-evade incoming fire</Checkbox>
        <Checkbox indeterminate>Auxiliary thrusters online</Checkbox>
        <Checkbox disabled>Emergency override (locked)</Checkbox>
      </div>
    </MonohudStageShell>
  );
}
`,
  "switch": `import { useState } from "react";
import { Switch, Tag } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  const [cloak, setCloak] = useState(true);
  return (
    <MonohudStageShell>
      <div className="mh-stack">
        <div className="mh-row" style={{ justifyContent: "space-between", minWidth: 230 }}>
          <Switch checked={cloak} onCheckedChange={setCloak}>Cloak field</Switch>
          <Tag tone={cloak ? "accent" : "idle"}>{cloak ? "ACTIVE" : "STBY"}</Tag>
        </div>
        <Switch defaultChecked>Autopilot stabilization</Switch>
        <Switch disabled>Manual weapons bus</Switch>
      </div>
    </MonohudStageShell>
  );
}
`,
  "radio-group": `import { Radio, RadioGroup } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <RadioGroup defaultValue="veteran" aria-label="Flight profile">
        <Radio value="recruit">Recruit assist</Radio>
        <Radio value="veteran">Veteran telemetry</Radio>
        <Radio value="legend" disabled>Legend (locked)</Radio>
      </RadioGroup>
    </MonohudStageShell>
  );
}
`,
  "slider": `import { useState } from "react";
import { Slider } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  const [shield, setShield] = useState(72);
  const [engine, setEngine] = useState(48);
  return (
    <MonohudStageShell>
      <div className="mh-stack" style={{ width: 290 }}>
        <Slider label="Shield power" value={shield} onValueChange={(v) => setShield(v as number)} />
        <Slider label="Engine thrust" value={engine} onValueChange={(v) => setEngine(v as number)} />
      </div>
    </MonohudStageShell>
  );
}
`,
  "progress": `import { Progress } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <div className="mh-stack" style={{ width: 310 }}>
        <Progress label="Jump drive charge" value={68} />
        <Progress label="Sensor calibration" value={null} tone="info" />
        <Progress label="Telemetry bus (12 cells)" value={82} cells={12} gap={4} hideScale tone="ok" />
      </div>
    </MonohudStageShell>
  );
}
`,
  "meter": `import { Meter } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <div className="mh-stack" style={{ width: 300 }}>
        <Meter label="Fuel reserve" value={78} tone="ok" />
        <Meter label="Reactor load" value={86} tone="warn" />
        <Meter label="Shield integrity" value={30} tone="danger" />
      </div>
    </MonohudStageShell>
  );
}
`,
  "select": `import { useState } from "react";
import { Select } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  const [weapon, setWeapon] = useState<string | null>("rail");
  return (
    <MonohudStageShell>
      <div style={{ width: 260 }}>
        <Select
          label="Primary ordnance"
          value={weapon}
          onValueChange={setWeapon}
          items={[
            { value: "rail", label: "Railgun", hint: "12 rds" },
            { value: "pulse", label: "Pulse laser", hint: "Charged" },
            { value: "torp", label: "Plasma torpedo", hint: "3 rds" },
            { value: "emp", label: "EMP", hint: "Offline", disabled: true },
          ]}
        />
      </div>
    </MonohudStageShell>
  );
}
`,
  "menu": `import { Button, Menu } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <Menu.Root>
        <Menu.Trigger render={<Button variant="primary" />}>Bridge commands</Menu.Trigger>
        <Menu.Content>
          <Menu.Item hint="F5">Quick save state</Menu.Item>
          <Menu.Item hint="F9">Load checkpoint</Menu.Item>
          <Menu.Item disabled>Subspace sync</Menu.Item>
          <Menu.Separator />
          <Menu.Item tone="danger">Scuttle mission</Menu.Item>
        </Menu.Content>
      </Menu.Root>
    </MonohudStageShell>
  );
}
`,
  "dialog": `import { Button, DataList, Dialog } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <Dialog.Root>
        <Dialog.Trigger render={<Button variant="primary" size="lg" />}>Confirm jump</Dialog.Trigger>
        <Dialog.Content
          code="JMP-CONFIRM / MIZAR"
          title="Confirm jump to Mizar Anchorage"
          description="Shields drop for 12 seconds during transit. Hostile signals are active."
        >
          <DataList
            rows={[
              { label: "Fuel cost", value: "22%" },
              { label: "Charge time", value: "2.3 S" },
              { label: "Hostiles", value: 2, tone: "danger" },
            ]}
          />
          <Dialog.Actions>
            <Dialog.Close render={<Button variant="ghost" />}>Cancel</Dialog.Close>
            <Dialog.Close render={<Button variant="primary" />}>Engage drive</Dialog.Close>
          </Dialog.Actions>
        </Dialog.Content>
      </Dialog.Root>
    </MonohudStageShell>
  );
}
`,
  "tooltip": `import { Button, Tooltip } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <div className="mh-row">
        <Tooltip content="Shield capacitors take 8s to recharge">
          <Button variant="primary">Hover hint</Button>
        </Tooltip>
        <Tooltip content="Lock a contact before firing ordnance">
          <Button variant="danger">Ordnance bus</Button>
        </Tooltip>
      </div>
    </MonohudStageShell>
  );
}
`,
  "tabs": `import { Tabs } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <div style={{ width: 340 }}>
        <Tabs.Root defaultValue="ship">
          <Tabs.List aria-label="Hangar bay">
            <Tabs.Tab value="ship">Ship</Tabs.Tab>
            <Tabs.Tab value="crew">Crew</Tabs.Tab>
            <Tabs.Tab value="cargo">Cargo</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="ship">Vesper-class frigate, refitted three times for deep lane patrol.</Tabs.Panel>
          <Tabs.Panel value="crew">42 crew on duty · 3 flight shifts active.</Tabs.Panel>
          <Tabs.Panel value="cargo">120 tons deuterium fuel · 6 spare thruster cores.</Tabs.Panel>
        </Tabs.Root>
      </div>
    </MonohudStageShell>
  );
}
`,
  "toast": `import { useEffect } from "react";
import { Button, useToast } from "../react/index";
import { MonohudStageShell } from "../shell";

function ToastDemo() {
  const { toast } = useToast();
  const fit = document.documentElement.dataset.fit === "1";
  useEffect(() => {
    if (!fit) {
      const id = window.setTimeout(() => {
        toast({ title: "Jump complete", description: "Arrived at Dubhe Lane", type: "ok" });
      }, 360);
      return () => window.clearTimeout(id);
    }
  }, [fit, toast]);
  return (
    <div className="mh-row">
      <Button variant="primary" onClick={() => toast({ title: "Jump complete", description: "Dubhe Lane reached", type: "ok" })}>OK toast</Button>
      <Button onClick={() => toast({ title: "Low fuel", description: "One jump remaining", type: "warn" })}>Warn toast</Button>
      <Button variant="danger" onClick={() => toast({ title: "Hull impact", description: "Shields down 20%", type: "danger" })}>Danger toast</Button>
    </div>
  );
}

export default function Mount() {
  return (
    <MonohudStageShell>
      <ToastDemo />
    </MonohudStageShell>
  );
}
`,
  "provider": `import { useState } from "react";
import { Button, Panel, Status, type Alert, type Theme } from "../react/index";
import { MonohudStageShell } from "../shell";

const THEMES: Theme[] = ["mono", "sodium", "ion", "ember"];
const ALERTS: Alert[] = ["none", "caution", "red"];

export default function Mount() {
  const [theme, setTheme] = useState<Theme>("ion");
  const [alert, setAlert] = useState<Alert>("none");
  return (
    <MonohudStageShell theme={theme} alert={alert}>
      <Panel title="MonohudProvider" meta={\`\${theme.toUpperCase()} / \${alert.toUpperCase()}\`} style={{ width: 350 }}>
        <div className="mh-stack">
          <div className="mh-row" style={{ justifyContent: "flex-start" }}>
            {THEMES.map((t) => (
              <Button key={t} size="sm" variant={theme === t ? "primary" : "secondary"} onClick={() => setTheme(t)}>
                {t}
              </Button>
            ))}
          </div>
          <div className="mh-row" style={{ justifyContent: "space-between" }}>
            <div className="mh-row">
              {ALERTS.map((a) => (
                <Button key={a} size="sm" variant={a === "red" ? "danger" : alert === a ? "primary" : "ghost"} onClick={() => setAlert(a)}>
                  {a}
                </Button>
              ))}
            </div>
            <Status tone={alert === "red" ? "danger" : alert === "caution" ? "warn" : "ok"} pulse={alert !== "none"}>
              {alert === "none" ? "NOMINAL" : alert.toUpperCase()}
            </Status>
          </div>
        </div>
      </Panel>
    </MonohudStageShell>
  );
}
`,
  "frame": `import { Frame, Readout } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <Frame style={{ padding: "22px 28px", minWidth: 300 }}>
        <div className="mh-stack">
          <span className="mh-label">CHAMFERED VECTOR FRAME</span>
          <Readout label="Hull integrity" value="94.2" unit="%" tone="accent" />
        </div>
      </Frame>
    </MonohudStageShell>
  );
}
`,
  "panel": `import { DataList, Panel, Status } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <Panel title="Ship systems" meta="SYS-01" footer={["BUS A / NOMINAL", "LOAD 62%"]} style={{ width: 320 }}>
        <div className="mh-stack">
          <Status tone="ok">All arrays online</Status>
          <DataList
            rows={[
              { label: "Registry", value: "VSP-0417" },
              { label: "Sector", value: "7-G / URSA" },
              { label: "Drive temp", value: "418 K", tone: "ok" },
            ]}
          />
        </div>
      </Panel>
    </MonohudStageShell>
  );
}
`,
  "decode-text": `import { useState } from "react";
import { Button, DecodeText } from "../react/index";
import { MonohudStageShell } from "../shell";

const PHRASES = ["COURSE CONFIRMED", "JUMP COORDINATES LOCKED", "SIGNAL ACQUIRED 0x7F"];

export default function Mount() {
  const [idx, setIdx] = useState(0);
  return (
    <MonohudStageShell>
      <div className="mh-stack" style={{ alignItems: "center" }}>
        <div style={{ fontSize: 22, letterSpacing: "0.14em", fontWeight: 600 }}>
          <DecodeText text={PHRASES[idx]} />
        </div>
        <Button size="sm" variant="primary" onClick={() => setIdx((i) => (i + 1) % PHRASES.length)}>
          Decode next transmission
        </Button>
      </div>
    </MonohudStageShell>
  );
}
`,
  "readout": `import { Readout } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <div className="mh-row" style={{ gap: 28 }}>
        <Readout label="Credits" value="48,210" size="lg" tone="accent" />
        <Readout label="Range" value="412" unit="km" note="BRG 038" tone="ok" />
        <Readout label="Threat" value="HIGH" note="HULL 72%" tone="danger" />
      </div>
    </MonohudStageShell>
  );
}
`,
  "status": `import { Status } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <div className="mh-row" style={{ gap: 18 }}>
        <Status tone="ok">Online</Status>
        <Status tone="warn">Degraded</Status>
        <Status tone="danger" pulse>Under fire</Status>
        <Status>Standby</Status>
      </div>
    </MonohudStageShell>
  );
}
`,
  "gauge": `import { Gauge } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <div className="mh-row" style={{ gap: 24 }}>
        <Gauge label="Velocity" value={72} unit="kn" size={148} />
        <Gauge label="Core temp" value={91} unit="deg" size={148} tone="danger" />
      </div>
    </MonohudStageShell>
  );
}
`,
  "radar": `import { Radar } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <div style={{ width: 230, height: 230 }}>
        <Radar
          label="Tactical radar"
          range={300}
          contacts={[
            { id: "a", bearing: 54, range: 0.62, kind: "hostile", label: "Hostile K-7" },
            { id: "b", bearing: 196, range: 0.44, kind: "friendly", label: "Wingman SEL-1" },
            { id: "c", bearing: 304, range: 0.78, kind: "target", label: "Target Q-4" },
          ]}
        />
      </div>
    </MonohudStageShell>
  );
}
`,
  "waveform": `import { Panel, Waveform } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <Panel title="Comms carrier" meta="144.8 MHz" style={{ width: 340 }}>
        <Waveform label="Comms carrier waveform" seed={3} amplitude={0.85} />
      </Panel>
    </MonohudStageShell>
  );
}
`,
  "log-stream": `import { Panel, LogStream } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <Panel title="Bridge log" meta="4 ENTRIES" style={{ width: 350 }}>
        <LogStream
          label="Bridge telemetry log"
          entries={[
            { id: "1", time: "18:14", text: "Cleared Dubhe Gate" },
            { id: "2", time: "18:28", text: "Self-test nominal", level: "ok" },
            { id: "3", time: "18:41", text: "Coolant pressure low", level: "warn" },
            { id: "4", time: "18:49", text: "Hostile radar lock detected", level: "danger" },
          ]}
        />
      </Panel>
    </MonohudStageShell>
  );
}
`,
  "reticle": `import { useState } from "react";
import { Button, Reticle } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  const [locked, setLocked] = useState(true);
  return (
    <MonohudStageShell>
      <div className="mh-stack" style={{ alignItems: "center" }}>
        <Reticle locked={locked} size={146} label="TGT K-7" note={locked ? "LOCKED" : "SCANNING"} />
        <Button size="sm" variant={locked ? "danger" : "primary"} onClick={() => setLocked((v) => !v)}>
          {locked ? "Release lock" : "Acquire lock"}
        </Button>
      </div>
    </MonohudStageShell>
  );
}
`,
  "grid-background": `import { GridBackground, Panel, Status } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell fullBleed showGrid={false}>
      <GridBackground scanlines />
      <div style={{ position: "relative", zIndex: 2, height: "100%", display: "grid", placeItems: "center" }}>
        <Panel title="GridBackground" meta="CRT SCANLINES" style={{ width: 290 }}>
          <Status tone="ok">Technical mesh & scanline overlay active</Status>
        </Panel>
      </div>
    </MonohudStageShell>
  );
}
`,
  "starfield": `import { useState } from "react";
import { Button, DecodeText, Starfield, Status, Tag } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  const [warp, setWarp] = useState(0.25);
  const [flash, setFlash] = useState(0);
  return (
    <MonohudStageShell fullBleed showGrid={false}>
      <Starfield warp={warp} body={0.85} flash={flash} />
      <div className="mh-hud-overlay">
        <div className="mh-row" style={{ justifyContent: "space-between", width: "100%" }}>
          <span style={{ letterSpacing: "0.14em", fontWeight: 600 }}>
            <DecodeText text="WEBGL2 DEEP SPACE" />
          </span>
          <Tag tone={warp > 0.5 ? "warn" : "accent"}>{warp > 0.5 ? "WARP ENGAGED" : "CRUISE"}</Tag>
        </div>
        <div className="mh-row mh-hud-controls mh-hide-fit" style={{ justifyContent: "space-between", width: "100%" }}>
          <Status tone="ok">Dubhe Lane · 4.2 LY</Status>
          <div className="mh-row">
            <Button size="sm" variant={warp < 0.2 ? "primary" : "secondary"} onClick={() => setWarp(0)}>Cruise</Button>
            <Button size="sm" variant={warp >= 0.2 && warp < 0.7 ? "primary" : "secondary"} onClick={() => setWarp(0.35)}>Charge</Button>
            <Button size="sm" variant={warp >= 0.7 ? "danger" : "secondary"} onClick={() => { setWarp(1); setFlash((f) => f + 1); }}>Warp jump</Button>
          </div>
        </div>
      </div>
    </MonohudStageShell>
  );
}
`,
  "cockpit": `import { Cockpit, DataList, Gauge, Hologram, Meter, Panel, Starfield, TacticalVolume, Wing } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell fullBleed showGrid={false}>
      <Starfield warp={0.08} body={0.9} />
      <Cockpit
        style={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "minmax(170px, 230px) 1fr minmax(170px, 230px)",
          gap: 14,
          padding: 16,
          alignItems: "center",
        }}
      >
        <Wing side="left">
          <Panel title="Systems" meta="SYS-01">
            <div className="mh-stack">
              <Meter label="Shields" value={76} tone="info" hideScale />
              <Meter label="Hull" value={92} tone="ok" hideScale />
              <Gauge label="Cap" value={68} size={96} />
            </div>
          </Panel>
        </Wing>
        <div style={{ width: "100%", height: "min(68vh, 320px)" }}>
          <TacticalVolume
            label="Bridge tactical display"
            range={500}
            selected="k7"
            locked
            contacts={[
              { id: "k7", code: "K-7", bearing: 42, range: 0.62, elevation: 0.65, kind: "hostile", label: "Marauder K-7" },
              { id: "sel", code: "SEL-1", bearing: 210, range: 0.55, elevation: -0.35, kind: "friendly", label: "Selene" },
            ]}
          />
        </div>
        <Wing side="right">
          <Panel title="Target" meta="TRK-K7">
            <div className="mh-stack">
              <Hologram model="corvette" label="Target wireframe" integrity={0.78} />
              <DataList rows={[{ label: "Hull", value: "Corvette" }, { label: "Range", value: "412 KM" }]} />
            </div>
          </Panel>
        </Wing>
      </Cockpit>
    </MonohudStageShell>
  );
}
`,
  "tactical-volume": `import { useState } from "react";
import { Button, TacticalVolume } from "../react/index";
import { MonohudStageShell } from "../shell";

const CONTACTS = [
  { id: "k7", code: "K-7", bearing: 48, range: 0.66, elevation: 0.7, kind: "hostile" as const, label: "Hostile K-7" },
  { id: "b2", code: "B-2", bearing: 196, range: 0.48, elevation: -0.5, kind: "friendly" as const, label: "Friendly B-2" },
  { id: "c3", code: "C-3", bearing: 300, range: 0.78, elevation: 0.2, kind: "neutral" as const, label: "Neutral C-3" },
];

export default function Mount() {
  const [selected, setSelected] = useState("k7");
  const [locked, setLocked] = useState(true);
  const [shot, setShot] = useState(0);
  return (
    <MonohudStageShell>
      <div className="mh-stack" style={{ alignItems: "center", gap: 22 }}>
        <div style={{ width: 320, height: 240 }}>
          <TacticalVolume
            label="3D orbitable tactical volume"
            range={300}
            selected={selected}
            locked={locked}
            shot={shot}
            onSelect={(c) => setSelected(c.id)}
            contacts={CONTACTS}
          />
        </div>
        <div className="mh-row mh-hide-fit">
          <Button size="sm" variant={locked ? "secondary" : "primary"} onClick={() => setLocked((v) => !v)}>
            {locked ? "Release lock" : "Lock target"}
          </Button>
          <Button size="sm" variant="danger" onClick={() => setShot((n) => n + 1)}>Fire pulse</Button>
        </div>
      </div>
    </MonohudStageShell>
  );
}
`,
  "hologram": `import { useState } from "react";
import { Button, Hologram } from "../react/index";
import type { ModelName } from "../fx/index";
import { MonohudStageShell } from "../shell";

const HULLS: ModelName[] = ["corvette", "frigate", "freighter", "swarm"];

export default function Mount() {
  const [model, setModel] = useState<ModelName>("corvette");
  return (
    <MonohudStageShell>
      <div className="mh-stack" style={{ alignItems: "center" }}>
        <div style={{ width: 290, height: 190 }}>
          <Hologram model={model} label={\`Wireframe \${model}\`} integrity={model === "corvette" ? 0.78 : 1} />
        </div>
        <div className="mh-row mh-hide-fit">
          {HULLS.map((h) => (
            <Button key={h} size="sm" variant={model === h ? "primary" : "secondary"} onClick={() => setModel(h)}>
              {h.toUpperCase()}
            </Button>
          ))}
        </div>
      </div>
    </MonohudStageShell>
  );
}
`,
  "tape": `import { useEffect, useState } from "react";
import { Slider, Tape } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  const [heading, setHeading] = useState(46);
  useEffect(() => {
    const start = performance.now();
    const id = window.setInterval(() => {
      const t = (performance.now() - start) / 1000;
      setHeading(46 + Math.sin(t * 0.7) * 18);
    }, 80);
    return () => window.clearInterval(id);
  }, []);
  return (
    <MonohudStageShell>
      <div className="mh-stack" style={{ width: 320 }}>
        <Tape label="Heading" value={heading} span={120} wrap={360} format={(m) => String(m).padStart(3, "0")} />
        <Slider label="Manual heading" hideScale min={0} max={359} value={Math.round(((heading % 360) + 360) % 360)} onValueChange={(v) => setHeading(v as number)} />
      </div>
    </MonohudStageShell>
  );
}
`,
  "ruler": `import { Ruler } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <div style={{ width: 340 }}>
        <Ruler marks={["0", "250", "500", "750", "1000"]} />
      </div>
    </MonohudStageShell>
  );
}
`,
  "hatch": `import { Hatch } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <div className="mh-stack" style={{ width: 320 }}>
        <Hatch />
        <Hatch hazard tone="warn" />
        <Hatch hazard tone="danger" />
      </div>
    </MonohudStageShell>
  );
}
`,
  "barcode": `import { Barcode } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <div className="mh-row" style={{ gap: 24 }}>
        <Barcode value="VSP-0417" />
        <Barcode value="MONOHUD-01" />
      </div>
    </MonohudStageShell>
  );
}
`,
  "tag": `import { Tag } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <div className="mh-row">
        <Tag>STBY</Tag>
        <Tag tone="accent">ACTIVE</Tag>
        <Tag tone="ok">NOMINAL</Tag>
        <Tag tone="warn">DEGRADED</Tag>
        <Tag tone="danger">BREACH</Tag>
      </div>
    </MonohudStageShell>
  );
}
`,
  "data-list": `import { Panel, DataList } from "../react/index";
import { MonohudStageShell } from "../shell";

export default function Mount() {
  return (
    <MonohudStageShell>
      <Panel title="Telemetry" meta="VSP-0417" style={{ width: 310 }}>
        <DataList
          rows={[
            { label: "Registry", value: "VSP-0417" },
            { label: "Class", value: "Frigate" },
            { label: "Crew", value: 42, tone: "ok" },
            { label: "Reactor", value: "84%", tone: "warn" },
          ]}
        />
      </Panel>
    </MonohudStageShell>
  );
}
`,
};

function generateMonohud() {
  const dir = join(root, "monohud-src");
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(root, "monohud-stage.html"), stageHtml("monohud", "Monohud 预览舞台"));
  writeOut(dir, "stage.css", MONOHUD_STAGE_CSS);
  writeOut(dir, "shell.tsx", MONOHUD_SHELL_TSX);
  writeOut(dir, "stage.tsx", MONOHUD_STAGE_TSX);

  const mItems = items.filter((i) => i.sourceId === "monohud");
  for (const item of mItems) {
    for (const f of item.files || []) {
      if (f.path.startsWith("packages/fx/src/")) {
        const rel = f.path.slice("packages/fx/src/".length);
        let code = f.content
          .replaceAll("'@monohud/hologram'", "'../hologram/index'")
          .replaceAll('"@monohud/hologram"', '"../hologram/index"');
        if (rel === "decode.ts") {
          code = code.replace(
            "const WIDE = '\\u56DE\\u7530\\u76EE\\u65E5\\u53E3\\u54C1\\u5668\\u6676\\u660C\\u56D7\\u76BF\\u66F0';",
            "const WIDE = String.fromCharCode(0x56DE, 0x7530, 0x76EE, 0x65E5, 0x53E3, 0x54C1, 0x5668, 0x6676, 0x660C, 0x56D7, 0x76BF, 0x66F0);",
          );
        }
        writeOut(dir, `fx/${rel}`, code);
      } else if (f.path.startsWith("packages/hologram/src/")) {
        const rel = f.path.slice("packages/hologram/src/".length);
        const code = f.content
          .replaceAll("'@monohud/hologram'", "'./index'")
          .replaceAll('"@monohud/hologram"', '"./index"');
        writeOut(dir, `hologram/${rel}`, code);
      } else if (f.path.startsWith("packages/css/src/")) {
        writeOut(dir, `css/${f.path.slice("packages/css/src/".length)}`, f.content);
      } else if (f.path.startsWith("packages/tokens/src/")) {
        writeOut(dir, `tokens/${f.path.slice("packages/tokens/src/".length)}`, f.content);
      } else if (f.path.startsWith("packages/react/src/")) {
        const rel = f.path.slice("packages/react/src/".length);
        const code = f.content
          .replaceAll("'@monohud/fx'", "'../fx/index'")
          .replaceAll('"@monohud/fx"', '"../fx/index"');
        writeOut(dir, `react/${rel}`, code);
      }
    }
  }

  let count = 0;
  for (const item of mItems) {
    const slug = item.id.slice("monohud-".length);
    const code = MONOHUD_MOUNTS[slug];
    if (!code) throw new Error(`Missing Monohud mount for ${slug}`);
    writeOut(dir, `mounts/${slug}.tsx`, code);
    count++;
  }
  console.log(`generate-dec31-stages [monohud]: ${count} mounts`);
}

generateJellyUI();
generatePlopUI();
generateMonohud();
