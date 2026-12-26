/**
 * Add 3 new 100% free MIT UI component / shader registries to src/data/items.json:
 *   1. Liquid Glass UI (22 interactive WebGL2 liquid-glass components)
 *   2. SPIMI UI (52 interactive/3D/motion/shader components with upstream demos)
 *   3. shadercn (33 WebGPU shader orbs orb-01..orb-33 + shared MIT orb core runtime)
 *
 * Usage:
 *   FETCH_DIR=/tmp/yuanji-fetch node scripts/add-3-sources.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const fetchDir = process.env.FETCH_DIR || "/tmp/yuanji-fetch";

function langOf(path) {
  if (path.endsWith(".tsx")) return "tsx";
  if (path.endsWith(".ts")) return "ts";
  if (path.endsWith(".css")) return "css";
  if (path.endsWith(".json")) return "json";
  return "text";
}

function makeFile(path, content) {
  return { path, language: langOf(path), content };
}

/* =========================== 1. LIQUID GLASS UI =========================== */
const LG_CATEGORY = {
  button: "按钮",
  "action-button": "按钮",
  "button-group": "按钮",
  "slide-to-confirm": "按钮",
  sweep: "按钮",
  tabs: "导航",
  "tab-bar": "导航",
  "dropdown-menu": "导航",
  menu: "导航",
  badge: "卡片",
  card: "卡片",
  popover: "卡片",
  dialog: "卡片",
  accordion: "卡片",
  toast: "卡片",
  slider: "表单",
  switch: "表单",
  checkbox: "表单",
  select: "表单",
  search: "表单",
  input: "表单",
  "date-reel": "表单",
};

const LG_DEMO_MAP = {
  button: "glass-button-clear.tsx",
  "action-button": "glass-action-button-basic.tsx",
  tabs: "glass-tabs-basic.tsx",
  "tab-bar": "glass-tab-bar-basic.tsx",
  badge: "glass-badge-basic.tsx",
  "slide-to-confirm": "glass-slide-to-confirm-compact.tsx",
  card: "glass-card-basic.tsx",
  "button-group": "glass-button-group-basic.tsx",
  slider: "range-slider.tsx",
  switch: "switch.tsx",
  checkbox: "checkbox.tsx",
  select: "glass-select-basic.tsx",
  "dropdown-menu": "glass-dropdown-menu-basic.tsx",
  popover: "glass-popover-basic.tsx",
  menu: "glass-menu-basic.tsx",
  search: "glass-search-basic.tsx",
  input: "glass-input-basic.tsx",
  dialog: "glass-dialog-inline.tsx",
  accordion: "glass-accordion-basic.tsx",
  toast: "glass-toast-basic.tsx",
  "date-reel": "glass-date-reel-basic.tsx",
  sweep: "glass-sweep-basic.tsx",
};

const LG_HEIGHT = {
  card: 520,
  dialog: 520,
  accordion: 520,
  "date-reel": 540,
  menu: 520,
  select: 500,
  "dropdown-menu": 500,
  popover: 500,
  toast: 520,
  sweep: 520,
};

function buildLiquidGlass() {
  const reg = JSON.parse(readFileSync(join(fetchDir, "liquidglass-registry.json"), "utf8"));
  const slugs = reg.items.map((it) => it.name).filter((name) => name !== "liquid-glass");
  if (slugs.length !== 22) throw new Error(`Expected 22 Liquid Glass items, found ${slugs.length}`);

  const repoDir = join(fetchDir, "repos/liquid-glass");
  const out = [];

  for (const slug of slugs) {
    const payload = JSON.parse(readFileSync(join(fetchDir, "reg-liquidglass", `${slug}.json`), "utf8"));
    const files = (payload.files || []).map((f) => {
      if (!f.content) throw new Error(`liquidglass/${slug} missing content for ${f.path}`);
      return makeFile(f.target || f.path, f.content);
    });

    const demoFile = LG_DEMO_MAP[slug];
    if (!demoFile) throw new Error(`Missing demo map for liquidglass/${slug}`);
    const demoContent = readFileSync(join(repoDir, "src/docs/demos", demoFile), "utf8");
    files.push(makeFile(`demos/${demoFile}`, demoContent));

    const title = payload.title || slug;
    const desc = (payload.description || "").trim();
    const deps = (payload.dependencies || []).join(", ");
    const pageUrl = `https://liquidglass.onemorethink.dev/docs/${slug}`;

    out.push({
      id: `liquidglass-${slug}`,
      name: title,
      nameZh: title,
      sourceId: "liquidglass",
      sourceName: "Liquid Glass UI",
      sourceUrl: "https://liquidglass.onemorethink.dev/",
      originalUrl: pageUrl,
      author: "Bilal Abdullah Gürşen",
      repo: "https://github.com/bilalgursen/liquid-glass",
      license: "MIT",
      licenseUrl: "https://github.com/bilalgursen/liquid-glass/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 Bilal Abdullah Gürşen",
      category: LG_CATEGORY[slug] || "卡片",
      tags: ["Liquid Glass UI", "WebGL2", "MIT", slug],
      description: `Liquid Glass UI「${title}」。${desc}`.trim(),
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight: LG_HEIGHT[slug] || 460,
      heavy: true,
      files,
      prompt: "",
      install: `npx shadcn@latest add https://liquidglass.onemorethink.dev/r/${slug}.json`,
      notice: [
        "MIT，Copyright (c) 2026 Bilal Abdullah Gürşen。",
        `原页 ${pageUrl}。`,
        "仓库 https://github.com/bilalgursen/liquid-glass。",
        `注册表 https://liquidglass.onemorethink.dev/r/${slug}.json（整包安装可用 /r/liquid-glass.json）。`,
        deps ? `上游声明的依赖：${deps}。` : "上游无额外第三方依赖。",
        "含 WebGL2 折射引擎与上游演示文件。",
      ].join(""),
    });
  }
  return out;
}

/* =========================== 2. SPIMI UI =========================== */
const SPIMI_CAT_MAP = {
  characters: "AI 界面组件",
  backgrounds: "背景/Shader",
  text: "文字动效",
  loaders: "加载动画",
  "3d": "卡片",
  data: "数据图表",
  navigation: "导航",
  inputs: "表单",
  interaction: "卡片",
  cursor: "背景/Shader",
};

const SPIMI_CAT_OVERRIDE = {
  "chat-thread": "AI 界面组件",
  "liquid-orb": "语音/光球",
  "formation-scroll": "滚动动效",
  "depth-tunnel": "滚动动效",
  "ink-path": "滚动动效",
};

const SPIMI_HEAVY = new Set([
  "blob-buddy",
  "caustic-pool",
  "contour-field",
  "depth-field",
  "depth-tunnel",
  "edge-lens",
  "fur-plush",
  "glass-canvas",
  "glass-drum",
  "glass-type",
  "grass-field",
  "halftone-drift",
  "helix-gallery",
  "liquid-orb",
  "metal-flow",
  "ring-gallery",
  "route-globe",
  "sphere-gallery",
  "submerged",
  "turing-bloom",
  "wall-gallery",
  "xray-lens",
]);

function buildSpimi() {
  const reg = JSON.parse(readFileSync(join(fetchDir, "spimi-registry.json"), "utf8"));
  const items = reg.items || [];
  if (items.length !== 52) throw new Error(`Expected 52 SPIMI items, found ${items.length}`);

  const repoDir = join(fetchDir, "repos/spimi-ui");
  const out = [];

  for (const entry of items) {
    const slug = entry.name;
    const payload = JSON.parse(readFileSync(join(fetchDir, "reg-spimi", `${slug}.json`), "utf8"));
    const files = (payload.files || []).map((f) => {
      if (!f.content) throw new Error(`spimi/${slug} missing content for ${f.path}`);
      return makeFile(f.target || f.path, f.content);
    });

    const demoPath = join(repoDir, "registry", slug, "demo.tsx");
    const demoContent = readFileSync(demoPath, "utf8");
    files.push(makeFile(`components/spimi/${slug}/demo.tsx`, demoContent));

    const upCat = (entry.categories || [])[0] || "interaction";
    const category = SPIMI_CAT_OVERRIDE[slug] || SPIMI_CAT_MAP[upCat] || "卡片";
    const title = payload.title || entry.title || slug;
    const desc = (payload.description || entry.description || "").trim();
    const deps = (payload.dependencies || []).join(", ");
    const pageUrl = payload.docs || `https://ui.spimi.me/components/${slug}`;

    out.push({
      id: `spimi-${slug}`,
      name: title,
      nameZh: title,
      sourceId: "spimi",
      sourceName: "SPIMI UI",
      sourceUrl: "https://ui.spimi.me/",
      originalUrl: pageUrl,
      author: "Spimi",
      repo: "https://github.com/spimi1/spimi-ui",
      license: "MIT",
      licenseUrl: "https://github.com/spimi1/spimi-ui/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 Spimi",
      category,
      tags: ["SPIMI UI", "MIT", upCat, slug].filter((v, i, a) => v && a.indexOf(v) === i),
      description: `SPIMI UI「${title}」。${desc}`.trim(),
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight: 540,
      heavy: SPIMI_HEAVY.has(slug),
      files,
      prompt: "",
      install: `npx shadcn@latest add https://ui.spimi.me/r/${slug}.json`,
      notice: [
        "MIT，Copyright (c) 2026 Spimi。",
        `原页 ${pageUrl}。`,
        "仓库 https://github.com/spimi1/spimi-ui。",
        `注册表 https://ui.spimi.me/r/${slug}.json。`,
        deps ? `上游声明的依赖：${deps}。` : "上游无额外第三方依赖。",
        "条目同时附上上游 demo.tsx 以便直接预览与运行。",
      ].join(""),
    });
  }
  return out;
}

/* =========================== 3. SHADERCN =========================== */
function parseShadercnCredits(creditsPath) {
  const txt = readFileSync(creditsPath, "utf8");
  const map = {};
  for (const m of txt.matchAll(/\|\s*`(orb-\d+)`\s*\|\s*([^|]+?)\s*\|/g)) {
    map[m[1]] = m[2].trim();
  }
  return map;
}

function buildShadercn() {
  const repoDir = join(fetchDir, "repos/shadercn");
  const reg = JSON.parse(readFileSync(join(fetchDir, "shadercn-registry.json"), "utf8"));
  const creditsMap = parseShadercnCredits(join(repoDir, "CREDITS.md"));

  const corePayload = JSON.parse(readFileSync(join(repoDir, "public/r/orb.json"), "utf8"));
  const coreFiles = (corePayload.files || []).map((f) => makeFile(f.target || f.path, f.content));

  const orbEntries = (reg.items || []).filter((it) => /^orb-\d+$/.test(it.name));
  if (orbEntries.length !== 33) throw new Error(`Expected 33 shadercn orbs, found ${orbEntries.length}`);

  const out = [];
  for (const entry of orbEntries) {
    const slug = entry.name;
    const payload = JSON.parse(readFileSync(join(repoDir, "public/r", `${slug}.json`), "utf8"));
    const orbFiles = (payload.files || []).map((f) => {
      if (!f.content) throw new Error(`shadercn/${slug} missing content for ${f.path}`);
      return makeFile(f.target || f.path, f.content);
    });
    // Append shared MIT core orb runtime files so every item is 100% self-contained
    const files = [...orbFiles, ...coreFiles];

    const poetic = creditsMap[slug] || "";
    const codeTitle = payload.title || slug.toUpperCase();
    const displayTitle = poetic ? `${codeTitle} · ${poetic}` : codeTitle;
    const desc = (payload.description || entry.description || "").trim();
    const pageUrl = `https://www.shadercn.run/orbs/${slug}`;

    out.push({
      id: `shadercn-${slug}`,
      name: displayTitle,
      nameZh: displayTitle,
      sourceId: "shadercn",
      sourceName: "shadercn",
      sourceUrl: "https://www.shadercn.run/",
      originalUrl: pageUrl,
      author: "Shadcn Labs (shaders ported from @XorDev with permission)",
      repo: "https://github.com/shadcn-labs/shadercn",
      license: "MIT",
      licenseUrl: "https://github.com/shadcn-labs/shadercn/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 Shadcn Labs",
      category: "着色器/WebGPU",
      tags: ["shadercn", "WebGPU", "TypeGPU", "Orb", "MIT", "XorDev", slug, poetic].filter(Boolean),
      description: `shadercn「${displayTitle}」。${desc}`.trim(),
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight: 500,
      heavy: true,
      files,
      prompt: "",
      install: `npx shadcn@latest add https://www.shadercn.run/r/${slug}.json`,
      notice: [
        "仓库与运行时为 MIT，Copyright (c) 2026 Shadcn Labs。",
        "着色器源码基于 @XorDev 原作并获作者授权移植（各 gpu.ts 文件头已完整保留 XorDev 署名与非商业使用声明）。",
        `原页 ${pageUrl}。`,
        "仓库 https://github.com/shadcn-labs/shadercn。",
        `注册表 https://www.shadercn.run/r/${slug}.json（依赖核心运行时 /r/orb.json，已随本条目一并附上）。`,
        "上游依赖：vgpu、typegpu（需 unplugin-typegpu 编译 'use gpu' 着色器）。",
      ].join(""),
    });
  }
  return out;
}

const lgItems = buildLiquidGlass();
const spimiItems = buildSpimi();
const scItems = buildShadercn();
const additions = [...lgItems, ...spimiItems, ...scItems];

const itemsPath = join(root, "src/data/items.json");
const raw = readFileSync(itemsPath, "utf8");
const existing = JSON.parse(raw);

const NEW_SOURCES = new Set(["liquidglass", "spimi", "shadercn"]);
const filtered = existing.filter((it) => !NEW_SOURCES.has(it.sourceId));
const existingIds = new Set(filtered.map((it) => it.id));
for (const it of additions) {
  if (existingIds.has(it.id)) throw new Error(`Duplicate ID detected: ${it.id}`);
  existingIds.add(it.id);
}

const merged = [...filtered, ...additions];
writeFileSync(itemsPath, JSON.stringify(merged, null, 2) + "\n");

console.log(
  `Added: liquidglass=${lgItems.length}, spimi=${spimiItems.length}, shadercn=${scItems.length} (total +${additions.length})`,
);
console.log(`Catalog total: ${merged.length} (was ${filtered.length})`);
