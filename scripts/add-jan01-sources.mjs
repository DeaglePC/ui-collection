/**
 * Add 3 verified 100% free MIT UI component libraries to src/data/items.json:
 *   1. Aura Clash UI (12 zero-dependency anime aura-clash Web Components + shared src/runtime.js, src/styles.css & src/engine/)
 *   2. Mose          (95 standalone Shadow DOM Web Components synced with web/catalog.json & web/catalog.en.json + finish.js)
 *   3. 1st-Pouf      (71 free MIT claymorphism shadcn registry items: 1 style, 2 libs, 40 ui components, 28 blocks + demos)
 *
 * Usage:
 *   FETCH_DIR=/path/to/scratch node scripts/add-jan01-sources.mjs
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const fetchDir = process.env.FETCH_DIR || "/tmp/yuanji-fetch-jan01";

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

/* =========================== 1. AURA CLASH UI (12) =========================== */
const AURA_ORDER = [
  "button",
  "slider",
  "meter",
  "checkbox",
  "toggle",
  "tabs",
  "input",
  "radio",
  "hold",
  "toast",
  "dropzone",
  "copy",
];

const AURA_META = {
  "button": ["气场爆发冲击按钮", "按钮", "长按聚压并环绕电弧，松手刹那触发双帧黑白冲击、WebGL2 气焰光爆、碎块飞溅与漫画拟声词的零依赖作画按钮。", "Anime finishing-blow button that compresses pressure rings while held and erupts on release with a two-frame B&W impact, WebGL2 ki flare, flying debris cubes, and inked katakana SFX."],
  "slider": ["双光束对波滑块", "表单", "将滑动条绘制为左右两股实时对撞的能量光束：中位僵持、拖动压制，触及两端即刻击碎败方光束的 WebGL2 滑块。", "Range slider rendered as two clashing WebGL2 energy beams that deadlock at 50%, overpower each other on drag, and shatter the losing beam at either extreme."],
  "meter": ["三段超频蓄能进度条", "加载动画", "随进度跨越三阶气场演化并伴随电弧闪光，满格即刻点燃超频爆发光晕的格斗作画进度条。", "Charge meter evolving across three aura tiers with crackling arcs before igniting into a full overdrive flare at 100%."],
  "checkbox": ["封印击破复选框", "表单", "每一项勾选如斩破结界般迸发气刃火花，全选达成瞬间引爆封印碎裂连击的零依赖复选框组。", "Checklist where each check shatters a barrier with crisp sparks, culminating in a full-seal detonation once every item is ticked."],
  "toggle": ["瞬步轰鸣拨动开关", "表单", "开启刹那拉出瞬步残影与音爆冲击波并稳态锁频，关闭时急速泄压熄灭的格斗气场开关。", "Tactile toggle switch that flash-steps into an active sonic boom on ignition and vents energy cleanly when switched off."],
  "tabs": ["三形态切段标签页", "导航", "每次切换标签均如角色变身形态般瞬切气场配色、划出刀光轨迹并支持方向键漫游的交互标签页。", "Form-shifting tabs bar that sweeps a glowing energy trail across panels with full arrow-key navigation."],
  "input": ["击键斩击指令输入框", "表单", "随每次击键弹出电弧火花，回车提交瞬间劈出全幅斩击光弧与反色冲击的命令行输入框。", "Command text input crackling with sparks on each keystroke and unleashing a crescent slash impact on Enter."],
  "radio": ["元素切换单选器", "表单", "在多个能量元素形态间瞬切并触发对应配色气场爆闪与落点波纹的无障碍单选组件。", "Accessible radio selector snapping between elemental stances with matching aura bursts and impact rings."],
  "hold": ["三秒蓄力长按确认钮", "按钮", "持续按压三秒层层堆叠震动张力、电弧裂纹与集束气旋，读满引爆最终确认冲击的安全长按按钮。", "Destructive hold-to-confirm button escalating vibration, lightning cracks, and pressure rings over three seconds until detonating on confirmation."],
  "toast": ["必杀切入通知横幅", "卡片", "以格斗游戏超必杀特写切入画面的动态通知横幅，支持点击触发与一键斩断关闭。", "Super-move cut-in notification toast that slashes across the viewport with speed lines and dismisses on click."],
  "dropzone": ["气场坠落文件拖拽区", "表单", "拖拽悬停时场域聚能扭曲并触发护盾提示，释放文件刹那砸出冲击裂波与校验闪光的上传区域。", "Drag-and-drop upload zone warping a reactive aura field on hover and detonating an impact verification wave on file drop."],
  "copy": ["斩击复制命令条", "按钮", "悬停唤醒剑气高光、点击复制即刻斩断文字并爆发完成星芒与状态反馈的一键复制控件。", "One-click copy strip that charges an edge glint on hover and slices cleanly with confirmation sparks on copy."],
};

function buildAuraClash() {
  const acDir = join(fetchDir, "aura-clash-ui");
  const reg = JSON.parse(readFileSync(join(acDir, "registry.json"), "utf8"));
  const regByName = new Map(reg.items.map((i) => [i.name, i]));

  const sharedFiles = [
    makeFile("src/runtime.js", readFileSync(join(acDir, "src/runtime.js"), "utf8")),
    makeFile("src/styles.css", readFileSync(join(acDir, "src/styles.css"), "utf8")),
    makeFile("src/all.js", readFileSync(join(acDir, "src/all.js"), "utf8")),
    ...walkFiles(join(acDir, "src/engine"))
      .filter((f) => f.endsWith(".js"))
      .map((f) => makeFile(`src/engine/${f}`, readFileSync(join(acDir, "src/engine", f), "utf8"))),
  ];

  const out = [];
  for (let idx = 0; idx < AURA_ORDER.length; idx++) {
    const slug = AURA_ORDER[idx];
    const it = regByName.get(slug);
    const meta = AURA_META[slug];
    if (!it || !meta) throw new Error(`Missing Aura Clash entry for ${slug}`);
    const [nameZh, category, descZh, descEn] = meta;

    const files = [
      makeFile(`${slug}/${slug}.js`, readFileSync(join(acDir, `${slug}/${slug}.js`), "utf8")),
      makeFile(`src/controls/${slug}.js`, readFileSync(join(acDir, `src/controls/${slug}.js`), "utf8")),
    ];
    if (existsSync(join(acDir, `${slug}/index.html`))) {
      files.push(makeFile(`${slug}/index.html`, readFileSync(join(acDir, `${slug}/index.html`), "utf8")));
    }
    if (idx === 0) {
      files.push(...sharedFiles);
    }

    const pageUrl = `https://aura-clash-ui.vercel.app/${slug}/`;
    out.push({
      id: `auraclash-${slug}`,
      name: it.title || `Aura Clash ${slug}`,
      nameZh,
      sourceId: "auraclash",
      sourceName: "Aura Clash UI",
      sourceUrl: "https://aura-clash-ui.vercel.app/",
      originalUrl: pageUrl,
      author: "Justin Finkelman",
      repo: "https://github.com/finktheartist/aura-clash-ui",
      license: "MIT",
      licenseUrl: "https://github.com/finktheartist/aura-clash-ui/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 Justin Finkelman",
      category,
      tags: ["Aura Clash UI", "气场特效", "格斗", "Web Components", "零依赖", "MIT", slug].filter((v, i, a) => a.indexOf(v) === i),
      description: descZh,
      descriptionEn: descEn,
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight: ["dropzone", "tabs", "toast", "meter", "slider", "hold"].includes(slug) ? 440 : 380,
      heavy: true,
      files,
      prompt: "",
      install: `<script type="module" src="/aura-clash-ui/${slug}/${slug}.js"></script>`,
      notice: [
        `MIT，Copyright (c) 2026 Justin Finkelman（100% 免费开源，无 Pro 档；零依赖 WebGL2 + Canvas2D 格斗作画 Web Component <aura-${slug}>，内置零延迟程序化 Web Audio 合成音效回退，完整共享引擎位于 src/engine/ 与 src/runtime.js；注册表另含 all 聚合包与 sounds 采样集）。`,
        `原页 ${pageUrl}。`,
        "仓库 https://github.com/finktheartist/aura-clash-ui。",
      ].join(""),
    });
  }
  return out;
}

/* =========================== 2. MOSE (95) =========================== */
function moseCategory(it) {
  const s = it.slug;
  if (["drift-voice", "signal-orb", "sound-island"].includes(s)) return "语音/光球";
  if (["ai-button", "progress-card", "ink-pool", "prompt-console", "think-trace", "agent-beam", "model-switch", "spark-bar"].includes(s)) return "AI 界面组件";
  if (["pulse-area", "metric-dial", "scroll-map", "revenue-flip", "chart-wave"].includes(s)) return "数据图表";
  if (["radial-tools", "orbit-cards", "tide-slider", "page-rail", "tab-morph", "dock-wave", "island-nav"].includes(s)) return "导航";
  if (["drop-zone", "search-field", "iris-lock", "upload-button", "filter-chip", "align-switch", "slider-glow", "otp-spark", "color-pour"].includes(s)) return "表单";
  if (it.group === "按钮与控件") return "按钮";
  if (it.group === "文字与排版") return "文字动效";
  if (it.group === "视觉背景") return "背景/Shader";
  if (it.group === "动效与交互") return "卡片";
  if (it.group === "工具与面板") return "卡片";
  return "卡片";
}

function normalizeZhSpacing(zh) {
  // Ensure spaces between multi-letter ASCII tokens and Han characters to satisfy verify-catalog.mjs
  return zh
    .replace(/([A-Za-z]{2,})([\p{Script=Han}])/gu, "$1 $2")
    .replace(/([\p{Script=Han}])([A-Za-z]{2,})/gu, "$1 $2")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function buildMose() {
  const moseDir = join(fetchDir, "Mose");
  const cat = JSON.parse(readFileSync(join(moseDir, "web/catalog.json"), "utf8"));
  const catEn = JSON.parse(readFileSync(join(moseDir, "web/catalog.en.json"), "utf8"));
  const finishJs = readFileSync(join(moseDir, "finish.js"), "utf8");
  const out = [];

  for (let idx = 0; idx < cat.length; idx++) {
    const it = cat[idx];
    const en = catEn[it.slug];
    if (!en) throw new Error(`Missing Mose catalog.en.json entry for ${it.slug}`);
    const jsPath = join(moseDir, "components", `${it.slug}.js`);
    const jsCode = readFileSync(jsPath, "utf8");

    const files = [makeFile(`components/${it.slug}.js`, jsCode)];
    if (idx === 0) {
      files.push(makeFile("finish.js", finishJs));
    }

    const pageUrl = `https://mose.lol/#${it.slug}`;
    out.push({
      id: `mose-${it.slug}`,
      name: it.title,
      nameZh: normalizeZhSpacing(it.zh),
      sourceId: "mose",
      sourceName: "Mose",
      sourceUrl: "https://mose.lol/",
      originalUrl: pageUrl,
      author: "Motion Kit contributors",
      repo: "https://github.com/hemoouren/Mose",
      license: "MIT",
      licenseUrl: "https://github.com/hemoouren/Mose/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 Motion Kit contributors",
      category: moseCategory(it),
      tags: ["Mose", "动效组件", "Web Components", "零依赖", "提示词", "MIT", it.slug].filter((v, i, a) => a.indexOf(v) === i),
      description: it.desc,
      descriptionEn: en.desc,
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight: 420,
      heavy: false,
      files,
      prompt: it.prompt || "",
      promptEn: en.prompt || "",
      install: `<script src="/mose/components/${it.slug}.js"></script>`,
      notice: [
        `MIT，Copyright (c) 2026 Motion Kit contributors（100% 免费开源，无 Pro 档；独立开放式 Shadow DOM 自定义元素 <motion-${it.slug}>，内置官方中英双语 AI 复刻提示词，第三方摄影/字体/图标署名保留于 LICENSES/Mose-NOTICES.txt）。`,
        `原页 ${pageUrl}。`,
        "仓库 https://github.com/hemoouren/Mose。",
      ].join(""),
    });
  }
  return out;
}

/* =========================== 3. 1ST-POUF (71) =========================== */
const POUF_META = {
  "base": ["1st-Pouf 粉彩黏土主题样式", "卡片", "核心 Tailwind v4 @theme 与 @utility 黏土拟态基础样式表 pouf.css，定义全套粉彩色盘、内高光、底影与按压回弹机制。", "Core Tailwind v4 @theme and @utility claymorphism stylesheet (pouf.css) defining pastel palette tokens, inner highlights, cushion depth, and press-in states."],
  "tone": ["粉彩色调令牌映射模块", "卡片", "为 1st-Pouf 全部原语提供统一 pastel 语气色（pink、purple、blue、mint、yellow、orange、neutral）类型与表面映射的工具模块。", "Shared pastel tone token definitions and class mappings unifying pink, purple, blue, mint, yellow, orange, and neutral surfaces across 1st-Pouf."],
  "numberinput-math": ["数值输入精度步进算法", "表单", "处理浮点精度、范围钳制、步长对齐与键盘增量解析的纯 TypeScript 数值步进辅助库。", "Pure TypeScript numeric stepping, clamping, and decimal precision helpers powering 1st-Pouf NumberInput controls."],
  "alert-bell": ["粉彩通知铃铛气泡", "导航", "带未读计数徽章与柔软黏土弹出通知列表的 Radix Popover 交互通知铃铛组件。", "Claymorphic notification bell with unread count badge and cushioned Radix Popover alert feed."],
  "aspect-ratio": ["黏土比例画框容器", "卡片", "基于 Radix AspectRatio 的圆润比例容器，以软垫边框与一致宽高比呈现媒体和插画。", "Cushioned Radix AspectRatio frame maintaining crisp media proportions inside pastel clay borders."],
  "avatar": ["圆润粉彩用户头像", "卡片", "基于 Radix Avatar 的软糯圆形头像组件，支持多粉彩底色首字母回退与图片加载。", "Soft pastel Radix Avatar component with chunky rounded depth and ink-on-pastel fallback initials."],
  "bottom-nav": ["移动端粉彩底栏导航", "导航", "面向移动端视口的黏土拟态底部导航栏，集成高亮当前项与溢出菜单抽屉。", "Mobile-first claymorphic bottom navigation bar with active tone pillows and overflow sheet support."],
  "breadcrumb": ["粉彩层级面包屑", "导航", "以清晰墨色排版与柔和分隔符标示页面路径层级的无障碍面包屑导航。", "Accessible breadcrumb trail styled with crisp ink typography and soft pastel hover pills."],
  "button": ["软垫按压黏土按钮", "按钮", "具备饱满圆角、内高光立体浮起与物理下陷按压反馈的 CVA 多色调黏土按钮与图标按钮。", "Chunky claymorphic Button and IconButton with pastel tones, inner highlight cushion, and tactile press-in depth."],
  "charts": ["粉彩黏土数据图表套件", "数据图表", "基于 Recharts 封装的 AreaChart、BarChart、LineChart 与 PieChart 粉彩立体图表集合。", "Recharts-powered pastel claymorphism chart suite including AreaChart, BarChart, LineChart, and PieChart."],
  "checkbox": ["弹性软垫复选框", "表单", "基于 Radix Checkbox 的柔和厚边复选框，勾选时呈现饱满糖果色填充与利落勾号。", "Cushioned Radix Checkbox with chunky pastel borders, accessible states, and crisp ink checkmarks."],
  "controls": ["粉彩交互控件全家桶", "表单", "集成 Select、Switch、Tooltip、Dialog、Confirm 与 Combobox 六大 Radix 软垫交互原语的综合模块。", "Complete Radix claymorphism control pack unifying Select, Switch, Tooltip, Dialog, Confirm, and Combobox."],
  "cta": ["粉彩行动召唤横幅", "卡片", "面向落地页的高对比度粉彩软垫 CTA 横幅，突出主标题、说明与双按钮引导。", "High-contrast pastel claymorphism call-to-action banner pairing bold display copy with tactile action buttons."],
  "disclosure": ["标签页手风琴与折叠面板", "导航", "基于 Radix 打造的 Tabs、Accordion 与 Collapsible 三合一内容展开收起组件集。", "Radix-backed Tabs, Accordion, and Collapsible disclosure suite rendered with cushioned pastel depth."],
  "error-boundary": ["黏土风错误边界兜底卡", "卡片", "捕获子树渲染异常并呈现友好软垫故障卡片与一键重试按钮的 React 错误边界组件。", "Resilient React ErrorBoundary rendering a friendly claymorphic recovery card with reset actions."],
  "feedback": ["空态骨架屏与错误提示", "加载动画", "包含 Empty 空状态占位、Skeleton 柔和加载骨架与 ErrorNote 内联故障提示的反馈三件套。", "Feedback trio providing cushioned Empty states, pulsing pastel Skeleton loaders, and inline ErrorNote banners."],
  "footer": ["多列粉彩站点页脚", "导航", "支持多栏链接分组、品牌简介与版权信息的软糯黏土风格页面页脚组件。", "Structured multi-column claymorphic site footer with brand summary, link groups, and legal notes."],
  "hover-card": ["悬停粉彩预览浮卡", "卡片", "基于 Radix HoverCard 的悬停浮现信息卡，以厚实圆角与柔影展示用户或条目摘要。", "Radix HoverCard surfacing rich pastel clay summary cards smoothly on pointer hover or focus."],
  "icon": ["Tabler 语义图标封装", "按钮", "统一封装常用 @tabler/icons-react 图标名称与尺寸比例的轻量语义图标组件。", "Consistent semantic Icon wrapper mapping named UI glyphs to crisp @tabler/icons-react strokes."],
  "input": ["凹陷软垫表单输入框", "表单", "包含 Field、Input 与 Textarea 的内嵌凹槽黏土输入控件，兼具清晰聚焦环与校验提示。", "Recessed claymorphic Field, Input, and Textarea primitives with clear ink labels and focus depth."],
  "layout": ["黏土排版布局原语集", "卡片", "提供 Stack、Row、Spacer、Grid、Shell 与 Sidebar 六大结构原语的无 className 布局系统。", "Declarative Stack, Row, Spacer, Grid, Shell, and Sidebar layout primitives driving every 1st-Pouf screen."],
  "media": ["柔光徽章斑点与图注", "卡片", "聚合 Blob 装饰图形、Badge 糖果徽章、Dot 状态圆点与 Figure 图注容器的媒体装饰模块。", "Visual accent pack combining Blob ornaments, pastel Badge pills, status Dot markers, and Figure frames."],
  "menu": ["下拉与右键黏土菜单", "导航", "基于 Radix 封装的 DropdownMenu 与 ContextMenu 双菜单组件，带软垫浮层与分组分隔线。", "Radix DropdownMenu and ContextMenu rendered inside cushioned pastel floating popovers."],
  "menubar": ["桌面级粉彩顶部菜单栏", "导航", "支持键盘漫游与多菜单联动的 Radix Menubar 软垫桌面应用菜单条。", "Keyboard-accessible Radix Menubar styling desktop-grade cascading command menus as pastel cushions."],
  "nav-link": ["高亮胶囊导航链接", "导航", "适配侧栏与顶栏的多色调激活态黏土导航链接项，内置图标与当前页强调。", "Tone-coded claymorphic NavLink with crisp icon pairing and cushioned active-route styling."],
  "navbar": ["粉彩黏土顶部导航栏", "导航", "包含品牌标识、主导航链接与操作槽位的响应式黏土风主站顶栏组件。", "Responsive claymorphic top navigation bar combining brand mark, primary links, and action slots."],
  "number-input": ["软垫加减数值输入框", "表单", "集成加减按压按钮、键盘步进与 numberinput-math 精度控制的粉彩数字输入控件。", "Tactile numeric stepper input combining cushioned +/- buttons with precision numberinput-math helpers."],
  "pagination": ["粉彩页码分页导航", "导航", "以独立软垫圆角按键呈现页码、省略号与前后翻页的交互分页器。", "Cushioned pagination controls featuring tactile page pills, ellipsis markers, and prev/next buttons."],
  "progress": ["糖果色软垫进度条", "加载动画", "基于 Radix Progress 的凹槽轨道与饱满粉彩填充条，清晰呈现任务完成进度。", "Radix Progress bar pairing a recessed pastel track with a plump cushioned completion fill."],
  "radio-group": ["粉彩软垫单选按钮组", "表单", "基于 Radix RadioGroup 的立体圆点单选列表，选中时凸显柔和糖果色内核与高对比标签。", "Accessible Radix RadioGroup with chunky clay rings, pastel checked dots, and high-contrast ink labels."],
  "readout": ["KPI 指标与数值读数卡", "数据图表", "提供 Stat 指标卡与 Metric 紧凑读数两款仪表板核心数据呈现组件。", "Dashboard readout primitives (Stat and Metric) highlighting KPI values, deltas, and pastel accent tones."],
  "scroll-area": ["粉彩自定义滚动区域", "滚动动效", "基于 Radix ScrollArea 打造的圆润糖果滚动条与平滑裁剪视口容器。", "Radix ScrollArea featuring a chunky rounded pastel scrollbar thumb inside a clean clipped viewport."],
  "segmented": ["粉彩胶囊分段选择器", "导航", "带丝滑高亮滑块与柔和按压反馈的多选项黏土风分段控制条。", "Tactile segmented control sliding a cushioned pastel highlight across mutually exclusive options."],
  "separator": ["柔和黏土分隔线", "卡片", "基于 Radix Separator 的水平/垂直柔和分割线，清晰划分卡片与列表区块。", "Subtle Radix Separator dividing claymorphic panels and menus horizontally or vertically."],
  "sheet": ["滑入式粉彩侧边抽屉", "导航", "基于 Radix Dialog 实现的左右侧滑抽屉浮层，以厚实圆角软垫承载二级操作与表单。", "Slide-over claymorphic Sheet drawer built on Radix Dialog for secondary navigation and forms."],
  "slider": ["粉彩软垫范围滑块", "表单", "基于 Radix Slider 的饱满圆形滑块与凹槽导轨，支持顺滑拖拽与键盘微调。", "Radix Slider combining a recessed pastel track with a plump pressable clay thumb."],
  "status": ["状态徽标新鲜度与横幅", "卡片", "包含 Status 语义状态标、Freshness 相对时间戳与 ModeBanner 模式提示条的状态组件组。", "Operational status pack combining Status pills, relative-time Freshness badges, and ModeBanner callouts."],
  "surface": ["软垫立体卡片与行卡片", "卡片", "1st-Pouf 最核心的 Card 与 RowCard 黏土容器，呈现饱满大圆角、内高光与悬浮底影。", "Signature claymorphic Card and RowCard containers with oversized radii, inner highlights, and pillowy shadows."],
  "table": ["粉彩软垫数据表格", "数据图表", "带清晰表头、柔和行间隔与高可读墨色排版的结构化数据表格组件。", "Structured data Table styled with cushioned borders, soft row hover tones, and crisp ink legibility."],
  "text": ["墨色高对比排版组件集", "文字动效", "包含 Heading、Text、Highlight 荧光标注与 Eyebrow 眉标的粉彩高对比排版系统。", "High-contrast ink typography primitives: Heading, Text, pastel Highlight marks, and Eyebrow kickers."],
  "toast": ["粉彩轻提示卡片原语", "卡片", "基于 Radix Toast 的单条通知气泡与视口容器，支持多语义色调与操作按钮。", "Radix Toast notification card and viewport supporting severity tones and inline action buttons."],
  "toaster": ["全局轻提示调度器", "卡片", "提供 toast() 与 dismissToast() 命令式调用接口的全局粉彩通知栈挂载器。", "Imperative toast() notification manager and Toaster stack rendering cushioned pastel alerts."],
  "toggle": ["粉彩黏土切换按钮组", "按钮", "基于 Radix ToggleGroup 的单选/多选软垫按钮组，按下即刻呈现清晰凹陷激活态。", "Radix ToggleGroup styling single or multi-select toolbar buttons with tactile pressed clay states."],
  "dashboard": ["粉彩黏土数据仪表板", "数据图表", "完整后台总览区块：含侧边导航、KPI 指标行、面积趋势图表与交互订单数据表。", "Complete claymorphic dashboard block featuring sidebar navigation, KPI stat row, area chart, and orders table."],
  "login": ["粉彩黏土登录页区块", "表单", "精致认证登录界面区块，集成品牌标识、表单校验输入框、记住登录与主操作按钮。", "Cushioned pastel authentication screen block with brand header, validated fields, and tactile submit controls."],
  "settings": ["多标签系统设置页区块", "表单", "带标签页分区、开关、下拉选择与保存反馈的完整应用设置页面区块。", "Multi-tabbed settings workspace block organizing profile inputs, switches, selects, and save actions."],
  "chat": ["粉彩双栏即时聊天区块", "AI 界面组件", "左侧会话列表叠加右侧实时消息流与输入发送栏的黏土风即时通讯界面。", "Two-pane claymorphic messaging block pairing a conversation roster with a live message thread and composer."],
  "game": ["粉彩糖果游戏 HUD 区块", "游戏 UI", "包含积分面板、生命值/经验值进度条、任务徽章与玩家排行榜的趣味游戏界面区块。", "Playful pastel game HUD block with score counters, health and XP bars, achievements, and a leaderboard."],
  "pricing": ["三档订阅定价页区块", "卡片", "支持月付/年付切换、推荐方案高亮与功能核对清单的三列粉彩定价卡片区块。", "Three-tier claymorphic pricing comparison block with billing toggle, highlighted plan, and feature checklists."],
  "blog": ["粉彩杂志博客列表区块", "卡片", "包含头图精选文章、分类筛选与多列文章卡片网格的内容发布主页区块。", "Editorial blog index block showcasing a featured lead article alongside a cushioned pastel post grid."],
  "profile": ["个人主页与资料卡区块", "卡片", "整合大头像、核心统计指标、成就徽章与标签页动态流的个人资料页面区块。", "User profile workspace block combining avatar hero, key stats, badges, and tabbed activity views."],
  "kanban": ["可拖拽粉彩看板区块", "导航", "基于 @dnd-kit/core 实现跨列拖拽、优先级标签与成员指派的交互任务看板区块。", "Interactive @dnd-kit/core Kanban board block with draggable task cards, priority pills, and assignees."],
  "music": ["粉彩唱片音乐播放器区块", "卡片", "含专辑封面、进度拖动条、切歌控制与待播队列的软垫风格正在播放界面。", "Claymorphic now-playing music player block with album art, interactive scrubber, transport buttons, and queue."],
  "feed": ["社交动态信息流区块", "卡片", "集成发帖编辑框、图文动态流与点赞互动反馈的柔和粉彩社交广场区块。", "Social stream block pairing a live post composer with cushioned feed cards and interactive reactions."],
  "todo": ["粉彩待办清单应用区块", "表单", "支持新建任务、状态筛选、勾选完成与剩余计数的交互式黏土待办事项区块。", "Interactive checklist workspace block supporting task creation, status filtering, and instant completion."],
  "onboarding": ["多步骤新手引导向导区块", "表单", "结合顶部进度条、分步表单与上/下一步导航的平滑产品入驻向导区块。", "Multi-step onboarding wizard block combining a live progress bar with guided pastel setup steps."],
  "weather": ["粉彩天气预报卡片区块", "数据图表", "展示实时气温体感、逐小时变化与未来五日预报的立体软垫气象卡片区块。", "Cushioned weather dashboard card presenting current conditions, hourly outlook, and a 5-day forecast."],
  "quiz": ["交互测验答题卡区块", "游戏 UI", "内置题目进度条、实时判分、选项高亮与结算反馈的趣味互动答题卡区块。", "Interactive quiz card block featuring progress tracking, instant option scoring, and summary feedback."],
  "landing": ["完整粉彩品牌着陆页区块", "卡片", "涵盖顶栏导航、首屏 Hero、社交背书、特性网格、定价与页脚的一站式营销页区块。", "Full marketing landing route block uniting navbar, hero, social proof, features, pricing, CTA, and footer."],
  "storefront": ["粉彩电商商城主页区块", "卡片", "带站内导航、商品分类检索与可交互购物车抽屉的完整零售商店区块。", "Complete claymorphic commerce storefront block with catalog filtering, product cards, and a working cart."],
  "support": ["客服工单工作台区块", "导航", "含应用壳层、队列筛选器、工单详情与快速回复面板的客户支持工作台区块。", "Customer support desk workspace block with app chrome, queue filters, ticket details, and reply tools."],
  "inbox": ["粉彩双栏收件箱区块", "导航", "左侧邮件列表联动右侧阅读与操作栏的桌面级粉彩收件箱界面区块。", "Desktop email inbox block combining a filterable message list with a cushioned reading and reply pane."],
  "calendar": ["日程议程日历区块", "导航", "支持日期前后切换与时段事件卡片排布的柔和黏土风格日程表区块。", "Day agenda calendar block with working date navigation and tone-coded schedule cards."],
  "contact": ["高信任联系表单区块", "表单", "整合联系渠道信息、内联校验表单与提交确认反馈的友好品牌联络区块。", "High-trust contact section block pairing support info with inline-validated inputs and submission state."],
  "testimonials": ["客户故事轮播见证区块", "卡片", "支持标签筛选、关键指标背书与无障碍翻页切换的粉彩客户证言轮播区块。", "Filterable customer-story testimonial carousel block highlighting outcomes with accessible controls."],
  "crm": ["客户关系管理 CRM 区块", "数据图表", "集成了响应式应用壳层、生命周期筛选、客户详情与联系记录的完整 CRM 工作台。", "Full customer CRM workspace block featuring responsive chrome, lifecycle filters, search, and account records."],
  "inventory": ["库存管理工作台区块", "数据图表", "支持商品搜索、库存状态筛选、可排序数据表与补货提醒的完整仓储管理区块。", "Inventory management workspace block with searchable stock filters, sortable table, and restock status."],
  "editorial": ["内容编辑排期工作台区块", "导航", "串联草稿、审校、排期到发布的完整编辑部内容流转管理界面区块。", "Editorial publishing desk block managing stories cleanly from draft and review through scheduled release."],
  "course": ["在线课程学习仪表板区块", "卡片", "提供章节大纲、完成度勾选、进度条与学习笔记的粉彩教育工作台区块。", "Learning workspace course dashboard block combining a lesson outline, completion toggles, and progress stats."],
  "event": ["活动签到现场工作台区块", "导航", "集成参会者搜索、到场状态筛选、统计摘要与一键签到的实时活动管理区块。", "Live event check-in workspace block with attendee search, attendance filters, summary stats, and check-in actions."],
  "booking": ["预约排期流程页区块", "表单", "包含站点顶栏、服务项选择、时段排期、联系信息与确认页的完整在线预约区块。", "Complete service-booking route block with site chrome, time-slot scheduling, contact form, and confirmation."],
};

function findPoufDemoFiles(poufDir, slug) {
  const demosDir = join(poufDir, "registry/pouf/demos");
  const candidates = {
    "menu": ["dropdown-menu.tsx", "context-menu.tsx"],
    "toggle": ["toggle-group.tsx"],
  }[slug] || [`${slug}.tsx`];
  const out = [];
  for (const name of candidates) {
    const full = join(demosDir, name);
    if (existsSync(full)) {
      out.push(makeFile(`registry/pouf/demos/${name}`, readFileSync(full, "utf8")));
    }
  }
  return out;
}

function buildFirstPouf() {
  const poufDir = join(fetchDir, "1st-pouf");
  const reg = JSON.parse(readFileSync(join(poufDir, "registry.json"), "utf8"));
  const out = [];

  // Shared barrel + demo harness files attached to `base` (idx 0) so CI can reconstruct everything offline
  const baseExtras = [
    "registry/pouf/index.ts",
    "registry/pouf/demos/types.ts",
    "registry/pouf/demos/interact.ts",
    "registry/pouf/demos/core-index.ts",
    "registry/pouf/demos/index.ts",
  ].map((rel) => makeFile(rel, readFileSync(join(poufDir, rel), "utf8")));

  for (let idx = 0; idx < reg.items.length; idx++) {
    const it = reg.items[idx];
    const slug = it.name;
    const meta = POUF_META[slug];
    if (!meta) throw new Error(`Missing POUF_META for ${slug}`);
    const [nameZh, category, descZh, descEn] = meta;

    const files = (it.files || []).map((f) =>
      makeFile(f.path, readFileSync(join(poufDir, f.path), "utf8")),
    );
    if (it.type === "registry:ui") {
      files.push(...findPoufDemoFiles(poufDir, slug));
    }
    if (idx === 0) {
      files.push(...baseExtras);
    }

    const isBlock = it.type === "registry:block";
    const isStyleOrLib = it.type === "registry:style" || it.type === "registry:lib";
    const pageUrl = isBlock
      ? `https://1st-pouf.worksonmy.dev/blocks#${slug}`
      : isStyleOrLib
        ? "https://1st-pouf.worksonmy.dev/docs"
        : `https://1st-pouf.worksonmy.dev/components#${slug}`;

    out.push({
      id: `firstpouf-${slug}`,
      name: it.title || slug,
      nameZh,
      sourceId: "firstpouf",
      sourceName: "1st-Pouf",
      sourceUrl: "https://1st-pouf.worksonmy.dev/",
      originalUrl: pageUrl,
      author: "Mojtaba Beheshti",
      repo: "https://github.com/moji2002/1st-pouf",
      license: "MIT",
      licenseUrl: "https://github.com/moji2002/1st-pouf/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 Mojtaba Beheshti",
      category,
      tags: [
        "1st-Pouf",
        "黏土拟态",
        "粉彩",
        "MIT",
        ...(isBlock ? ["区块"] : []),
        ...(isStyleOrLib ? ["设计令牌"] : []),
        slug,
      ].filter((v, i, a) => a.indexOf(v) === i),
      description: descZh,
      descriptionEn: descEn,
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight: isBlock ? 540 : ["charts", "table", "controls", "disclosure", "navbar", "footer", "sheet", "menubar", "base"].includes(slug) ? 460 : 380,
      heavy: false,
      files,
      prompt: "",
      install: `npx shadcn@latest add https://1st-pouf.worksonmy.dev/r/${slug}.json`,
      notice: [
        "MIT，Copyright (c) 2026 Mojtaba Beheshti（100% 免费开源，无 Pro 档；粉彩黏土拟态设计系统，视觉语言改编自 MIT 许可的 novusgfx/retro-design-system 39-claymorphism，基于 Radix UI、CVA、Recharts 与 Tailwind v4）。",
        `原页 ${pageUrl}。`,
        "仓库 https://github.com/moji2002/1st-pouf。",
      ].join(""),
    });
  }
  return out;
}

/* =========================== MERGE INTO items.json =========================== */
const itemsPath = join(root, "src/data/items.json");
const existing = JSON.parse(readFileSync(itemsPath, "utf8"));
const filtered = existing.filter((it) => !["auraclash", "mose", "firstpouf"].includes(it.sourceId));

const auraItems = buildAuraClash();
const moseItems = buildMose();
const poufItems = buildFirstPouf();

const merged = [...filtered, ...auraItems, ...moseItems, ...poufItems];
writeFileSync(itemsPath, JSON.stringify(merged, null, 2) + "\n");

console.log(
  `Added Aura Clash UI (${auraItems.length}), Mose (${moseItems.length}), 1st-Pouf (${poufItems.length}) -> total ${merged.length} items (was ${filtered.length}).`,
);
