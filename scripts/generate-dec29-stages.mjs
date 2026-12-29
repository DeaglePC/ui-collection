/**
 * Generate isolated preview stages for the 3 Dec-29 MIT sources:
 *   - threeui  (43 free MIT ThreeUI Community WebGL/Three.js shader, button, 3D & landing-page components)
 *   - interior (63 free MIT interior.dev single-file React micro-interaction components + official demos)
 *   - fluidui  (32 free MIT Fluid / useFluid components + zero-dependency @usefluid/motion engine)
 *
 * All component sources are extracted directly from src/data/items.json (plus static media in
 * public/threeui/ and public/interior/) so CI builds are 100% reproducible without network access.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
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
 * 1. THREEUI COMMUNITY STAGE (43 items)
 * ============================================================================ */
const THREEUI_RENDERERS = {
  "kage-landing-page": ["landing-pages/LandingPages", "KageLandingPage", "full"],
  "complete-shelf-landing-page": ["landing-pages/LandingPages", "CompleteShelfLandingPage", "full"],
  "bestsellers-book-showcase": ["landing-pages/LandingPages", "BestsellersBookShowcase", "full"],
  "sylva-hero": ["landing-pages/LandingPages", "SylvaHero", "full"],
  "meng-to-sketchbook-landing-page": ["landing-pages/LandingPages", "MengToSketchbookLandingPage", "full"],
  "predictive-arc": ["predictive-arc/PredictiveArcCollection", "PredictiveArcCanvas", "full"],
  "liquid-form": ["liquid-form/LiquidFormBackground", "LiquidFormBackground", "full"],
  "crt": ["crt/CrtBackground", "CrtBackground", "full"],
  "energy-orb": ["globe/GlobeCollection", "GlobeCollection", "full"],
  "spark-badge": ["spark-badge/SparkBadge", "SparkBadge", "full"],
  "elements": ["elements/ElementsCollection", "ElementsCollection", "full"],
  "typography-vortex": ["typography-vortex/TypographyVortexCanvas", "TypographyVortexCanvas", "full"],
  "semantic-bloom": ["semantic-bloom/SemanticBloom", "SemanticBloom", "full"],
  "globe-study": ["text-path-studies/TextPathStudies", "TextPathStudies", "full"],
  "gallery-heading": ["neuform-isolated/NeuformIsolatedEffects", "GalleryHeading", "full"],
  "star-portal": ["shader-buttons/ShaderButtons", "ShaderButtons", "full"],
  "rectangle-buttons": ["rectangle-buttons/RectangleButtons", "RectangleButtons", "full"],
  "circle-buttons": ["circle-buttons/CircleButtons", "CircleButtons", "full"],
  "liquid-metal-button": ["liquid-metal-button/LiquidMetalButton", "LiquidMetalButton", "full"],
  "character-carousel": ["character-carousel/CharacterCarousel", "CharacterCarousel", "full"],
  "gallery": ["gallery/Gallery", "Gallery", "full"],
  "sylva-living-world": ["sylva-living-world/SylvaLivingWorldScene", "SylvaLivingWorldScene", "full"],
  "temple-night": ["temple-night/TempleNightScene", "TempleNightScene", "full"],
  "landscape": ["landscape/LandscapeScene", "LandscapeScene", "full"],
  "japanese-tower": ["japanese-tower/JapaneseTowerLandscape", "JapaneseTowerLandscape", "full"],
  "bookshelf": ["bookshelf/BookshelfScene", "BookshelfScene", "full"],
  "structure-flow": ["structure-flow/StructureFlowCollection", "StructureFlowCollection", "full"],
  "warp-field": ["warp-field/WarpFieldBackground", "WarpFieldBackground", "full"],
  "engraved-certificate": ["neuform-isolated/NeuformCraftEffects", "EngravedCertificate", "full"],
  "woven-cloth": ["woven-cloth/WovenCloth", "WovenCloth", "full"],
  "performance-gauges": ["neuform-isolated/NeuformIsolatedEffects", "PerformanceGauges", "full"],
  "uplink-loader": ["uplink-loader/UplinkLoader", "UplinkLoader", "full"],
  "koi-studies": ["koi-studies/KoiStudies", "KoiStudies", "full"],
  "article-headings": ["article-headings/TextAnimationCollection", "TextAnimationCollection", "full"],
  "animated-top-dock": ["animated-top-dock/AnimatedTopDock", "AnimatedTopDock", "full"],
  "sketchbook": ["sketchbook/Sketchbook", "Sketchbook", "full"],
  "constellation-field": ["constellation-field/ConstellationField", "ConstellationField", "full"],
  "portal-field": ["portal-field/PortalFieldCollection", "PortalFieldCollection", "full"],
  "diagnostics-panel": ["neuform-isolated/NeuformBatchEffects", "DiagnosticsPanel", "full"],
  "skeuomorphic-toggle": ["skeuomorphic-toggle/SkeuomorphicToggleCollection", "SkeuomorphicToggleCollection", "full"],
  "matrix-field": ["laser/LaserCollection", "LaserCollection", "full"],
  "wireframe-forms": ["neuform-isolated/NeuformBatchEffects", "WireframeForms", "full"],
  "brand-orbs": ["brand-orbs/BrandOrbs", "BrandOrbs", "full"],
};

const THREEUI_STAGE_CSS = `html, body, #root {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #08090c;
  color: #f4f4f6;
  font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}

.threeui-stage-shell {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: #08090c;
}

.threeui-stage-shell > * {
  position: relative;
  width: 100%;
  height: 100%;
}

.threeui-stage-shell .threeui-background,
.threeui-stage-shell .japanese-tower-landscape,
.threeui-stage-shell .landscape-scene,
.threeui-stage-shell .spark-badge,
.threeui-stage-shell .sketchbook {
  position: relative !important;
  inset: 0 !important;
  width: 100% !important;
  height: 100% !important;
}

.stage-error {
  margin: 0;
  padding: 24px;
  font: 14px/1.6 ui-sans-serif, sans-serif;
  color: #e5e7eb;
}
`;

const THREEUI_STAGE_TSX = `import { Component, Suspense, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./shaders/community.css";
import "./stage.css";

const loaders = import.meta.glob("./mounts/*.tsx");

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-threeui="error">Preview error: {this.state.error.message}</p>;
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
  if (fit) {
    document.documentElement.dataset.fit = "1";
  }
  enableStageEn(rootEl);
  const load = loaders[\`./mounts/\${name}.tsx\`];
  if (!name || !load) {
    createRoot(rootEl).render(<p className="stage-error" data-threeui="error">Preview not found: {name || "unnamed"}</p>);
    return;
  }
  try {
    const mod = (await load()) as { default: () => ReactNode };
    const Mount = mod.default;
    createRoot(rootEl).render(
      <Boundary>
        <div className="threeui-stage-shell" data-threeui="ok">
          <Suspense fallback={null}>
            <Mount />
          </Suspense>
        </div>
      </Boundary>,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    createRoot(rootEl).render(<p className="stage-error" data-threeui="error">Preview error: {message}</p>);
  }
}

void boot();
`;

function transformThreeuiSource(rel, content) {
  let out = content;

  // Map three128 / three165 aliases to workspace three@0.182
  if (/\.(ts|tsx|js|jsx)$/.test(rel)) {
    out = out.replace(/from\s+(["'])three1(?:28|65)\1/g, 'from $1three$1');
    // Compatibility for three@0.182 removed encoding properties
    out = out.replace(/\.outputEncoding\s*=\s*THREE\.sRGBEncoding/g, ".outputColorSpace = THREE.SRGBColorSpace");
    out = out.replace(/\.outputEncoding\s*=\s*THREE\.LinearEncoding/g, ".outputColorSpace = THREE.LinearSRGBColorSpace");
    out = out.replace(/\.encoding\s*=\s*THREE\.sRGBEncoding/g, ".colorSpace = THREE.SRGBColorSpace");
    out = out.replace(/THREE\.sRGBEncoding/g, "THREE.SRGBColorSpace");
    out = out.replace(/THREE\.LinearEncoding/g, "THREE.LinearSRGBColorSpace");
  }

  // Rewrite root-relative public URLs to relative ./threeui/... so subpath hosting works
  if (rel === "japanese-tower/JapaneseTowerLandscape.tsx") {
    out = out.replace('sourceUrl = "/japanese-tower.html"', 'sourceUrl = "./threeui/japanese-tower.html"');
  } else if (rel === "landscape/LandscapeScene.tsx") {
    out = out.replace('sourceUrl = "/landscape.html"', 'sourceUrl = "./threeui/landscape.html"');
  } else if (rel === "spark-badge/SparkBadge.tsx") {
    out = out.replace('sourceUrl = "/spark-badge.html"', 'sourceUrl = "./threeui/spark-badge.html"');
  } else if (rel === "koi-studies/KoiStudies.tsx") {
    out = out.replace('"/synthralos-halftone.html"', '"./threeui/synthralos-halftone.html"');
  } else if (rel === "landing-pages/LandingPages.tsx") {
    out = out.replaceAll('sourceUrl="/landing-pages/', 'sourceUrl="./threeui/landing-pages/');
  } else if (rel === "sketchbook/Sketchbook.tsx") {
    out = out.replace('assetBaseUrl = "/sketchbook/"', 'assetBaseUrl = "./threeui/sketchbook/"');
  } else if (rel === "sketchbook/sketchbookDocument.js") {
    // Optimized sketchbook images in public/threeui/sketchbook/ are .webp
    out = out.replaceAll(".png", ".webp");
    // Ensure relative assetBaseUrl resolves inside srcDoc iframe via absolute location.href
    out = out.replace(
      'const base = assetBaseUrl.endsWith("/") ? assetBaseUrl : `${assetBaseUrl}/`;',
      'const rawBase = assetBaseUrl.endsWith("/") ? assetBaseUrl : `${assetBaseUrl}/`;\n  const base = typeof window !== "undefined" ? new URL(rawBase, window.location.href).href : rawBase;',
    );
  } else if (rel === "gallery/Gallery.tsx") {
    out = out.replace(
      /new URL\("\.\/assets\/(gallery-\d+\.webp)", import\.meta\.url\)\.href/g,
      '"./threeui/gallery/$1"',
    );
  } else if (rel === "sylva-living-world/SylvaLivingWorldScene.tsx") {
    // Use shared public/threeui/three.min.js and resolve inner-green-assets/ relative to stage URL
    out = out.replace('import threeRuntime from "./sources/inner-green-assets/three.min.js?raw";\n', "");
    out = out.replace(
      '`<script data-threeui-three-runtime>${threeRuntime}</script>`',
      '`<script src="${typeof window !== "undefined" ? new URL("./threeui/three.min.js", window.location.href).href : "./threeui/three.min.js"}"></script>`',
    );
    out = out.replace(
      "return source;",
      'const assetBase = typeof window !== "undefined" ? new URL("./threeui/landing-pages/inner-green-assets/", window.location.href).href : "./threeui/landing-pages/inner-green-assets/";\n  return source.replaceAll("inner-green-assets/", assetBase);',
    );
  } else if (rel === "lumen-cta/LumenCta.tsx") {
    out = out.replace(
      /srcDoc=\{([^}]+)\}/,
      'srcDoc={($1).replace("https://unpkg.com/three@0.149.0/build/three.min.js", typeof window !== "undefined" ? new URL("./threeui/three.min.js", window.location.href).href : "./threeui/three.min.js")}',
    );
  } else if (rel === "woven-cloth/WovenCloth.tsx") {
    out = out.replace(
      /srcDoc=\{([^}]+)\}/g,
      'srcDoc={($1).replace("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js", typeof window !== "undefined" ? new URL("./threeui/three.min.js", window.location.href).href : "./threeui/three.min.js")}',
    );
  } else if (rel === "elements/sources/generative-tree.html") {
    // Strip external Cloudflare analytics beacon from preview iframe
    out = out.replace(/<script[^>]*cloudflareinsights\.com[^>]*><\/script>/g, "");
  } else if (rel === "brand-orbs/sources/brand-orbs-v2.html") {
    // Avoid unauthenticated GitHub API rate-limit 403 console noise in preview
    out = out.replace(
      /fetch\("https:\/\/api\.github\.com\/repos\/Jakubantalik\/thinking-orbs"[\s\S]*?\}\);/,
      "/* GitHub star fetch omitted in offline gallery preview */",
    );
  } else if (rel === "temple-night/templeNightRenderer.js") {
    // Three.js r151+ renamed MeshBasicMaterial map varying vUv -> vMapUv
    out = out.replaceAll("smoothstep(0.0, 0.11, vUv.x) * (1.0 - smoothstep(0.89, 1.0, vUv.x))", "smoothstep(0.0, 0.11, vMapUv.x) * (1.0 - smoothstep(0.89, 1.0, vMapUv.x))");
    out = out.replaceAll("smoothstep(0.0, 0.07, vUv.y)", "smoothstep(0.0, 0.07, vMapUv.y)");
  }

  return out;
}

function generateThreeUI() {
  const dir = join(root, "threeui-src");
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(root, "threeui-stage.html"), stageHtml("threeui", "ThreeUI Community 预览舞台"));
  writeOut(dir, "stage.css", THREEUI_STAGE_CSS);
  writeOut(dir, "stage.tsx", THREEUI_STAGE_TSX);

  // Copy font referenced by community.css
  const fontSrc = join(root, "public/threeui/fonts/fragment-mono.woff2");
  if (existsSync(fontSrc)) {
    const fontDst = join(dir, "shaders/fonts/fragment-mono.woff2");
    mkdirSync(dirname(fontDst), { recursive: true });
    copyFileSync(fontSrc, fontDst);
  }

  const tItems = items.filter((i) => i.sourceId === "threeui");
  const written = new Set();
  for (const item of tItems) {
    for (const file of item.files || []) {
      if (!file.path.startsWith("src/shaders/")) continue;
      const rel = file.path.slice("src/shaders/".length);
      if (written.has(rel)) continue;
      written.add(rel);
      writeOut(dir, `shaders/${rel}`, transformThreeuiSource(rel, file.content));
    }
  }

  let mountCount = 0;
  for (const item of tItems) {
    const slug = item.id.slice("threeui-".length);
    const spec = THREEUI_RENDERERS[slug];
    if (!spec) throw new Error(`Missing THREEUI_RENDERERS mapping for ${slug}`);
    const [modRel, expName] = spec;
    const mountCode = `import { ${expName} } from "../shaders/${modRel}";

export default function Mount() {
  return <${expName} style={{ width: "100%", height: "100%" }} />;
}
`;
    writeOut(dir, `mounts/${slug}.tsx`, mountCode);
    mountCount++;
  }
  console.log(`generated threeui stage: ${mountCount} mounts, ${written.size} shader files`);
}

/* ============================================================================
 * 2. INTERIOR.DEV STAGE (63 items)
 * ============================================================================ */
const INTERIOR_STAGE_CSS = `html, body, #root {
  margin: 0;
  width: 100%;
  min-height: 100%;
  background: var(--stage, #f6f6f6);
  color: var(--ink, #171717);
  font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}

.interior-stage-wrap {
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 28px 20px;
  background: #f6f6f6;
}

.interior-stage-inner {
  width: 100%;
  max-width: 560px;
  display: flex;
  flex-direction: column;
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

const INTERIOR_STAGE_TSX = `import { Component, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./globals.css";
import "./stage.css";

const loaders = import.meta.glob("./mounts/*.tsx");

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-interior="error">Preview error: {this.state.error.message}</p>;
    }
    return this.props.children;
  }
}

function setupFit(fit: boolean) {
  if (!fit) return;
  const style = document.createElement("style");
  style.textContent = "html,body,#root{overflow:hidden!important;height:100%!important;scrollbar-width:none!important}.interior-stage-wrap{min-height:100vh!important;padding:12px!important}";
  document.head.appendChild(style);
  const rescale = () => {
    const body = document.body;
    const inner = document.querySelector<HTMLElement>(".interior-stage-inner");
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
  setTimeout(() => { rescale(); requestAnimationFrame(rescale); setTimeout(rescale, 260); }, 60);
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
    createRoot(rootEl).render(<p className="stage-error" data-interior="error">Preview not found: {name || "unnamed"}</p>);
    return;
  }
  try {
    const mod = (await load()) as { default: () => ReactNode };
    const Mount = mod.default;
    createRoot(rootEl).render(
      <Boundary>
        <div className="interior-stage-wrap stage-room" data-interior="ok">
          <div className="interior-stage-inner">
            <Mount />
          </div>
        </div>
      </Boundary>,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    createRoot(rootEl).render(<p className="stage-error" data-interior="error">Preview error: {message}</p>);
  }
}

void boot();
`;

// Offline deterministic SVG avatar generator for presence-avatars-demo.tsx (replaces external pravatar.cc)
const OFFLINE_AVATAR_HELPER = `const AVATAR_PALETTE = ["#2563eb", "#059669", "#d97706", "#7c3aed", "#db2777", "#0891b2", "#4f46e5", "#ea580c"];
const face = (n: number) => {
  const bg = AVATAR_PALETTE[Math.abs(n) % AVATAR_PALETTE.length];
  const init = String.fromCharCode(65 + (Math.abs(n) % 26));
  const svg = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" rx="48" fill="\${bg}"/><circle cx="48" cy="37" r="16" fill="rgba(255,255,255,0.28)"/><path d="M20 86c4-18 16-28 28-28s24 10 28 28" fill="rgba(255,255,255,0.28)"/><text x="48" y="55" text-anchor="middle" fill="#fff" font-family="system-ui,sans-serif" font-size="30" font-weight="600">\${init}</text></svg>\`;
  return \`data:image/svg+xml;utf8,\${encodeURIComponent(svg)}\`;
};`;

function pascalDemoName(slug) {
  return (
    slug
      .split("-")
      .map((p) => p[0].toUpperCase() + p.slice(1))
      .join("") + "Demo"
  );
}

function generateInterior() {
  const dir = join(root, "interior-src");
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(root, "interior-stage.html"), stageHtml("interior", "interior.dev 预览舞台"));
  writeOut(dir, "stage.css", INTERIOR_STAGE_CSS);
  writeOut(dir, "stage.tsx", INTERIOR_STAGE_TSX);

  const iItems = items.filter((i) => i.sourceId === "interior");
  let mountCount = 0;

  for (const item of iItems) {
    const slug = item.id.slice("interior-".length);
    for (const file of item.files || []) {
      if (file.path === "app/globals.css") {
        writeOut(dir, "globals.css", file.content);
      } else if (file.path.startsWith("components/interior/")) {
        writeOut(dir, file.path, file.content);
      } else if (file.path.startsWith("lib/demos/")) {
        let demoSrc = file.content.replaceAll('"@/components/interior/', '"../../components/interior/');
        // Point demo photos to local public/interior/ assets (works under subpath)
        demoSrc = demoSrc.replaceAll('"/demo/hillside-castle.jpg"', '"./interior/hillside-castle.jpg"');
        demoSrc = demoSrc.replaceAll('"/demo/river-valley.jpg"', '"./interior/river-valley.jpg"');
        // Make presence-avatars demo 100% offline with crisp inline SVG portraits
        if (slug === "presence-avatars") {
          demoSrc = demoSrc.replace(
            /const face = \(n: number\) => `https:\/\/i\.pravatar\.cc\/96\?img=\$\{n\}`;/,
            OFFLINE_AVATAR_HELPER,
          );
        }
        writeOut(dir, file.path, demoSrc);
      }
    }

    const demoFile = (item.files || []).find((f) => f.path === `lib/demos/${slug}-demo.tsx`);
    if (!demoFile) throw new Error(`Missing demo file for interior/${slug}`);
    const exportMatch = demoFile.content.match(/export function (\w+)/);
    const demoExport = exportMatch ? exportMatch[1] : pascalDemoName(slug);

    writeOut(
      dir,
      `mounts/${slug}.tsx`,
      `import { ${demoExport} } from "../lib/demos/${slug}-demo";

export default function Mount() {
  return <${demoExport} />;
}
`,
    );
    mountCount++;
  }
  console.log(`generated interior stage: ${mountCount} mounts`);
}

/* ============================================================================
 * 3. FLUID (useFluid) STAGE (32 items)
 * ============================================================================ */
const FLUID_STAGE_CSS = `:root {
  --fluid-accent: #1d4ed8;
  --fluid-on-accent: #ffffff;
  --fluid-surface: #ffffff;
  --fluid-surface-2: #eef2ff;
  --fluid-text: #11100f;
  --fluid-text-2: #52525b;
  --fluid-border: rgba(17, 16, 15, 0.12);
  --fluid-focus: #1d4ed8;
  --fluid-radius: 14px;
  --fluid-scrim: rgba(10, 12, 20, 0.45);
  --fluid-splash-height: 360px;
  --fluid-font: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

html, body, #root {
  margin: 0;
  width: 100%;
  min-height: 100%;
  background: var(--fluid-surface-2);
  color: var(--fluid-text);
  font-family: var(--fluid-font);
  -webkit-font-smoothing: antialiased;
}

.fluid-stage-shell {
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px 20px;
  background:
    radial-gradient(65% 60% at 14% 8%, rgba(255, 255, 255, 0.85), transparent 68%),
    radial-gradient(60% 60% at 92% 94%, rgba(111, 196, 253, 0.25), transparent 68%),
    var(--fluid-surface-2);
}

.fluid-stage-inner {
  width: 100%;
  max-width: 640px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.fluid-stage-inner--wide {
  max-width: 820px;
}

.stage-error {
  margin: 0;
  padding: 24px;
  font: 14px/1.6 ui-sans-serif, sans-serif;
  color: #1f2937;
}
`;

const FLUID_STAGE_TSX = `import { Component, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./tokens.css";
import "./stage.css";
import { brands } from "./registry/brands";
import { DemoProvider } from "./registry/demo-context";

const loaders = import.meta.glob("./mounts/*.tsx");
const WIDE = new Set(["dashboard", "spring-calendar", "rank-list", "splash-choice", "splash-shapes", "splash-dots"]);

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <p className="stage-error" data-fluidui="error">Preview error: {this.state.error.message}</p>;
    }
    return this.props.children;
  }
}

function setupFit(fit: boolean) {
  if (!fit) return;
  const style = document.createElement("style");
  style.textContent = "html,body,#root{overflow:hidden!important;height:100%!important;scrollbar-width:none!important}.fluid-stage-shell{min-height:100vh!important;padding:12px!important}";
  document.head.appendChild(style);
  const rescale = () => {
    const body = document.body;
    const inner = document.querySelector<HTMLElement>(".fluid-stage-inner");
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
    createRoot(rootEl).render(<p className="stage-error" data-fluidui="error">Preview not found: {name || "unnamed"}</p>);
    return;
  }
  try {
    const mod = (await load()) as { default: () => ReactNode };
    const Mount = mod.default;
    const brand = brands[0];
    createRoot(rootEl).render(
      <Boundary>
        <DemoProvider value={{ name: brand.name, logo: brand.logo, play: true, auto: true }}>
          <div className="fluid-stage-shell" data-fluidui="ok">
            <div className={WIDE.has(name) ? "fluid-stage-inner fluid-stage-inner--wide" : "fluid-stage-inner"}>
              <Mount />
            </div>
          </div>
        </DemoProvider>
      </Boundary>,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    createRoot(rootEl).render(<p className="stage-error" data-fluidui="error">Preview error: {message}</p>);
  }
}

void boot();
`;

function rewriteFluidImports(rel, content) {
  if (!/\.(ts|tsx)$/.test(rel)) return content;
  // Determine relative path back to fluidui-src/motion/
  const depth = rel.split("/").length - 1;
  const prefix = depth === 0 ? "./motion/" : "../".repeat(depth) + "motion/";
  return content
    .replace(/from\s+(["'])@usefluid\/motion\/react\1/g, `from $1${prefix}react$1`)
    .replace(/from\s+(["'])@usefluid\/motion\1/g, `from $1${prefix}index$1`);
}

function generateFluidUI() {
  const dir = join(root, "fluidui-src");
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(root, "fluidui-stage.html"), stageHtml("fluidui", "Fluid 预览舞台"));
  writeOut(dir, "stage.css", FLUID_STAGE_CSS);
  writeOut(dir, "stage.tsx", FLUID_STAGE_TSX);

  const fItems = items.filter((i) => i.sourceId === "fluidui");
  let mountCount = 0;

  for (const item of fItems) {
    const slug = item.id.slice("fluidui-".length);
    for (const file of item.files || []) {
      if (file.path === "apps/site/app/tokens.css") {
        writeOut(dir, "tokens.css", file.content);
      } else if (file.path.startsWith("packages/motion/src/")) {
        const sub = file.path.slice("packages/motion/src/".length);
        // Remove .ts extensions on local imports for TS/Vite cleanliness if needed (already valid with allowImportingTsExtensions or Vite)
        writeOut(dir, `motion/${sub}`, file.content);
      } else if (file.path.startsWith("registry/")) {
        const rewritten = rewriteFluidImports(file.path, file.content);
        writeOut(dir, file.path, rewritten);
      }
    }

    writeOut(
      dir,
      `mounts/${slug}.tsx`,
      `import Demo from "../registry/${slug}/demo";

export default function Mount() {
  return <Demo />;
}
`,
    );
    mountCount++;
  }
  console.log(`generated fluidui stage: ${mountCount} mounts`);
}

generateThreeUI();
generateInterior();
generateFluidUI();
