/**
 * Add 3 verified 100% free MIT UI component libraries to src/data/items.json:
 *   1. Jelly UI (36 interactive soft-body physics Web Components + shared src/core/, element/, anchor/, theme/, icons/)
 *   2. PlopUI   (33 free MIT components & blocks from the 34-entry registry; plop-setup bundled into provider + @plop-ui/react & @plop-ui/tokens)
 *   3. Monohud  (38 sci-fi HUD & cockpit React components built on Base UI + shared @monohud/fx, @monohud/css & @monohud/tokens)
 *
 * Usage:
 *   FETCH_DIR=/path/to/scratch node scripts/add-dec31-sources.mjs
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const fetchDir = process.env.FETCH_DIR || "/tmp/yuanji-fetch-dec31";

function langOf(filePath) {
  if (filePath.endsWith(".tsx")) return "tsx";
  if (filePath.endsWith(".ts")) return "ts";
  if (filePath.endsWith(".jsx")) return "jsx";
  if (filePath.endsWith(".js")) return "js";
  if (filePath.endsWith(".css")) return "css";
  if (filePath.endsWith(".html")) return "html";
  if (filePath.endsWith(".svg")) return "svg";
  if (filePath.endsWith(".json")) return "json";
  if (filePath.endsWith(".md")) return "markdown";
  return "text";
}

function makeFile(filePath, content) {
  return { path: filePath, language: langOf(filePath), content };
}

function walkFiles(dir, rel = "") {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const nextRel = rel ? `${rel}/${entry.name}` : entry.name;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full, nextRel));
    else out.push(nextRel);
  }
  return out.sort();
}

function isSourceFile(relPath) {
  if (/\.(test|spec|stories)\.[jt]sx?$/.test(relPath)) return false;
  if (relPath.endsWith(".d.ts")) return false;
  return /\.(tsx?|jsx?|css|svg|html)$/.test(relPath);
}

/* =========================== 1. JELLY UI (36) =========================== */
const JELLY_ORDER = [
  "theme",
  "button",
  "icon-button",
  "input",
  "textarea",
  "checkbox",
  "radio",
  "radio-group",
  "switch",
  "slider",
  "range",
  "select",
  "segmented",
  "otp",
  "label",
  "alert",
  "badge",
  "progress",
  "spinner",
  "skeleton",
  "toast",
  "card",
  "chip",
  "kbd",
  "divider",
  "collapsible",
  "accordion",
  "tabs",
  "breadcrumbs",
  "pagination",
  "resizable",
  "tooltip",
  "popover",
  "menu",
  "dialog",
  "drawer",
];

const JELLY_META = {
  "theme": ["Jelly Theme", "软体主题容器", "卡片", "作用域级果冻主题包装器，统一控制明暗模式与主题强调色并驱动所有子控件软体表面配色。", "Scoped theme wrapper controlling light/dark mode and accent color across all nested Jelly UI soft-body controls."],
  "button": ["Jelly Button", "果冻胶囊按钮", "按钮", "内置 Canvas 软体膜物理模拟的胶囊/圆角按钮，按压挤压变形、松手弹性回弹并原生参与表单提交。", "Capsule or squircle button backed by a live soft-body membrane canvas that squashes on press and rebounds natively."],
  "icon-button": ["Jelly Icon Button", "果冻图标按钮", "按钮", "紧凑圆形或圆角方形软体图标按钮，支持按压形变、七套配色变体与完整无障碍名称。", "Compact square or circular soft-body icon button with tactile membrane squish, 7 color variants, and accessible labels."],
  "input": ["Jelly Input", "果冻文本输入框", "表单", "表面随聚焦与输入轻柔律动的软体单行输入框，支持文本、邮箱与密码模式及表单关联。", "Soft-body single-line text input whose membrane responds subtly to focus and interaction with full form association."],
  "textarea": ["Jelly Textarea", "果冻多行文本域", "表单", "具备柔和果冻边界与多行自适应高度的触感文本域，兼顾原生编辑体验与软体弹性视觉。", "Tactile multi-line textarea wrapped in a springy soft-body surface supporting native editing, rows, and form states."],
  "checkbox": ["Jelly Checkbox", "果冻勾选复选框", "表单", "勾选切换时整体果冻块弹跳缩放并呈现不确定三态的零依赖 Web Component 复选框。", "Zero-dependency soft-body checkbox that squishes and bounces on toggle with full indeterminate state support."],
  "radio": ["Jelly Radio", "果冻单选按钮", "表单", "圆润弹性软体单选圆点控件，选中刹那伴随果冻膜回弹与语义化配色填充。", "Rounded soft-body radio button that springs into its checked state with tactile membrane bounce."],
  "radio-group": ["Jelly Radio Group", "果冻单选组", "表单", "协调多枚果冻单选按钮横向或纵向排布、支持方向键漫游的无障碍单选组容器。", "Accessible radio group coordinating horizontal or vertical Jelly radios with full arrow-key navigation."],
  "switch": ["Jelly Switch", "果冻拨动开关", "表单", "拨动瞬间滑块拉扯轨道软体膜并弹性回位的拟真果冻切换开关。", "Soft-body toggle switch whose thumb stretches and rebounds across the membrane track on every flip."],
  "slider": ["Jelly Slider", "果冻单值滑块", "表单", "拖动滑块沿软体轨道实时产生弹性波纹与阻尼回弹的单值范围滑块。", "Single-value range slider whose soft-body track and thumb flex dynamically as you drag."],
  "range": ["Jelly Range", "果冻双端区间滑块", "表单", "双滑块独立拖拽并实时牵引区间软体膜形变的零依赖区间范围选择器。", "Dual-thumb interval slider flexing a continuous soft-body fill membrane between low and high bounds."],
  "select": ["Jelly Select", "果冻下拉选择器", "表单", "融合软体触发钮、浮动锚点定位与 jelly-option 选项列表的弹性下拉选择控件。", "Soft-body select control combining a squishy trigger, anchored popup positioning, and jelly-option items."],
  "segmented": ["Jelly Segmented", "果冻分段切换栏", "导航", "内置可滑动果冻胶囊指示器与 jelly-segment 选项项的弹性分段控制条。", "Segmented control featuring a sliding soft-body pill indicator across jelly-segment choices."],
  "otp": ["Jelly OTP", "果冻验证码输入框", "表单", "每位字符槽位独立响应按键与粘贴弹跳反馈的分格一次性验证码软体输入器。", "Segmented one-time passcode input where every digit cell bounces with soft-body physics on entry or paste."],
  "label": ["Jelly Label", "果冻表单标签", "表单", "配套软体表单控件的排版标签组件，支持必填星标与三档尺寸密度。", "Typographic form label companion supporting required indicators and matching Jelly size scales."],
  "alert": ["Jelly Alert", "果冻状态警示条", "卡片", "支持信息、成功、警告、危险四类语义色与可关闭动效的软体提示横幅。", "Soft-body alert banner supporting info, success, warning, and danger tones with dismissible motion."],
  "badge": ["Jelly Badge", "果冻微章计数标", "卡片", "数值变化或悬停触碰时弹性抖动的药丸/方形软体徽章，支持描边与实时脉冲态。", "Pill or square soft-body badge that wobbles on touch or updates with outline and live pulse modes."],
  "progress": ["Jelly Progress", "果冻软体进度条", "加载动画", "弹性凝胶填充随进度起伏律动、支持确定百分比与不定循环态的进度指示条。", "Soft-body progress bar with buoyant fill physics supporting determinate values and indeterminate motion."],
  "spinner": ["Jelly Spinner", "果冻变形加载球", "加载动画", "提供有机液滴团（blob）与弹跳点阵（dots）两种软体物理循环的轻量加载指示器。", "Lightweight soft-body loading spinner offering organic blob morphing and bouncing dot animations."],
  "skeleton": ["Jelly Skeleton", "果冻微动骨架屏", "加载动画", "支持单行、矩形卡片与圆形头像三种占位轮廓的柔和呼吸感骨架加载组件。", "Breathing soft-body skeleton placeholder supporting line, rectangle, and circle shimmer shapes."],
  "toast": ["Jelly Toaster", "果冻堆叠轻提示", "卡片", "由 jellyToast() 函数式 API 驱动、从顶部或底部弹性弹入并支持四态语义的通知轨道。", "Programmatic toast stack driven by jellyToast() with springy soft-body entrance across four semantic tones."],
  "card": ["Jelly Card", "果冻弹性卡片容器", "卡片", "文字保持清晰稳定而底层软体膜在按压或点击时轻柔凹陷回弹的内容承载卡片。", "Content card whose soft-body membrane squishes beneath steady, crisp foreground typography."],
  "chip": ["Jelly Chip", "果冻可选标签芯片", "按钮", "兼具可选切换、删除关闭与七色填充变体的触感果冻芯片组件。", "Interactive soft-body chip supporting selectable toggles, removable close buttons, and 7 color variants."],
  "kbd": ["Jelly Kbd", "果冻实体按键帽", "游戏 UI", "绑定真实物理键盘键位并在按下键盘时同步软体下沉回弹的拟真键帽指示器。", "Tactile soft-body keycap that physically depresses whenever its bound keyboard key is held down."],
  "divider": ["Jelly Divider", "果冻标签分隔线", "卡片", "支持水平与垂直方向及居中语义文案的柔和布局分隔组件。", "Horizontal or vertical section divider with optional centered label text."],
  "collapsible": ["Jelly Collapsible", "果冻折叠展开面板", "导航", "点击表头即以软体膜挤压反馈平滑展开或收起正文的独立披露容器。", "Disclosure panel pairing a squishy soft-body header trigger with smooth collapsible content."],
  "accordion": ["Jelly Accordion", "果冻手风琴面板组", "导航", "协调多个 jelly-collapsible 项实现单开互斥或多开展开的软体手风琴组合。", "Soft-body accordion coordinating multiple jelly-collapsible panels in single or multi-open modes."],
  "tabs": ["Jelly Tabs", "果冻切换标签页", "导航", "以弹性指示器在面板间丝滑游走并完整支持键盘漫游的软体标签页组件。", "Accessible soft-body tabs bar gliding smoothly between jelly-tab-panel views with keyboard navigation."],
  "breadcrumbs": ["Jelly Breadcrumbs", "果冻面包屑导航", "导航", "以轻盈层级链接清晰展示当前路径位置的多尺寸面包屑导航条。", "Clean hierarchical breadcrumb trail scaling across small, medium, and large density presets."],
  "pagination": ["Jelly Pagination", "果冻分页导航器", "导航", "每枚页码与翻页钮均具备独立果冻按压回弹手感的交互分页控件。", "Interactive pagination bar where every page pill and arrow button responds with soft-body squish."],
  "resizable": ["Jelly Resizable", "果冻拖拽分栏布局", "导航", "支持横向、纵向及双向栅格拖拽调宽的软体手柄分栏容器。", "Split-pane container with tactile soft-body resize handles supporting row, vertical, or both axes."],
  "tooltip": ["Jelly Tooltip", "果冻悬停提示气泡", "卡片", "悬停或聚焦触发后以弹性软体气泡浮现、支持四向自动避让定位的提示组件。", "Anchored soft-body tooltip that pops smoothly on hover or focus with four-side smart placement."],
  "popover": ["Jelly Popover", "果冻锚点弹出浮层", "卡片", "点击触发钮弹出可承载任意富内容的软体膜浮层，自动处理定位与外部点击关闭。", "Click-triggered soft-body popover with automatic anchor positioning and outside-dismiss handling."],
  "menu": ["Jelly Menu", "果冻软体下拉菜单", "导航", "整合触发器、软体浮层与 jelly-menu-item 危险/常规操作项的无障碍下拉菜单。", "Accessible dropdown menu combining a squishy trigger, anchored soft surface, and jelly-menu-item actions."],
  "dialog": ["Jelly Dialog", "果冻模态对话框", "卡片", "自带遮罩层、焦点锁定与果冻弹性进出动画的零依赖无障碍模态弹窗。", "Zero-dependency modal dialog featuring focus trapping, backdrop scrim, and soft-body entrance transitions."],
  "drawer": ["Jelly Drawer", "果冻侧边抽屉面板", "导航", "支持从左侧、右侧或底部弹性滑入并自带软体边缘缓冲的模态抽屉组件。", "Slide-in modal drawer emerging from start, end, or bottom edges with soft-body spring cushioning."],
};

function buildJellyUI() {
  const jDir = join(fetchDir, "jelly-ui");
  const srcDir = join(jDir, "src");

  const sharedDirs = ["core", "element", "anchor", "theme", "styles", "utilities", "icons"];
  const sharedFiles = [
    makeFile("src/jelly.ts", readFileSync(join(srcDir, "jelly.ts"), "utf8")),
  ];
  for (const d of sharedDirs) {
    for (const rel of walkFiles(join(srcDir, d)).filter(isSourceFile)) {
      sharedFiles.push(makeFile(`src/${d}/${rel}`, readFileSync(join(srcDir, d, rel), "utf8")));
    }
  }

  const out = [];
  for (let idx = 0; idx < JELLY_ORDER.length; idx++) {
    const slug = JELLY_ORDER[idx];
    const meta = JELLY_META[slug];
    if (!meta) throw new Error(`Missing JELLY_META for ${slug}`);
    const [name, nameZh, category, descZh, descEn] = meta;
    const tag = slug === "toast" ? "jelly-toaster" : `jelly-${slug}`;

    const files = [];
    for (const rel of walkFiles(join(srcDir, "components", slug)).filter(isSourceFile)) {
      files.push(makeFile(`src/components/${slug}/${rel}`, readFileSync(join(srcDir, "components", slug, rel), "utf8")));
    }
    // Bundle child elements directly into their parent component items
    if (slug === "select") {
      for (const rel of walkFiles(join(srcDir, "components/option")).filter(isSourceFile)) {
        files.push(makeFile(`src/components/option/${rel}`, readFileSync(join(srcDir, "components/option", rel), "utf8")));
      }
    }
    if (slug === "segmented") {
      for (const rel of walkFiles(join(srcDir, "components/segment")).filter(isSourceFile)) {
        files.push(makeFile(`src/components/segment/${rel}`, readFileSync(join(srcDir, "components/segment", rel), "utf8")));
      }
    }
    if (idx === 0) {
      files.push(...sharedFiles);
    }

    const pageUrl = `https://jelly-ui.com/#${tag}`;
    out.push({
      id: `jellyui-${slug}`,
      name,
      nameZh,
      sourceId: "jellyui",
      sourceName: "Jelly UI",
      sourceUrl: "https://jelly-ui.com/",
      originalUrl: pageUrl,
      author: "bmson",
      repo: "https://github.com/jelly-org/jelly-ui",
      license: "MIT",
      licenseUrl: "https://github.com/jelly-org/jelly-ui/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 bmson",
      category,
      tags: ["Jelly UI", "软体物理", "Web Components", "零依赖", "果冻", "MIT", slug].filter((v, i, a) => a.indexOf(v) === i),
      description: descZh,
      descriptionEn: descEn,
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight: ["theme", "accordion", "tabs", "resizable", "dialog", "drawer", "popover", "menu", "select", "toast"].includes(slug) ? 460 : 380,
      heavy: false,
      files,
      prompt: "",
      install: "npm install jelly-ui",
      notice: [
        `MIT，Copyright (c) 2026 bmson（100% 免费开源，无 Pro 档；零依赖软体物理 Web Component <${tag}>，随条目附带 src/core/ 软体引擎、src/element/、src/anchor/、src/theme/ 与内联 MIT Fluent 图标集）。`,
        `原页 ${pageUrl}。`,
        "仓库 https://github.com/jelly-org/jelly-ui。",
      ].join(""),
    });
  }
  return out;
}

/* =========================== 2. PLOPUI (33) =========================== */
async function buildPlopTokensCss(plopDir) {
  const tokensMod = await import(pathToFileURL(join(plopDir, "packages/tokens/src/tokens.ts")).href);
  const { color, onFill, font, fontWeight, fontSize, radius, roundness, stroke, hatch, motion, surfaces, surfacePattern } = tokensMod.tokens;
  const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  const decl = (name, value) => `  --plop-${name}: ${value};`;
  const lines = [];
  const push = (...l) => lines.push(...l);

  push("/* @plop-ui/tokens — generated from src/tokens.ts. */", "", ":root {");
  for (const [k, v] of Object.entries(color)) push(decl(kebab(k), v));
  for (const [k, v] of Object.entries(onFill)) push(decl(`on-fill-${k}`, v.text));
  push(decl("fill-ink", "var(--plop-ink)"), decl("fill-plain", "var(--plop-paper)"));
  for (const k of ["tomato", "mustard", "bubblegum", "periwinkle", "mint"]) push(decl(`fill-${k}`, `var(--plop-${k})`));
  for (const [k, v] of Object.entries(font)) push(decl(`font-${k}`, v));
  for (const [k, v] of Object.entries(fontWeight)) push(decl(`weight-${k}`, String(v)));
  for (const [k, v] of Object.entries(fontSize)) push(decl(`text-${k}`, `${v}px`));
  push(decl("roundness", String(roundness)));
  const radiusDecls = Object.entries(radius).map(([k, v]) => decl(`radius-${k}`, v.replace(/(\d+(?:\.\d+)?)px/g, "calc($1px * var(--plop-roundness))")));
  push(...radiusDecls);
  push(decl("stroke", stroke.default), decl("stroke-sm", stroke.sm), decl("stroke-illustration", stroke.illustration));
  push(decl("hatch-offset-x", hatch.offsetX), decl("hatch-offset-y", hatch.offsetY));
  push(
    decl("ease-spring", motion.spring),
    decl("duration-spring", motion.springDuration),
    decl("ease-squish", motion.squish),
    decl("duration-squish", motion.squishDuration),
    decl("boil-interval", motion.boilInterval),
  );
  push("}", "");
  push("[data-plop-roundness] {", ...radiusDecls, "}", "");

  const modeKeys = ["bg", "lineA", "lineB", "on", "onSoft", "focus", "hatch", "glow"];
  for (const [name, s] of Object.entries(surfaces)) {
    const sel = name === "poster" ? ':root, [data-plop-surface="poster"]' : `[data-plop-surface="${name}"]`;
    push(`${sel} {`);
    for (const k of modeKeys) push(decl(`${kebab(k)}-l`, s.light[k]), decl(`${kebab(k)}-d`, s.dark[k]));
    const p = surfacePattern[name];
    push(decl("surface-image", p.image), decl("surface-size", p.size), decl("surface-position", p.position ?? "0 0"));
    push("}", "");
  }

  const resolve = (mode) => modeKeys.map((k) => decl(kebab(k), `var(--plop-${kebab(k)}-${mode})`));
  const shadowHatch = decl("shadow-hatch", `repeating-linear-gradient(-45deg, var(--plop-hatch) 0 ${hatch.on}, transparent ${hatch.on} calc(${hatch.on} + ${hatch.off}))`);
  push(":root, [data-plop-surface] {", ...resolve("l"), shadowHatch, "  color-scheme: light;", "}", "");
  push('[data-plop-theme="dark"], [data-plop-theme="dark"] [data-plop-surface] {', ...resolve("d"), "  color-scheme: dark;", "}", "");
  push(
    ".plop-surface {",
    "  background-color: var(--plop-bg);",
    "  background-image: var(--plop-surface-image);",
    "  background-size: var(--plop-surface-size);",
    "  background-position: var(--plop-surface-position);",
    "  color: var(--plop-on);",
    "  font-family: var(--plop-font-body);",
    "  font-size: var(--plop-text-body);",
    '  font-feature-settings: "calt" 1;',
    "  -webkit-font-smoothing: antialiased;",
    "}",
    "",
    ".plop-paper {",
    "  --plop-on: var(--plop-ink);",
    "  --plop-on-soft: var(--plop-ink-soft);",
    "  --plop-focus: var(--plop-ink);",
    "  --plop-hatch: var(--plop-ink);",
    shadowHatch,
    "  background-color: var(--plop-sheet);",
    "  color: var(--plop-ink);",
    "  color-scheme: light;",
    "}",
    "",
  );
  return lines.join("\n");
}

function readPlopDocsExamples(plopDir) {
  const docsDir = join(plopDir, "apps/docs");
  const src = readFileSync(join(docsDir, "app/_site/registry.ts"), "utf8");
  const map = new Map();
  const entry = /^ {2}"?([a-z-]+)"?: \{\n([\s\S]*?)\n {2}\},$/gm;
  const pascal = (slug) => slug.replace(/(^|-)([a-z])/g, (_, __, c) => c.toUpperCase());
  const indent = (text, by) => text.replace(/^(?=.)/gm, " ".repeat(by));
  let m;
  while ((m = entry.exec(src))) {
    const slug = m[1];
    const body = m[2];
    const field = (name) => body.match(new RegExp(`^ {4}${name}: "((?:[^"\\\\]|\\\\.)*)",`, "m"))?.[1]?.replace(/\\"/g, '"');
    const code = body.match(/^ {4}code: `([\s\S]*?)`,$/m)?.[1]?.replace(/\\`/g, "`").replace(/\\\$/g, "$") || "";
    const overridePath = join(docsDir, "registry/examples", `${slug}.tsx`);
    let exampleCode;
    if (existsSync(overridePath)) {
      exampleCode = readFileSync(overridePath, "utf8");
    } else {
      const lines = code.trim().split("\n");
      const imports = lines.filter((l) => /^import\s/.test(l));
      const jsx = lines.filter((l) => !/^import\s/.test(l)).join("\n").trim();
      exampleCode = `"use client";\n\n${imports.join("\n")}\n\nexport function ${pascal(slug)}Example() {\n  return (\n    <>\n${indent(jsx, 6)}\n    </>\n  );\n}\n`;
    }
    map.set(slug, { title: field("title") || slug, exampleCode });
  }
  return map;
}

// Map each PlopUI registry slug to its source folder(s) inside packages/react/src/
const PLOP_META = {
  "provider": ["PlopProvider", "纸面与沸腾滤镜上下文", "卡片", "PlopUI 全局根容器：注入奶油纸面纹理、主题表面切换及三帧 SVG 沸腾墨线滤镜（含 plop-setup 基础设施）。", "Root PlopProvider injecting paper textures, surface themes, and the 3-frame boiling-ink SVG filter (bundles plop-setup).", ["PlopProvider"]],
  "button": ["Button", "模切贴纸手绘按钮", "按钮", "钴蓝马克笔描边、随机微倾与按压回弹的模切贴纸按钮，支持点击墨点迸溅与角色探头。", "Die-cut sticker button with cobalt marker ink, seeded tilt, tactile squish, optional ink bursts, and peeking Buddy.", ["Button"]],
  "icon-button": ["IconButton", "手绘圆形图标钮", "按钮", "带手工偏移阴影与随机微倾的圆角手绘图标按钮，适用于紧凑工具栏与快捷操作。", "Hand-drawn icon button with offset printed hatch shadow and playful seeded tilt for compact actions.", ["IconButton"]],
  "tag": ["Tag", "和纸胶带手绘标签", "卡片", "内置圆点、网格与斜条纹等手工网点纹理的状态/筛选贴纸标签，支持一键移除。", "Washi-tape and sticker tags supporting dot, grid, and stripe ink patterns plus dismissible filter chips.", ["Tag"]],
  "switch": ["Switch", "马克笔拨动开关", "表单", "基于 Radix Switch 封装的手绘圆角滑槽开关，拨动时滑块弹性跃迁并切换涂鸦色块。", "Accessible hand-drawn toggle switch built on Radix Switch with springy thumb travel and marker color fills.", ["Switch"]],
  "checkbox": ["Checkbox", "手绘勾选复选框", "表单", "手写墨水对勾与三态半选连线的纸感复选框，兼顾无障碍键盘体验与绘本笔触。", "Sketchbook checkbox with hand-inked checkmark strokes, indeterminate state, and full keyboard accessibility.", ["Checkbox"]],
  "radio": ["RadioGroup", "手绘单选按钮组", "表单", "涂满墨点的复古纸面单选组组件，自带清晰的语义分组与无障碍焦点描边。", "Hand-inked radio group with filled marker dots, organic outline wobble, and crisp keyboard focus rings.", ["Radio"]],
  "select": ["Select & MultiSelect", "手绘下拉与多选框", "表单", "支持单选与贴纸胶囊多选的纸张弹层下拉选择器，内置键盘检索与丰富前置标识。", "Paper-sheet dropdown supporting single Select and sticker-pill MultiSelect with keyboard navigation.", ["Select"]],
  "search": ["SearchField & CommandPalette", "手绘搜索框与命令面板", "导航", "集成快捷键提示的纸面搜索框与分组命令面板，助力在手绘界面中瞬时检索跳转。", "Hand-drawn search field and grouped command palette with shortcut badges for instant keyboard navigation.", ["SearchField"]],
  "text-field": ["TextField & TextArea", "手绘单行与多行输入框", "表单", "模拟笔记本横线与马克笔聚焦边框的文本输入与多行文本域，含校验错误与辅助说明。", "Notebook-styled text input and textarea with marker focus borders, helper text, and WCAG AA error states.", ["TextField"]],
  "slider": ["Slider", "手绘涂鸦范围滑块", "表单", "带手绘刻度轨道与模切圆形推钮的连续滑块，拖动时实时展示数值变化。", "Tactile hand-drawn range slider featuring a sketchy track, die-cut thumb, and live value feedback.", ["Slider"]],
  "number-stepper": ["NumberStepper", "手绘加减步进器", "表单", "专为数量增减打造的双按钮手绘数字步进控件，支持键盘微调与边界限制。", "Hand-inked numeric stepper pairing increment and decrement sticker buttons with min/max clamping.", ["NumberStepper"]],
  "breadcrumb": ["Breadcrumb", "手绘路径面包屑", "导航", "以手工箭头与斜体手写字串起页面层级的轻盈面包屑导航组件。", "Sketchy breadcrumb trail linking page hierarchy with hand-drawn separators and bold handwritten labels.", ["Breadcrumb"]],
  "pagination": ["Pagination", "手绘贴纸分页栏", "导航", "当前页以深蓝墨块高亮突出、支持首尾页与省略号折叠的手绘分页导航器。", "Hand-drawn pagination bar highlighting the active page in bold cobalt ink with smart ellipsis folding.", ["Pagination"]],
  "accordion": ["Accordion", "折纸翻盖手风琴", "导航", "基于原生披露元素打造、带手绘折角箭头与折纸展开层次的手风琴折叠面板。", "Native disclosure accordion folding content into tactile paper flaps with a hand-drawn chevron.", ["Accordion"]],
  "tabs": ["Tabs", "手绘文件夹标签页", "导航", "仿手工索引标签卡与底部墨线游标的多面板标签切换组件。", "Index-card tabs component with hand-inked underline indicator and accessible keyboard panel switching.", ["Tabs"]],
  "menu": ["Menu", "手绘弹出操作菜单", "导航", "点击触发钮在奶油便签纸上展开的操作菜单，支持快捷键标注、分组与危险项。", "Paper-note dropdown menu supporting keyboard roving, shortcut hints, icons, and destructive actions.", ["Menu"]],
  "dialog": ["Dialog", "纸页模态对话框", "卡片", "如同一张硬卡纸落于页面中央的原生模态弹窗，内置焦点锁定与柔和阴影遮罩。", "Native modal dialog landing like a crisp paper sheet over the page with focus trapping and scrim.", ["Dialog"]],
  "sheet-heading": ["Sheet & Heading", "便签纸容器与手写标题", "卡片", "承载页面模块的双层阴影奶油纸板 Sheet 与手写体字母排版 Heading / Lettering 组件。", "Printed cream Sheet surface paired with slanted hand-lettered Heading and Lettering display primitives.", ["Sheet", "Heading", "Lettering"]],
  "tooltip": ["Tooltip", "手绘贴纸提示气泡", "卡片", "悬停或聚焦瞬间弹出的斜体涂鸦气泡提示，保留清晰手工描边与高对比配色。", "Sketchy hover and focus tooltip popping in with crisp marker borders and WCAG AA contrast.", ["Tooltip"]],
  "toast": ["Toast", "便签轻提示堆叠", "卡片", "通过函数式 toast() 触发的绘本风通知便签，支持成功、警告、错误与常规多态反馈。", "Programmatic toast stack triggered via toast() delivering paper-note feedback across semantic tones.", ["Toast"]],
  "callout": ["Callout", "手绘重点提示框", "卡片", "内置手绘语义图标与柔和彩色纸底的信息、提示、警告与报错说明框。", "Hand-drawn callout box combining custom ink icons and tinted paper fills for info, warning, and alerts.", ["Callout"]],
  "status-timeline": ["StatusTimeline", "手绘流程时间轴", "数据图表", "以手绘连线节点与时间戳清晰呈现任务阶段推进的横/纵向状态时间轴。", "Horizontal or vertical hand-drawn status timeline connecting workflow steps with marker nodes and timestamps.", ["StatusTimeline"]],
  "stamp-card": ["StampCard", "邮戳集章手绘卡", "卡片", "模拟实体集章卡的复古纸卡组件，支持点击盖章、多色印泥与集满庆祝动效。", "Tactile loyalty stamp card supporting interactive stamping, vintage ink tones, and completion states.", ["StampCard"]],
  "cards": ["Cards", "票据、单元与便利贴卡片组", "卡片", "包含锯齿票据卡 TicketCard、指标单元卡 UnitCard 与微倾便利贴 StickyNote 的纸品卡片家族。", "Paper card family featuring perforated TicketCard, structured UnitCard, and tilted StickyNote.", ["Cards"]],
  "avatar": ["Avatar", "手绘头像与头像叠", "卡片", "带涂鸦外框、在线状态点与重叠堆叠布局的 Avatar / AvatarStack 头像组件。", "Hand-bordered Avatar and overlapping AvatarStack supporting status dots and playful symbol badges.", ["Avatar"]],
  "badges": ["Count & StatusDot", "手绘计数徽标与状态点", "卡片", "轻量手绘数字气泡 Count 与呼吸闪烁状态圆点 StatusDot 指示器。", "Compact hand-inked Count pill and pulsing StatusDot status indicators.", ["Badge"]],
  "loading": ["Loading States", "手绘加载、进度与骨架套组", "加载动画", "汇集 Progress 进度条、ProgressRing 环形进度、Spinner 沸腾转圈与 Skeleton 手绘骨架屏的完整加载套组。", "Complete hand-drawn loading kit combining Progress, ProgressRing, boiling Spinner, Loader, and Skeleton.", ["Progress", "Skeleton", "Spinner"]],
  "word-sticker": ["WordSticker & Doodle", "模切文字贴纸与涂鸦装饰", "文字动效", "粗描边白底模切贴纸字 WordSticker 与多款随性沸腾墨线插画 Doodle 贴花。", "Die-cut bold WordSticker typography paired with playful boiling-ink Doodle SVG illustrations.", ["WordSticker", "Doodle"]],
  "buddy": ["Buddy & BuddyPeek", "手绘互动小吉祥物", "AI 界面组件", "PlopUI 标志性多情绪手绘伙伴角色，支持从按钮或卡片边缘探头张望并响应悬停与点击。", "Signature hand-drawn mascot Buddy and BuddyPeek characters reacting with moods from button and card edges.", ["Buddy"]],
  "empty-state": ["Empty State", "手绘空状态区块", "卡片", "结合 Buddy 角色插画、手写引导文案与行动贴纸按钮的完整页面空状态区块。", "Full empty-state block uniting an expressive Buddy character, hand-lettered copy, and primary sticker CTA.", []],
  "settings-panel": ["Settings Panel", "手绘偏好设置区块", "表单", "整合主题表面切换、开关、下拉与滑块控件的完整手绘风设置面板区块。", "Complete hand-drawn settings panel block combining surface pickers, switches, selects, and sliders.", []],
  "signup-card": ["Signup Card", "手绘注册表单卡片区块", "表单", "带实时表单校验、复选同意条款与探头 Buddy 提交按钮的端到端注册表单卡片区块。", "End-to-end hand-drawn signup form card with live validation, terms checkbox, and a Buddy-peeking submit button.", []],
};

async function buildPlopUI() {
  const plopDir = join(fetchDir, "plop-ui");
  const reactSrcDir = join(plopDir, "packages/react/src");
  const regJson = JSON.parse(readFileSync(join(fetchDir, "plopui-registry.json"), "utf8"));
  const docsExamples = readPlopDocsExamples(plopDir);
  const tokensCss = await buildPlopTokensCss(plopDir);

  // Ordered: put provider first (carries shared core + tokens + plop-setup), then remaining 29 components, then 3 blocks
  const regItems = regJson.items.filter((i) => i.name !== "plop-setup");
  const ordered = [
    regItems.find((i) => i.name === "provider"),
    ...regItems.filter((i) => i.name !== "provider" && i.type === "registry:component"),
    ...regItems.filter((i) => i.type === "registry:block"),
  ].filter(Boolean);

  if (ordered.length !== 33) {
    throw new Error(`Expected 33 PlopUI component+block items, found ${ordered.length}`);
  }

  // Shared core files from @plop-ui/react + @plop-ui/tokens + plop-setup
  const sharedCoreFiles = [
    makeFile(
      "registry/plopui/plop-provider.tsx",
      `// Loads PlopUI's styles and fonts once and re-exports the provider. Wrap your root layout in <PlopProvider>.\nimport "@plop-ui/react/styles.css";\nimport "@plop-ui/fonts/fonts.css";\n\nexport { PlopProvider } from "@plop-ui/react";\n`,
    ),
    makeFile("packages/tokens/src/tokens.ts", readFileSync(join(plopDir, "packages/tokens/src/tokens.ts"), "utf8")),
    makeFile("packages/tokens/src/index.ts", readFileSync(join(plopDir, "packages/tokens/src/index.ts"), "utf8")),
    makeFile("packages/tokens/dist/tokens.css", tokensCss),
    makeFile("packages/fonts/fonts.css", readFileSync(join(plopDir, "packages/fonts/fonts.css"), "utf8")),
    makeFile("packages/react/src/index.ts", readFileSync(join(reactSrcDir, "index.ts"), "utf8")),
    makeFile("packages/react/src/PlopFilters.tsx", readFileSync(join(reactSrcDir, "PlopFilters.tsx"), "utf8")),
    makeFile("packages/react/src/icons.tsx", readFileSync(join(reactSrcDir, "icons.tsx"), "utf8")),
    makeFile("packages/react/src/seed.ts", readFileSync(join(reactSrcDir, "seed.ts"), "utf8")),
    makeFile("packages/react/src/contrast.ts", readFileSync(join(reactSrcDir, "contrast.ts"), "utf8")),
    makeFile("packages/react/src/styles/global.css", readFileSync(join(reactSrcDir, "styles/global.css"), "utf8")),
  ];
  for (const sub of ["internal", "hooks", "InkBurst"]) {
    for (const rel of walkFiles(join(reactSrcDir, sub)).filter(isSourceFile)) {
      sharedCoreFiles.push(makeFile(`packages/react/src/${sub}/${rel}`, readFileSync(join(reactSrcDir, sub, rel), "utf8")));
    }
  }

  const out = [];
  for (let idx = 0; idx < ordered.length; idx++) {
    const it = ordered[idx];
    const slug = it.name;
    const meta = PLOP_META[slug];
    if (!meta) throw new Error(`Missing PLOP_META for ${slug}`);
    const [name, nameZh, category, descZh, descEn, srcFolders] = meta;
    const isBlock = it.type === "registry:block";

    const files = [];
    for (const folder of srcFolders) {
      for (const rel of walkFiles(join(reactSrcDir, folder)).filter(isSourceFile)) {
        files.push(makeFile(`packages/react/src/${folder}/${rel}`, readFileSync(join(reactSrcDir, folder, rel), "utf8")));
      }
    }
    if (isBlock) {
      const blockPath = join(plopDir, "apps/docs/registry/blocks", `${slug}.tsx`);
      files.push(makeFile(`registry/blocks/${slug}.tsx`, readFileSync(blockPath, "utf8")));
    } else if (docsExamples.has(slug)) {
      files.push(makeFile(`registry/examples/${slug}.tsx`, docsExamples.get(slug).exampleCode));
    }
    if (idx === 0) {
      files.push(...sharedCoreFiles);
    }

    const pageUrl = isBlock
      ? `https://plopui.com/docs/blocks/${slug}`
      : `https://plopui.com/docs/components/${slug}`;

    out.push({
      id: `plopui-${slug}`,
      name,
      nameZh,
      sourceId: "plopui",
      sourceName: "PlopUI",
      sourceUrl: "https://plopui.com/",
      originalUrl: pageUrl,
      author: "Lark Sigmuond Babao",
      repo: "https://github.com/Snorlark/plop-ui",
      license: "MIT",
      licenseUrl: "https://github.com/Snorlark/plop-ui/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 Lark Sigmuond Babao",
      category,
      tags: [
        "PlopUI",
        "手绘",
        "贴纸",
        "沸腾墨线",
        "纸感",
        "MIT",
        ...(isBlock ? ["区块"] : []),
        slug,
      ].filter((v, i, a) => a.indexOf(v) === i),
      description: descZh,
      descriptionEn: descEn,
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight: isBlock || ["cards", "status-timeline", "search", "dialog", "select", "tabs", "loading", "stamp-card"].includes(slug) ? 480 : 380,
      heavy: false,
      files,
      prompt: "",
      install: `npx shadcn@latest add https://plopui.com/r/${slug}.json`,
      notice: [
        "MIT（组件与令牌，Copyright (c) 2026 Lark Sigmuond Babao）+ SIL OFL 1.1（Sketchpop 手写字体）；100% 免费开源，无 Pro 档；内置 PlopFilters 三帧 SVG 沸腾墨线滤镜与 useInkBurst 墨点迸溅动效。",
        `原页 ${pageUrl}。`,
        "仓库 https://github.com/Snorlark/plop-ui。",
      ].join(""),
    });
  }
  return out;
}

/* =========================== 3. MONOHUD (38) =========================== */
const MONOHUD_SPECS = [
  // Controls (10)
  ["button", "Button", "切角战术按钮", "按钮", "controls.tsx", "斜切倒角科幻战术按钮，支持主按钮、次级、幽灵、危险与加载态及音频蜂鸣反馈。", "Chamfered sci-fi tactical button supporting primary, secondary, ghost, danger, loading states, and Web Audio bleeps."],
  ["input", "Input", "HUD 文本输入框", "表单", "controls.tsx", "航天仪表盘风格单行文本输入框，配等宽数值字体、清晰切角边线与高对比聚焦光晕。", "Aerospace HUD text input styled with tabular monospace typography, crisp chamfer lines, and luminous focus feedback."],
  ["field", "Field", "HUD 表单字段容器", "表单", "controls.tsx", "基于 Base UI Field 封装的科幻字段组，统一编排标签、输入控件、说明与错误告警。", "Base UI Field wrapper pairing telemetry labels, descriptions, and validation alerts in a unified HUD layout."],
  ["form", "Form", "战术指令表单", "表单", "controls.tsx", "集成 Base UI 表单提交、字段校验与实时告警回执的完整驾驶舱指令表单。", "Complete Base UI cockpit form coordinating field validation, submission values, and live HUD feedback."],
  ["checkbox", "Checkbox", "HUD 复选开关", "表单", "controls.tsx", "支持选中、半选与禁用态的硬朗几何切角复选框，适合子系统在线状态切换。", "Crisp geometric HUD checkbox supporting checked, indeterminate, and disabled states for subsystem toggles."],
  ["switch", "Switch", "航天拨动开关", "表单", "controls.tsx", "带机械卡扣动效与状态高亮的舱内系统拨动开关，如自动驾驶或隐形力场控制。", "Tactile aerospace toggle switch with snap motion and active illumination for flight subsystem controls."],
  ["radio-group", "RadioGroup & Radio", "战术单选组", "表单", "controls.tsx", "将 RadioGroup 与 Radio 组合成硬核单选切换列，支持键盘漫游与锁定禁用态。", "Coordinated RadioGroup and Radio controls with crisp geometric indicators and keyboard roving."],
  ["slider", "Slider", "分格能量滑块", "表单", "controls.tsx", "配刻度标尺与实时数值读数的航天能源分配滑块，拖动顺滑且响应音频微鸣。", "Aerospace power-allocation slider featuring scale ticks, live numeric telemetry, and tactile drag feedback."],
  ["progress", "Progress", "矩阵格进度条", "加载动画", "controls.tsx", "按整格单元自动排布或定格分段的科幻进度条，支持不定扫光校准态与多语义色。", "Segmented sci-fi progress bar supporting automatic whole-cell packing, custom gaps, and indeterminate calibration mode."],
  ["meter", "Meter", "护盾燃料计量条", "数据图表", "controls.tsx", "用于实时映射护盾余量、燃料储备或反应堆负载的高密度分格计量仪表条。", "High-density segmented HUD meter visualizing shields, fuel reserves, and reactor load across semantic tones."],

  // Overlays & Provider (7)
  ["select", "Select", "战术武器下拉选单", "表单", "overlays.tsx", "基于 Base UI Select 的切角下拉选择器，支持选项提示备注与离线禁用项。", "Base UI chamfered select dropdown supporting secondary hints, active markers, and disabled options."],
  ["menu", "Menu", "驾驶舱指令菜单", "导航", "overlays.tsx", "悬浮切角弹出指令菜单，内置快捷键提示、分隔线与危险操作高亮。", "Floating chamfered command menu supporting keyboard shortcuts, separators, and danger tones."],
  ["dialog", "Dialog", "跃迁确认模态弹窗", "卡片", "overlays.tsx", "带编号抬头、数据表摘要与失真滤镜过渡的航天级关键指令确认弹窗。", "Mission-critical modal dialog featuring operation codes, telemetry summaries, and Base UI focus trapping."],
  ["tooltip", "Tooltip", "战术信息提示气泡", "卡片", "overlays.tsx", "悬停或聚焦瞬间浮现的紧凑切角状态说明浮层，保持高对比等宽排版。", "Compact chamfered hover and focus tooltip delivering crisp monospace guidance over cockpit controls."],
  ["tabs", "Tabs", "机库模块标签页", "导航", "overlays.tsx", "面向多系统视图切换的无障碍科幻标签页，带硬朗高亮底边与键盘漫游。", "Accessible sci-fi tabs bar switching cleanly across ship, crew, and subsystem views."],
  ["toast", "Toast & useToast", "舰桥警报轻提示", "卡片", "toast.tsx", "由 useToast() 驱动的实时舰桥通知堆栈，支持常规、成功、警告与危险四级警报。", "Live bridge notification stack driven by useToast() across info, ok, warn, and danger alert levels."],
  ["provider", "MonohudProvider", "HUD 主题与警戒中枢", "卡片", "provider.tsx", "统筹 mono/sodium/ion/ember 四套星舰色谱、警戒状态、动态失真滤镜与音效开关的根中枢。", "Root MonohudProvider coordinating mono/sodium/ion/ember palettes, alert modes, distortion filters, and audio bleeps."],

  // HUD (11)
  ["frame", "Frame", "自适应切角矢量框", "卡片", "hud.tsx", "实时测量容器尺寸并精确绘制斜切外框与边角准星的 HUD 几何边框组件。", "Resize-aware HUD Frame drawing crisp chamfered vector outlines and corner brackets to exact measured bounds."],
  ["panel", "Panel", "缺口标题战术面板", "卡片", "hud.tsx", "顶部边框缺口随标题长度自适应贴合、支持元数据编码与底栏状态的旗舰面板。", "Signature HUD panel whose top border notch dynamically hugs its title alongside meta tags and footer readouts."],
  ["decode-text", "DecodeText", "密文乱码解码文字", "文字动效", "hud.tsx", "以等宽随机字符逐格滚落解码成目标电文的经典科幻终端动效文字。", "Sci-fi scramble text that decodes monospace glyph noise into crisp target strings on mount or change."],
  ["readout", "Readout", "关键遥测数字读数", "数据图表", "hud.tsx", "清晰突出主数值、单位与辅助备注的等宽数字遥测读数模块，支持三档字号与语义色。", "Tabular monospace telemetry readout pairing prominent values with units, notes, and semantic tones."],
  ["status", "Status", "脉冲系统状态灯", "卡片", "hud.tsx", "带实体指示灯珠与可选危险脉冲呼吸动画的系统在线/告警状态徽标。", "System status indicator pairing a sharp signal dot and optional alert pulse for online or breach states."],
  ["gauge", "Gauge", "弧形刻度仪表盘", "数据图表", "hud.tsx", "精密 SVG 环形刻度弧表，实时呈现航速、温度或主电容充能百分比。", "Precision SVG arc gauge with dense tick marks visualizing speed, temperature, or capacitor charge."],
  ["radar", "Radar", "2D 扫描战术雷达", "数据图表", "hud.tsx", "带旋转扫描扇面、距离同心圆及敌我中立目标标记点的交互式 2D 矢量雷达。", "Interactive 2D SVG tactical radar with rotating sweep beam, range rings, and selectable contacts."],
  ["waveform", "Waveform", "实时载波示波器", "数据图表", "hud.tsx", "基于 Canvas 2D 实时绘制通信载波频率与振幅波动的流畅科幻示波器。", "Live Canvas 2D oscilloscope rendering animated carrier frequencies and amplitude modulation."],
  ["log-stream", "LogStream", "舰桥时间戳日志流", "数据图表", "hud.tsx", "按时间序滚动展示自检、预警与损伤记录的分级等宽终端事件日志流。", "Timestamped monospace bridge event log color-coding nominal, warning, and danger telemetry entries."],
  ["reticle", "Reticle", "目标锁定瞄准准星", "游戏 UI", "hud.tsx", "支持待机巡航与目标锁定收缩旋转双态切换的矢量瞄准准星组件。", "Animated SVG targeting reticle snapping smoothly between standby scan and hard target lock."],
  ["grid-background", "GridBackground", "扫描线战术网格背景", "背景/Shader", "hud.tsx", "结合精密坐标细格与可选 CRT 扫描线质感的轻量深空面板底图组件。", "Lightweight technical coordinate grid backdrop with optional CRT scanline overlay for HUD surfaces."],

  // Scene (5)
  ["starfield", "Starfield", "WebGL2 深空曲速星场", "背景/Shader", "space.tsx", "零第三方库纯 WebGL2 片元着色器渲染的深空星云、天体与曲速跃迁星轨背景。", "Zero-dependency WebGL2 fragment-shader starfield rendering deep-space nebulae, celestial bodies, and warp streaks."],
  ["cockpit", "Cockpit & Wing", "透视倾斜星舰驾驶舱", "游戏 UI", "space.tsx", "通过 3D 透视侧翼 Wing 环抱中控视窗，构建沉浸式星舰舰桥多屏布局。", "Perspective-angled Cockpit and left/right Wing framing an immersive multi-panel starship bridge layout."],
  ["tactical-volume", "TacticalVolume", "3D 轨道茎杆战术星图", "游戏 UI", "space.tsx", "支持鼠标拖拽与方向键环绕旋转的 3D 轨道茎杆战术雷达，可点选敌我目标并触发锁定开火。", "Orbitable 3D stem-plot tactical radar supporting pointer drag, arrow keys, contact selection, lock-on, and firing."],
  ["hologram", "Hologram", "3D 线框全息舰船投影", "游戏 UI", "space.tsx", "实时投影旋转 3D 线框战舰（护卫舰、驱逐舰、货船、无人机群）并随舰体完整度呈现损伤抖动。", "Real-time rotating 3D wireframe starship hologram (corvette, frigate, freighter, swarm) with hull-integrity glitching."],
  ["tape", "Tape", "移动刻度航向罗盘带", "游戏 UI", "space.tsx", "支持水平循环 360° 航向或垂直速度/距离标尺的连续平滑滚动刻度带。", "Continuously scrolling aerospace heading, velocity, or range indicator tape supporting horizontal wrap and vertical rails."],

  // Detail Primitives (5)
  ["ruler", "Ruler", "战术比例刻度标尺", "数据图表", "hud.tsx", "沿面板边缘排布精密主副刻度与里程数字的水平比例标尺装饰原语。", "Precision horizontal tick-mark ruler with custom numeric milestones for technical panel framing."],
  ["hatch", "Hatch", "警示斜纹排线装饰条", "卡片", "hud.tsx", "可切换常规工程斜纹与高警示黄黑斑马纹的工业风边界缓冲条。", "Industrial diagonal hatch bar toggling between subtle framing texture and high-visibility hazard stripes."],
  ["barcode", "Barcode", "舰船编号矢量条形码", "卡片", "hud.tsx", "根据任意编号字符串确定性生成工业编码竖纹与底标的矢量条码组件。", "Deterministic vector barcode generator turning registry codes into authentic aerospace stencil graphics."],
  ["tag", "Tag", "系统状态微型徽签", "卡片", "hud.tsx", "极简紧凑的等宽大写状态标签，覆盖待机、激活、正常、降级与破损五态。", "Compact uppercase monospace telemetry tag covering standby, active, nominal, degraded, and breach states."],
  ["data-list", "DataList", "键值对遥测数据列表", "数据图表", "hud.tsx", "以点线引导对齐标签与等宽读数的语义化键值对仪表数据列表。", "Structured key-value telemetry definition list aligning crisp labels with tabular monospace values."],
];

function buildMonohud() {
  const mDir = join(fetchDir, "monohud");
  const reactSrc = join(mDir, "packages/react/src");
  const fxSrc = join(mDir, "packages/fx/src");
  const hologramSrc = join(mDir, "packages/hologram/src");
  const cssSrc = join(mDir, "packages/css/src");
  const tokensSrc = join(mDir, "packages/tokens/src");

  const sharedFiles = [
    ...walkFiles(fxSrc).filter(isSourceFile).map((rel) => makeFile(`packages/fx/src/${rel}`, readFileSync(join(fxSrc, rel), "utf8"))),
    ...walkFiles(hologramSrc).filter(isSourceFile).map((rel) => makeFile(`packages/hologram/src/${rel}`, readFileSync(join(hologramSrc, rel), "utf8"))),
    ...walkFiles(cssSrc).filter(isSourceFile).map((rel) => makeFile(`packages/css/src/${rel}`, readFileSync(join(cssSrc, rel), "utf8"))),
    ...walkFiles(tokensSrc).filter(isSourceFile).map((rel) => makeFile(`packages/tokens/src/${rel}`, readFileSync(join(tokensSrc, rel), "utf8"))),
    makeFile("packages/react/src/index.ts", readFileSync(join(reactSrc, "index.ts"), "utf8")),
    makeFile("packages/react/src/utils.tsx", readFileSync(join(reactSrc, "utils.tsx"), "utf8")),
  ];

  // Attach each react source module cleanly: every component gets its owning module file,
  // and item 0 carries the shared @monohud/fx, @monohud/css, @monohud/tokens, index.ts & utils.tsx
  const out = [];
  for (let idx = 0; idx < MONOHUD_SPECS.length; idx++) {
    const [slug, name, nameZh, category, reactFile, descZh, descEn] = MONOHUD_SPECS[idx];
    const files = [
      makeFile(`packages/react/src/${reactFile}`, readFileSync(join(reactSrc, reactFile), "utf8")),
    ];
    if (idx === 0) {
      // Also attach any react src modules so offline extraction is always 100% self-contained
      for (const extra of ["controls.tsx", "overlays.tsx", "hud.tsx", "space.tsx", "toast.tsx", "provider.tsx"]) {
        if (extra !== reactFile) {
          files.push(makeFile(`packages/react/src/${extra}`, readFileSync(join(reactSrc, extra), "utf8")));
        }
      }
      files.push(...sharedFiles);
    }

    const pageUrl = "https://jshguo-labs.github.io/monohud/";
    const isHeavy = ["starfield", "tactical-volume", "hologram", "cockpit"].includes(slug);
    out.push({
      id: `monohud-${slug}`,
      name: `Monohud ${name}`,
      nameZh,
      sourceId: "monohud",
      sourceName: "Monohud",
      sourceUrl: "https://jshguo-labs.github.io/monohud/",
      originalUrl: pageUrl,
      author: "Joshua Guo",
      repo: "https://github.com/jshguo-labs/monohud",
      license: "MIT",
      licenseUrl: "https://github.com/jshguo-labs/monohud/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 Joshua Guo",
      category,
      tags: [
        "Monohud",
        "科幻 HUD",
        "驾驶舱",
        "Base UI",
        ...(slug === "starfield" ? ["WebGL2"] : []),
        ...(["hologram", "tactical-volume"].includes(slug) ? ["3D 线框"] : []),
        "MIT",
        slug,
      ].filter((v, i, a) => a.indexOf(v) === i),
      description: descZh,
      descriptionEn: descEn,
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight: ["cockpit", "tactical-volume", "hologram", "starfield", "form", "dialog", "radar", "panel", "provider"].includes(slug) ? 480 : 380,
      heavy: isHeavy,
      files,
      prompt: "",
      install: "npm install @monohud/react @monohud/css",
      notice: [
        "MIT，Copyright (c) 2026 Joshua Guo（100% 免费开源，无 Pro 档；基于 Base UI 与共享底层 @monohud/fx、@monohud/css、@monohud/tokens，含 WebGL2 深空星场与 3D 线框投影引擎）。",
        `原页 ${pageUrl}。`,
        "仓库 https://github.com/jshguo-labs/monohud。",
      ].join(""),
    });
  }
  return out;
}

const itemsPath = join(root, "src/data/items.json");
const existing = JSON.parse(readFileSync(itemsPath, "utf8"));
const removeIds = new Set(["jellyui", "plopui", "monohud"]);
const base = existing.filter((x) => !removeIds.has(x.sourceId));

const jellyItems = buildJellyUI();
const plopItems = await buildPlopUI();
const monohudItems = buildMonohud();

const next = [...base, ...jellyItems, ...plopItems, ...monohudItems];
writeFileSync(itemsPath, JSON.stringify(next, null, 2) + "\n");

console.log(
  `Added Dec-31 MIT sources: jellyui=${jellyItems.length}, plopui=${plopItems.length}, monohud=${monohudItems.length} (+${jellyItems.length + plopItems.length + monohudItems.length}, total=${next.length})`,
);
