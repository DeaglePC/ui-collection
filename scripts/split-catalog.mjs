import { localizeTitle, refineMetadata } from "./locales/metadata.mjs";
import { generatePreviewPages } from "./locales/preview-pages.mjs";
import { localizedExamples, noticeInEnglish, promptInEnglish } from "./locales/payload.mjs";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const rawItems = JSON.parse(readFileSync(join(root, "src/data/items.json"), "utf8"));

const outDir = join(root, "src/data/generated");
const classicDir = join(outDir, "classic");
const publicPayloadDir = join(root, "public/payloads");

rmSync(outDir, { recursive: true, force: true });
rmSync(publicPayloadDir, { recursive: true, force: true });
mkdirSync(classicDir, { recursive: true });
mkdirSync(publicPayloadDir, { recursive: true });

const STAGE_SOURCES = [
  "nsui",
  "cybr",
  "furin",
  "affect",
  "eased",
  "keyframery",
  "asciicn",
  "republic",
  "arc",
  "peel",
  "mekai",
  "crucible",
  "cuekit",
  "voiceorbs",
  "liquidglass",
  "spimi",
  "shadercn",
  "islandcn",
  "fabrickit",
  "synthkit",
  "gallium",
  "clackables",
  "wizardcn",
  "threeui",
  "interior",
  "fluidui",
  "sakugavfx",
  "liquidesign",
  "wobnimo",
  "jellyui",
  "plopui",
  "monohud",
  "auraclash",
  "mose",
  "firstpouf",
  "spec01",
  "skinsui",
  "tweenui",
];

// Detect actual generated stage mounts on disk so zero broken stage links exist.
function stageSourceFor(item) {
  if (item.kind === "link" || item.preview === "none") return "";
  if (item.preview === "iframe" || item.preview === "react") return "";
  if (!STAGE_SOURCES.includes(item.sourceId)) return "";
  if ((item.tags || []).includes("仅源码") || item.id === "cybr-use-reduced-motion") return "";
  const prefix = `${item.sourceId}-`;
  const slug = item.id.startsWith(prefix) ? item.id.slice(prefix.length) : item.id;
  if (!slug) return "";
  const mountPath = join(root, `${item.sourceId}-src`, "mounts", `${slug}.tsx`);
  if (!existsSync(mountPath)) return "";
  const mountText = readFileSync(mountPath, "utf8");
  if (mountText.includes("没有可渲染的组件导出")) return "";
  return item.sourceId;
}

const PREVIEW_INDEX = { iframe: 0, react: 1, code: 2, none: 3 };

const SOURCE_ORDER = [
  "foundry44",
  "radiant",
  "voiceorbs",
  "lucian",
  "mekai",
  "libraries",
  "thinkingorbs",
  "dots",
  "crucible",
  "cuekit",
  "peel",
  "liquidglass",
  "spimi",
  "shadercn",
  "islandcn",
  "fabrickit",
  "synthkit",
  "gallium",
  "clackables",
  "wizardcn",
  "threeui",
  "interior",
  "fluidui",
  "sakugavfx",
  "liquidesign",
  "wobnimo",
  "jellyui",
  "plopui",
  "monohud",
  "auraclash",
  "mose",
  "firstpouf",
  "spec01",
  "skinsui",
  "tweenui",
  "republic",
  "arc",
  "cybr",
  "furin",
  "eased",
  "keyframery",
  "affect",
  "asciicn",
  "shaders",
  "nsui",
  "ndekoui",
  "uibrik",
  "ditherui",
  "motionprompts",
  "scrolltide",
  "soraui",
  "clayzo",
];

const collator = new Intl.Collator("zh-CN");

function sourceRank(id) {
  const idx = SOURCE_ORDER.indexOf(id);
  return idx === -1 ? 99 : idx;
}

// Pre-compute stage availability & sort once at build time (0ms runtime sort!)
const enriched = rawItems.map((item) => {
  const stageSrc = stageSourceFor(item);
  localizeTitle(item);
  const preview = generatePreviewPages(root, item);
  refineMetadata(item, preview);
  return { item, stageSrc, preview };
});

function previewRank({ item, stageSrc }) {
  if (item.preview === "iframe" || item.preview === "react") {
    // Keep non-heavy fast live previews ahead of heavy shaders so first page pops instantly
    return item.sourceId === "shaders" ? 1 : 0;
  }
  if (stageSrc) return 2;
  if (item.preview === "code") return 3;
  return 4;
}

// A cross-section of the collection, all live. Keep featured IDs in the
// initial slice as well, so the spotlight and cards don't jump on hydration.
const picks = new Map([
  "lucian-001", "radiant-event-horizon", "lucian-021",
  "lucian-100", "radiant-silk-cascade", "foundry-text-scramble",
  "lucian-116", "lucian-055", "foundry-clip-reveal",
  "radiant-aurora-curtain", "thinkingorbs-orb", "foundry-spotlight-card",
].map((id, index) => [id, index]));

enriched.sort((a, b) => {
  const featured = (picks.get(a.item.id) ?? picks.size) - (picks.get(b.item.id) ?? picks.size);
  if (featured) return featured;
  const pr = previewRank(a) - previewRank(b);
  if (pr) return pr;
  const sr = sourceRank(a.item.sourceId) - sourceRank(b.item.sourceId);
  if (sr) return sr;
  return collator.compare(a.item.nameZh || "", b.item.nameZh || "");
});

const profiles = [];
const profileMap = new Map();
const cats = [];
const catMap = new Map();
const stages = [];
const stageMap = new Map();

function internProfile(item) {
  const key = [
    item.sourceId || "",
    item.sourceName || "",
    item.sourceUrl || "",
    item.author || "",
    item.repo || "",
    item.license || "",
    item.licenseUrl || "",
    item.copyright || "",
  ].join("\u0001");
  let idx = profileMap.get(key);
  if (idx === undefined) {
    idx = profiles.length;
    profileMap.set(key, idx);
    profiles.push([
      item.sourceId || "",
      item.sourceName || "",
      item.sourceUrl || "",
      item.author || "",
      item.repo || "",
      item.license || "",
      item.licenseUrl || "",
      item.copyright || "",
    ]);
  }
  return idx;
}

function internCat(cat) {
  let idx = catMap.get(cat);
  if (idx === undefined) {
    idx = cats.length;
    catMap.set(cat, idx);
    cats.push(cat);
  }
  return idx;
}

function internStage(src) {
  if (!src) return -1;
  let idx = stageMap.get(src);
  if (idx === undefined) {
    idx = stages.length;
    stageMap.set(src, idx);
    stages.push(src);
  }
  return idx;
}

const rows = [];
let codeCount = 0;
let linkCount = 0;
let liveCount = 0;
const sourceCounts = {};
const sourceCodeCounts = {};
const sourceLinkCounts = {};
const sourceNameMap = new Map();
const categoryCounts = {};
const licenseSet = new Set();

for (const { item, stageSrc, preview } of enriched) {
  const files = item.files || [];
  const prompt = String(item.prompt || "");
  const hasPrompt = Boolean(prompt.trim());
  const isLink = item.kind === "link";

  if (isLink) linkCount++;
  else codeCount++;

  if (item.preview === "iframe" || item.preview === "react" || Boolean(stageSrc)) {
    liveCount++;
  }

  sourceCounts[item.sourceId] = (sourceCounts[item.sourceId] || 0) + 1;
  if (isLink) sourceLinkCounts[item.sourceId] = (sourceLinkCounts[item.sourceId] || 0) + 1;
  else sourceCodeCounts[item.sourceId] = (sourceCodeCounts[item.sourceId] || 0) + 1;
  if (!sourceNameMap.has(item.sourceId)) sourceNameMap.set(item.sourceId, item.sourceName);
  categoryCounts[item.category] = (categoryCounts[item.category] || 0) + 1;
  licenseSet.add(item.license);

  const flags = (isLink ? 1 : 0) | (hasPrompt ? 2 : 0) | (item.heavy ? 4 : 0);
  const pIdx = internProfile(item);
  const cIdx = internCat(item.category);
  const sIdx = internStage(stageSrc);

  rows.push([
    item.id,
    item.name || "",
    item.nameZh || "",
    pIdx,
    cIdx,
    item.description || "",
    flags,
    PREVIEW_INDEX[item.preview] ?? 2,
    item.iframeSrc || "",
    item.reactPreview || "",
    item.iframeHeight || 0,
    (item.tags || []).join("|"),
    files.length,
    sIdx,
    ...(item.descriptionEn ? [item.descriptionEn] : []),
  ]);

  const payload = {
    promptEn: promptInEnglish(item, preview),
    promptZh: preview?.zh ? `${prompt.split("--- 代码开始")[0]}--- 组件代码（中文示例，MIT License） ---\n${preview.zh}` : undefined,
    noticeEn: noticeInEnglish(item),
    hintEn: preview?.hint,
    examples: localizedExamples(item, preview),
    files,
    prompt,
    originalUrl: item.originalUrl || "",
    install: item.install || "",
    notice: item.notice || "",
  };
  for (const text of [payload.promptEn ?? prompt, payload.noticeEn ?? payload.notice, payload.hintEn]) {
    if (/[\p{Script=Han}\p{Script=Hangul}]/u.test(text)) throw new Error(`Missing English payload for ${item.id}`);
  }
  const json = JSON.stringify(payload);
  writeFileSync(join(publicPayloadDir, `${item.id}.json`), json);
  writeFileSync(
    join(classicDir, `${item.id}.js`),
    `window.__YJ=window.__YJ||{};window.__YJ[${JSON.stringify(item.id)}]=${json};\n`,
  );
}

const sourceOptions = Array.from(sourceNameMap.entries())
  .map(([id, name]) => ({ id, name, count: sourceCounts[id] || 0 }))
  .sort((a, b) => sourceRank(a.id) - sourceRank(b.id));

const stats = {
  total: rows.length,
  codeCount,
  linkCount,
  liveCount,
  sourceCount: sourceNameMap.size,
  sourceCounts,
  sourceCodeCounts,
  sourceLinkCounts,
  categoryCounts,
  sourceOptions,
  licenseOptions: Array.from(licenseSet).sort(),
};

const fullCatalog = { profiles, cats, stages, rows, stats };
const fullJson = JSON.stringify(fullCatalog);

const INITIAL_SLICE = 24;
const initialCatalog = {
  profiles,
  cats,
  stages,
  rows: rows.slice(0, INITIAL_SLICE),
  stats,
};
const initialJson = JSON.stringify(initialCatalog);

writeFileSync(join(outDir, "meta-initial.json"), initialJson);
writeFileSync(join(outDir, "meta-compact.json"), fullJson);
writeFileSync(join(root, "public/catalog.json"), fullJson);

console.log(
  `split catalog: ${rows.length} items (${liveCount} live/staged), initial ${(Buffer.byteLength(initialJson) / 1024).toFixed(1)} KiB, full compact ${(Buffer.byteLength(fullJson) / 1024).toFixed(1)} KiB`,
);
