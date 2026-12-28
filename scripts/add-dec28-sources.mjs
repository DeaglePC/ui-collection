/**
 * Add 3 verified 100% free MIT UI component libraries to src/data/items.json:
 *   1. Gallium    (42 exported liquid-metal React components + single-context WebGL2 renderer & prefixed tokens)
 *   2. Clackables (143 free MIT 3D interactive toy components + 8-module Three.js/WebAudio engine; NO paid items)
 *   3. Wizardcn   (82 free MIT components, blocks & visual UI/FX pieces + 7 shared tokens/cores/foundations)
 *
 * Usage:
 *   FETCH_DIR=/tmp/yuanji-fetch-dec28 node scripts/add-dec28-sources.mjs
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const fetchDir = process.env.FETCH_DIR || "/tmp/yuanji-fetch-dec28";

function langOf(path) {
  if (path.endsWith(".tsx")) return "tsx";
  if (path.endsWith(".ts")) return "ts";
  if (path.endsWith(".jsx")) return "jsx";
  if (path.endsWith(".js")) return "js";
  if (path.endsWith(".css")) return "css";
  if (path.endsWith(".json")) return "json";
  if (path.endsWith(".md")) return "markdown";
  return "text";
}

function makeFile(path, content) {
  return { path, language: langOf(path), content };
}

function kebab(name) {
  return name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

/* =========================== 1. GALLIUM (42) =========================== */
const GALLIUM_COMPONENTS = [
  ["Button", "液态金属按钮", "按钮", "单上下文 WebGL2 渲染的液态镓金属按钮，按压时呈现物理弹簧形变与环境反光。", "Liquid-metal action button rendered through a single WebGL2 context with spring press physics and environment reflections."],
  ["Toggle", "液态金属开关", "表单", "液态金属质感拨动开关，切换时金属液滴沿凹槽弹性滑动并融合高光。", "Liquid-metal toggle switch whose molten bead glides along a recessed groove with spring physics."],
  ["Segmented", "液态分段选择器", "导航", "多视图原地切换的分段控件，选中金属液珠在选项间顺滑拉丝与回弹。", "Segmented control switching between peer views with a flowing liquid-metal thumb."],
  ["Slider", "液态金属滑块", "表单", "沿凹槽拖动调节单值或区间的液态金属滑块，带有动态弯月面高光与惯性。", "Liquid-metal single or range slider with dynamic meniscus highlights along a recessed track."],
  ["Pool", "液态金属聚焦池", "卡片", "承载核心指标、状态或短标题的大面积液态镓金属池，随光标呈现柔和环境反射。", "Large liquid-gallium puddle that frames a focal metric, status, or short title with ambient reflections."],
  ["Glyph", "铬金装饰徽章", "卡片", "用于品牌瞬间、空状态与确认反馈的立体液态铬金矢量图形。", "Decorative liquid-chrome glyph for brand moments, empty states, and confirmations."],
  ["Badge", "液态金属徽标", "卡片", "用于列表、表格与顶栏的紧凑状态标签，支持金属合金与语义色调。", "Compact status label for lists, tables, and headers with alloy and semantic tones."],
  ["TextField", "液态单行输入框", "表单", "带标签、提示与错误状态的单行文本输入框，聚焦时呈现金属焦点框。", "Single-line text input with label, hint, validation error, and metallic focus ring."],
  ["Checkbox", "液态复选框", "表单", "勾选时涌现液态金属滴与对勾形变的复选框控件，支持不确定态。", "Checkbox with molten bead spring feedback and indeterminate state support."],
  ["RadioGroup", "液态单选组", "表单", "保持所有选项可见的单选按钮组，切换时金属珠在选项槽间弹性落位。", "Radio group keeping every option visible while a liquid-metal bead settles on the selection."],
  ["Progress", "液态金属进度条", "加载动画", "展示任务完成度或不定长运行状态的液态金属进度条，具备流动高光。", "Determinate or indeterminate liquid-metal progress bar with flowing specular highlights."],
  ["Spinner", "液态金属加载环", "加载动画", "进度不可测时旋转流动的液态镓环形加载指示器。", "Liquid-gallium orbital spinner for open-ended loading states."],
  ["Toast", "液态轻提示条", "卡片", "确认已完成操作的单行轻提示条，支持色调区分与关闭动作。", "One-line toast notification confirming a completed action with dismiss support."],
  ["Dialog", "液态模态对话框", "卡片", "基于原生 dialog 元素的模态决策窗口，支持焦点陷阱与平滑进出动效。", "Modal decision window built on the native dialog element with focus trapping and transitions."],
  ["Menu", "液态下拉菜单", "导航", "基于 Floating UI 定位的操作与设置下拉菜单，支持键盘导航与分组。", "Floating action and settings menu positioned with Floating UI and full keyboard navigation."],
  ["Tooltip", "液态提示气泡", "卡片", "悬停或键盘聚焦控件时浮现的简短提示气泡，自动避让视口边界。", "Short contextual hint anchored to a trigger on hover or keyboard focus."],
  ["Popover", "液态弹出面板", "卡片", "锚定于触发器的非模态浮层面板，适合筛选条件、短表单或详情卡片。", "Non-modal floating panel anchored to a trigger for filters, compact forms, or details."],
  ["Select", "液态下拉选择框", "表单", "展开选项列表并支持键盘检索的下拉选择控件。", "Accessible select control opening a keyboard-navigable option menu."],
  ["Toaster", "液态通知堆叠区", "卡片", "托管 toast() 命令式通知队列的固定堆叠区域，支持多条自动收起。", "Fixed notification viewport managing stacked imperative toasts triggered via toast()."],
  ["Tabs", "液态标签页", "导航", "在同一主题的多个并列视图间切换的标签页组件，带金属滑动指示器。", "Tabbed view switcher with a liquid-metal active indicator across peer panels."],
  ["ScrollArea", "液态滚动区域", "滚动动效", "使用液态金属细轨滚动条替代浏览器默认滚动条的内容滚动容器。", "Scrollable container replacing native scrollbars with custom Gallium metal tracks."],
  ["ToggleGroup", "液态切换按钮组", "按钮", "支持单选或多选的并排金属开关按钮组，适合工具栏格式切换。", "Row of liquid-metal toggle buttons supporting single or multiple active options."],
  ["Accordion", "液态手风琴面板", "导航", "多段可折叠展开的内容手风琴，标题栏平滑响应展开与键盘操作。", "Collapsible list of sections whose headers expand and collapse smoothly."],
  ["Drawer", "液态侧边抽屉", "导航", "从视口边缘滑出的模态抽屉面板，适合详情查看、筛选器与设置项。", "Modal drawer sliding from a viewport edge for details, filters, and settings."],
  ["Alert", "液态内联提示", "卡片", "常驻页面的内联状态提示条，支持信息、成功、警告与错误语义及关闭按钮。", "Inline status banner for info, success, warning, and error states with optional dismiss."],
  ["Card", "哑光液态卡片", "卡片", "承托单条内容的哑光材质容器，内置媒体、标题、描述与操作区槽位。", "Matte surface container for an item with structured media, title, body, and action slots."],
  ["Textarea", "液态多行文本域", "表单", "支持标签、校验提示与实时剩余字数统计的多行文本输入框。", "Multi-line text area with label, hint, error state, and live character counter."],
  ["Field", "表单字段容器", "表单", "为无自带标签的控件统一包裹标签、说明文案与错误提示的字段外壳。", "Field wrapper pairing a label, hint, and error message around any form control."],
  ["NumberInput", "液态数字步进器", "表单", "带加减金属按钮与方向键步进能力的哑光数值输入框。", "Matte numeric input with decrement/increment buttons and spinbutton keyboard support."],
  ["Skeleton", "金属光泽骨架屏", "加载动画", "内容加载期间占位的哑光骨架组件，附带柔和扫光过渡。", "Matte loading placeholder preserving layout geometry while content streams in."],
  ["Avatar", "液态金属头像", "卡片", "展示人物照片或在缺省时自动生成金属质感首字母的圆形头像。", "Circular avatar rendering a portrait or metallic initials fallback."],
  ["Breadcrumbs", "层级面包屑", "导航", "展示当前页面在层级结构中位置的面包屑导航，支持长路径折叠展开。", "Hierarchical link trail with automatic middle-level collapsing."],
  ["NavList", "侧栏导航列表", "导航", "适用于侧边栏、抽屉或底部栏的主导航链接列表，清晰标识当前激活页。", "Primary navigation list for sidebars or drawers with active-item indication."],
  ["Pagination", "液态分页器", "导航", "在长列表或数据表的多页码之间跳转的分页控件，支持省略号与上下页。", "Numbered pagination control with previous/next triggers and ellipsis ranges."],
  ["Stepper", "多步骤流程条", "导航", "以金属节点与连线清晰展示已知流程各阶段状态的步骤条组件。", "Multi-step progress indicator showing completed, active, and upcoming stages."],
  ["DataTable", "液态数据表格", "数据图表", "基于原生 table 的交互数据表，支持排序、多选、工具栏、空态与分页。", "Interactive native-table DataTable with sorting, row selection, toolbar, loading, and pagination."],
  ["Combobox", "可搜索组合框", "表单", "支持边输入边过滤与单选/多选的长列表组合选择框。", "Filterable combobox supporting single or multiple selections from long option lists."],
  ["DateRangePicker", "日期区间选择器", "表单", "支持单日与日期区间选择的弹出日历，内置快捷日期预设。", "Calendar popover for picking a single date or date range with quick presets."],
  ["CommandPalette", "液态命令面板", "导航", "快捷键唤起的模态全局命令检索框，支持分组过滤与键盘执行。", "Modal command search palette with grouped actions and full keyboard execution."],
  ["AppShell", "应用仪表盘框架", "导航", "含可折叠侧边栏、吸顶顶栏、主内容地标与跳转链接的哑光应用外壳。", "Dashboard layout shell with collapsible sidebar rail, sticky topbar, and main landmark."],
  ["Stat", "关键指标磁贴", "数据图表", "以等宽数字突出展示关键数值、涨跌变化、说明与迷你折线图的指标卡片。", "Key metric tile with tabular figures, trend delta, hint, and optional sparkline."],
  ["EmptyState", "空状态占位视图", "卡片", "用于无数据、无筛选结果或加载失败重试场景的金属徽标空状态面板。", "Empty state panel with metallic glyph, guidance copy, and primary retry or create actions."],
];

function buildGallium() {
  const gDir = join(fetchDir, "repos/gallium");
  const rendererDir = join(gDir, "src/renderer");
  const compDir = join(gDir, "src/components");

  const sharedFiles = [
    makeFile("src/index.ts", readFileSync(join(gDir, "src/index.ts"), "utf8")),
    makeFile("src/provider.ts", readFileSync(join(gDir, "src/provider.ts"), "utf8")),
    makeFile("src/types.ts", readFileSync(join(gDir, "src/types.ts"), "utf8")),
    makeFile("src/gallium.global.d.ts", readFileSync(join(gDir, "src/gallium.global.d.ts"), "utf8")),
    ...readdirSync(rendererDir).sort().map((f) => makeFile(`src/renderer/${f}`, readFileSync(join(rendererDir, f), "utf8"))),
    ...["dayBeads.ts", "glyphShapes.ts", "glyphSilhouettes.ts", "modal.ts", "rowBead.ts", "surfaceAlloy.ts", "toastStore.ts"]
      .filter((f) => existsSync(join(compDir, f)))
      .map((f) => makeFile(`src/components/${f}`, readFileSync(join(compDir, f), "utf8"))),
    makeFile("dist/tokens.prefixed.css", readFileSync(join(gDir, "dist/tokens.prefixed.css"), "utf8")),
    makeFile("dist/gallium.css", readFileSync(join(gDir, "dist/gallium.css"), "utf8")),
    makeFile("dist/looks.prefixed.css", readFileSync(join(gDir, "dist/looks.prefixed.css"), "utf8")),
  ];

  const out = [];
  for (const [compName, nameZh, category, descZh, descEn] of GALLIUM_COMPONENTS) {
    const slug = kebab(compName);
    const files = [
      makeFile(`src/components/${compName}.ts`, readFileSync(join(compDir, `${compName}.ts`), "utf8")),
    ];
    const cssPath = join(gDir, "dist/css", `${slug}.css`);
    if (existsSync(cssPath)) {
      files.push(makeFile(`dist/css/${slug}.css`, readFileSync(cssPath, "utf8")));
    }
    if (slug === "button") {
      files.push(...sharedFiles);
    }

    const pageUrl = `https://galliumui.dev/components/${slug}`;
    out.push({
      id: `gallium-${slug}`,
      name: compName,
      nameZh,
      sourceId: "gallium",
      sourceName: "Gallium",
      sourceUrl: "https://galliumui.dev/",
      originalUrl: pageUrl,
      author: "The Gallium authors",
      repo: "https://github.com/Sheikh566/gallium",
      license: "MIT",
      licenseUrl: "https://github.com/Sheikh566/gallium/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 The Gallium authors",
      category,
      tags: ["Gallium", "液态金属", "WebGL2", "弹簧", "MIT", slug].filter((v, i, a) => a.indexOf(v) === i),
      description: descZh,
      descriptionEn: descEn,
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight: ["app-shell", "data-table", "date-range-picker", "command-palette"].includes(slug) ? 520 : 420,
      heavy: true,
      files,
      prompt: "",
      install: "npm install @galliumui/react",
      notice: [
        "MIT，Copyright (c) 2026 The Gallium authors。",
        `原页 ${pageUrl}。`,
        "仓库 https://github.com/Sheikh566/gallium。",
        "共享单上下文 WebGL2 渲染器（src/renderer/）、GalliumProvider 与前缀化 CSS 令牌随源集一并收录。依赖：@floating-ui/dom。",
      ].join(""),
    });
  }
  return out;
}

/* =========================== 2. CLACKABLES (143) =========================== */
const CLACKABLES_META = {
  "laptop": ["翻盖笔记本电脑", "卡片", "点击掀起屏幕并展示自定义页面画面的 3D 翻盖笔记本电脑玩具。"],
  "desk-lamp": ["拉绳书桌台灯", "按钮", "轻拉金属拉绳即发出清脆咔嗒声并点亮暖光的 3D 台灯交互件。"],
  "business-card": ["翻转立体名片", "卡片", "轻点或拖拽即弹性翻转展示正反面联系信息的 3D 立体名片。"],
  "coffee-mug": ["冒热气咖啡杯", "卡片", "袅袅升起热气粒子的 3D 陶瓷咖啡杯，点击可轻啜并晃动杯身。"],
  "polaroid-stack": ["拍立得照片叠", "卡片", "轻拨即可翻阅多张作品照片的 3D 拍立得相纸堆叠玩具。"],
  "sticky-notes": ["可撕便利贴本", "卡片", "点击撕开表层便签并展示下一条笔记的 3D 便利贴玩具。"],
  "rubber-duck": ["啾啾小黄鸭", "游戏 UI", "按压会弹性形变并发出清脆胶鸭叫声的 3D 橡皮小黄鸭。"],
  "pencil": ["立体绘图铅笔", "表单", "点击落笔并沿桌面滑出笔迹线条的 3D 木质铅笔玩具。"],
  "name-plate": ["翻转桌签铭牌", "卡片", "展示姓名并在点击后翻面呈现头衔角色的 3D 金属桌签。"],
  "plant": ["生长盆栽绿植", "游戏 UI", "每次点击都会萌发新叶片并轻微摇曳的 3D 桌面盆栽。"],
  "split-flap-board": ["翻页机场信息牌", "文字动效", "伴随机械翻页声依次翻动字母并拼出任意短语的 3D 翻页牌。"],
  "word-keys": ["发声字母键帽排", "按钮", "把文字排布成一组可逐个敲击并演奏音符的 3D 机械键帽。"],
  "puzzle-cube": ["立体旋转魔方", "游戏 UI", "每次点击都会干脆利落拧动一层色块的 3D 物理魔方。"],
  "newtons-cradle": ["牛顿摆碰球", "游戏 UI", "点击拨动钢球来回碰撞并发出清脆撞击声的 3D 牛顿摆。"],
  "flip-clock": ["实时翻页时钟", "数据图表", "同步显示当前真实时间并带机械翻片动效的 3D 翻页钟。"],
  "big-button": ["红色大拍键", "按钮", "手感扎实的 3D 工业大按钮，按压下沉并伴随机械回弹音效。"],
  "toggle": ["立体拨动开关", "表单", "干脆利落切换开合状态并带弹簧阻尼的 3D 拨杆开关。"],
  "knob": ["棘轮步进旋钮", "表单", "旋转时逐档咔嗒作响的 3D 精密步进旋钮控件。"],
  "slider": ["立体滑动推杆", "表单", "拖动滑块调节数值并实时反馈位置的 3D 触感滑条。"],
  "keyboard-key": ["单颗机械键帽", "按钮", "可自定义字符的单颗 3D 机械键盘键帽，敲击触发轴体音效。"],
  "light-switch": ["墙面灯光开关", "按钮", "拨动翘板即可让整个场景明暗切换的 3D 墙面电灯开关。"],
  "lever": ["机械下拉拉杆", "按钮", "拖拽向下拉动并伴随重机械锁定声效的 3D 控制拉杆。"],
  "checkbox": ["印章立体复选框", "表单", "点击如印章般重重盖下对勾标记的 3D 触感复选框。"],
  "gift-box": ["弹盖惊喜礼盒", "卡片", "点击弹飞缎带盒盖并迸出惊喜动效的 3D 礼物盒。"],
  "shopping-bag": ["立体手提购物袋", "卡片", "接住加入商品并随重量轻微弹跳的 3D 购物袋组件。"],
  "price-tag": ["摆动翻转价签", "卡片", "悬垂摆动并在点击时翻转展示价格信息的 3D 吊牌价签。"],
  "cardboard-parcel": ["撕胶带快递箱", "卡片", "撕开封箱胶带并掀开双侧纸箱折翼的 3D 快递包裹。"],
  "shopping-cart": ["滚轮购物车", "卡片", "轻点向前滑行并装入货物的 3D 立体购物车交互玩具。"],
  "coin": ["抛掷旋转硬币", "游戏 UI", "点击凌空抛起并伴随金属清脆回响翻转落地的 3D 硬币。"],
  "coupon": ["虚线撕裂优惠券", "卡片", "沿齿孔虚线干脆撕开的 3D 互动折扣优惠券。"],
  "padlock": ["咔嗒挂锁", "按钮", "点击锁梁弹开与扣合的 3D 金属挂锁状态控件。"],
  "browser-window": ["立体浏览器窗口", "卡片", "承载网页截图并随指针轻斜反光的 3D 浏览器视窗。"],
  "phone": ["倾斜智能手机", "卡片", "展示应用画面并随指针互动倾斜的 3D 立体手机模型。"],
  "rocket": ["点火发射火箭", "游戏 UI", "点击喷射尾焰粒子并腾空发射的 3D 迷你火箭。"],
  "bar-chart": ["立体柱状图表", "数据图表", "多根彩色 3D 柱体随数据弹性升起并支持交互点击的图表。"],
  "cloud": ["收纳文件云朵", "加载动画", "蓬松漂浮并在点击时吞吐文件卡片的 3D 云存储图标。"],
  "light-bulb": ["点亮创意灯泡", "按钮", "点击通电点亮暖白钨丝光晕的 3D 玻璃灯泡。"],
  "loader-blocks": ["翻滚加载积木", "加载动画", "循环翻转堆叠的 3D 几何积木等待加载动画。"],
  "progress-tube": ["液柱进度玻璃管", "加载动画", "按真实百分比注入明亮液柱的 3D 透明玻璃进度管。"],
  "confetti-cannon": ["礼花彩纸炮筒", "游戏 UI", "触发成功反馈时砰然喷射漫天彩纸的 3D 礼花炮。"],
  "success-stamp": ["成功确认印章", "按钮", "重重压下并留下一枚清晰对勾印记的 3D 木柄印章。"],
  "paper-plane": ["起飞纸飞机", "按钮", "表单提交时凌空起飞盘旋而去的 3D 折纸飞机。"],
  "notification-bell": ["摇摆提醒铃铛", "按钮", "左右急促晃动并发出清亮铃声的 3D 金属通知铃。"],
  "speech-bubble": ["弹出对话气泡", "AI 界面组件", "带弹性缩放与微晃物理反馈的 3D 聊天对话气泡。"],
  "trash-can": ["掀盖废纸篓", "按钮", "脚踏掀盖并将纸团精准投入桶内的 3D 垃圾桶交互件。"],
  "coffee-cup": ["外带热咖啡杯", "卡片", "轻点掀开杯盖并飘出白色蒸汽的 3D 外带咖啡纸杯。"],
  "ice-cream": ["叠球甜筒冰淇淋", "游戏 UI", "每次点击都会弹跳叠上一颗新口味冰球的 3D 甜筒。"],
  "soda-can": ["拉环汽水易拉罐", "游戏 UI", "拉环弹开并伴随气泡嘶嘶迸发的 3D 金属易拉罐。"],
  "donut": ["撒糖霜甜甜圈", "游戏 UI", "点击高速自转并让彩色糖针欢快跳跃的 3D 甜甜圈。"],
  "headphones": ["节拍头戴耳机", "语音/光球", "随鼓点节奏脉冲震动并发声的 3D 头戴式音乐耳机。"],
  "microphone": ["直播亮灯麦克风", "语音/光球", "点击点亮录制状态灯环的 3D 复古播音麦克风。"],
  "metronome": ["机械节拍器", "语音/光球", "按稳定节拍左右摆动摆锤并敲击报时的 3D 节拍器。"],
  "camera": ["快门出片相机", "卡片", "按下快门咔嚓闪光并从机底滑出相片的 3D 拍立得相机。"],
  "film-clapper": ["电影打板器", "游戏 UI", "干脆啪嗒合拢黑白斜纹拍板的 3D 场记板玩具。"],
  "picture-frame": ["换图画框", "卡片", "轻点翻转或平滑切换内部画作的 3D 桌面相框。"],
  "globe": ["旋转地球仪", "数据图表", "可自由拨转并在目标城市位置落下标针的 3D 地球仪。"],
  "map-pin": ["弹跳地图图钉", "导航", "从高处坠落并弹性弹跳定锚的 3D 地图定位标针。"],
  "suitcase": ["弹开旅行箱", "卡片", "锁扣弹开并掀起箱盖的 3D 复古硬壳旅行箱。"],
  "house-key": ["旋转开锁钥匙", "按钮", "顺时针转动并触发开锁机械回响的 3D 黄铜钥匙。"],
  "rosso": ["漂移红跑车", "游戏 UI", "轰鸣引擎并甩尾漂移旋转的 3D 经典红色跑车玩具。"],
  "dice": ["抛掷双骰子", "游戏 UI", "点击抛掷翻滚并随机停留在新点数的 3D 物理骰子。"],
  "spinning-top": ["旋转摇摆陀螺", "游戏 UI", "点击加速高速自转并真实微倾摇摆的 3D 陀螺玩具。"],
  "yo-yo": ["收放悠悠球", "游戏 UI", "顺绳急速下坠并在底部空转后弹回掌心的 3D 悠悠球。"],
  "envelope": ["启封邀请信封", "卡片", "掀开封口并缓缓抽出内部邀请卡片的 3D 立体信封。"],
  "balloon": ["漂浮爆裂气球", "游戏 UI", "轻盈浮起并在反复点击充气后砰然炸裂的 3D 气球。"],
  "ticket": ["撕副券入场票", "卡片", "沿齿线干脆撕下存根副券的 3D 演出电影门票。"],
  "heart": ["跳动立体爱心", "按钮", "点击后加速蓬勃跳动并迸发微光粒子的 3D 爱心按钮。"],
  "tooth": ["抛光闪亮牙齿", "游戏 UI", "点击抛光打亮并闪烁星芒高光的 3D 洁白牙齿模型。"],
  "pill-capsule": ["开盖药丸胶囊", "游戏 UI", "双色胶囊壳旋开并洒出彩色微珠的 3D 医药胶囊。"],
  "thermometer": ["升降水银温度计", "数据图表", "液柱随目标数值平滑攀升变色的 3D 玻璃温度计。"],
  "dumbbell": ["举重健身哑铃", "游戏 UI", "点击完成一次带节奏推举动作的 3D 金属健身哑铃。"],
  "stopwatch": ["机械秒表计时器", "数据图表", "支持启动、暂停与归零按压手感的 3D 金属秒表。"],
  "football": ["踢射回弹足球", "游戏 UI", "点击猛踢飞出旋转再优雅回弹归位的 3D 足球玩具。"],
  "water-bottle": ["水位填充水壶", "数据图表", "按指定比例动态注入清澈水位的 3D 透明运动水壶。"],
  "credit-card": ["闪付立体银行卡", "卡片", "轻点模拟非接触闪付倾斜并展示持卡人姓名的 3D 卡片。"],
  "piggy-bank": ["投币存钱小猪", "游戏 UI", "金币叮当投入背槽并令存钱罐欢快颠簸的 3D 小猪存钱罐。"],
  "wallet": ["开合折叠钱包", "卡片", "翻开皮夹并依次弹出内部卡片的 3D 立体折叠钱包。"],
  "calculator": ["立体按键计算器", "表单", "可点击数字键实时累加并显示结果的 3D 桌面计算器。"],
  "open-book": ["翻页精装书本", "卡片", "轻点平滑翻过纸页并展示新书页排版的 3D 摊开书本。"],
  "graduation-cap": ["抛飞学士帽", "游戏 UI", "伴随流苏摇摆高高抛起并稳稳落回的 3D 学位学士帽。"],
  "beaker": ["冒泡变色烧杯", "加载动画", "点击咕嘟冒起彩色气泡并变幻试剂色调的 3D 实验烧杯。"],
  "alphabet-blocks": ["翻滚字母积木组", "文字动效", "多块木质积木翻滚落定并拼出自定义单词的 3D 积木排。"],
  "sports-car": ["绕圈超跑模型", "游戏 UI", "引擎轰鸣提速并疾驰绕行一圈的 3D 运动跑车。"],
  "car-wheel": ["旋转刹车轮毂", "游戏 UI", "高速飞转后急刹定格的 3D 汽车合金车轮玩具。"],
  "hammer": ["敲钉木工锤", "游戏 UI", "挥动锤头咚咚将铁钉夯入木块的 3D 铁锤交互玩具。"],
  "traffic-cone": ["不倒交通路锥", "游戏 UI", "被碰倒后弹性左右晃动并自行扶正的 3D 橙白路锥。"],
  "armchair": ["弹跳单人扶手椅", "卡片", "轻点受压下陷再柔和回弹的 3D 软包扶手沙发椅。"],
  "candle": ["点火吹灭蜡烛", "按钮", "点击点燃摇曳火苗或轻吹熄灭冒出一缕青烟的 3D 蜡烛。"],
  "watering-can": ["浇水萌芽花洒", "游戏 UI", "倾斜壶嘴洒出水珠并让嫩芽拔节生长的 3D 浇花壶。"],
  "easter-egg": ["破壳彩绘复活蛋", "游戏 UI", "点击咔嚓裂开外壳露出惊喜的 3D 彩绘复活节彩蛋。"],
  "christmas-tree": ["点亮圣诞树", "游戏 UI", "点击依次点亮满树彩灯与树顶金星的 3D 圣诞冷杉树。"],
  "bauble": ["摇曳圣诞彩球", "卡片", "轻触即如钟摆般来回晃动并折射光泽的 3D 装饰球。"],
  "candy-cane": ["旋转条纹拐杖糖", "游戏 UI", "红白螺旋条纹随点击欢快旋转起舞的 3D 拐杖糖。"],
  "new-year-countdown": ["跨年零点倒计时", "数据图表", "实时倒数至新年午夜钟声的 3D 跨年倒计时标牌。"],
  "advent-calendar": ["降临节日历格", "卡片", "点击推开当日专属小窗格的 3D 节日降临历盒子。"],
  "parol": ["菲律宾星形灯笼", "背景/Shader", "以多种绚丽光效交替点亮流苏星芒的 3D 传统帕罗尔灯笼。"],
  "fairy-lights": ["闪烁串灯彩链", "背景/Shader", "按自定义主题色依次闪烁流光的 3D 氛围小串灯。"],
  "snowman": ["脱帽致意雪人", "游戏 UI", "点击会俏皮举起礼帽打招呼的 3D 冬季雪人玩具。"],
  "santa-hat": ["弹跳毛球圣诞帽", "游戏 UI", "帽尖绒球随点击弹性颠簸摇晃的 3D 绒边圣诞帽。"],
  "christmas-stocking": ["塞满礼物圣诞袜", "游戏 UI", "点击从袜口接连弹出节日礼物的 3D 针织圣诞袜。"],
  "sleigh": ["滑行雪橇车", "游戏 UI", "载着铃声轻盈滑出并优雅折返的 3D 节日雪橇。"],
  "reindeer": ["跃起驯鹿玩偶", "游戏 UI", "轻点即四蹄腾空轻快跃起的 3D 立体驯鹿模型。"],
  "wreath": ["铃响亮果花环", "卡片", "红丝带蝴蝶结轻颤且浆果依次发光的 3D 节日门环。"],
  "gingerbread-house": ["亮灯姜饼小屋", "卡片", "点击点亮糖霜窗格暖光的 3D 姜饼甜点小屋。"],
  "christmas-cracker": ["拉响圣诞拉炮", "游戏 UI", "双手向两侧拉断并啪声弹出彩纸的 3D 节日拉炮。"],
  "star-topper": ["旋转星芒树顶星", "游戏 UI", "高速旋转并洒出金色星辉粒子的 3D 树顶五角星。"],
  "fireplace": ["劈啪燃木壁炉", "背景/Shader", "点击燃起温暖跳跃火光并伴随柴火声的 3D 砖石壁炉。"],
  "hot-cocoa": ["棉花糖热可可", "卡片", "轻点让漂浮棉花糖缓缓融化并冒出甜香热气的 3D 热可可。"],
  "gift-sack": ["涌出礼物大麻袋", "游戏 UI", "摇晃并接连滚出缤纷礼盒的 3D 鼓囊礼物袋。"],
  "chimney": ["空投礼物烟囱", "游戏 UI", "红色砖砌烟囱顶不断精准坠入礼盒的 3D 互动场景。"],
  "jingle-bells": ["摇响双金铃铛", "语音/光球", "点击清脆摇曳并发出悦耳金属铃声的 3D 节日铃铛。"],
  "christmas-card": ["展开立体贺卡", "卡片", "翻开封面展示自定义节日祝福语的 3D 立体折叠贺卡。"],
  "letter-to-santa": ["折叠起飞圣诞信", "卡片", "自动折成纸翼并飞向远方的 3D 许愿信笺玩具。"],
  "present-stack": ["依次弹跳礼物塔", "游戏 UI", "叠放的多个礼盒自下而上依次跃起落定的 3D 礼物堆。"],
  "mistletoe": ["摇摆闪光槲寄生", "卡片", "轻触摇晃并飘落细碎星光的 3D 悬垂槲寄生枝。"],
  "snowflake": ["变幻立体雪花", "背景/Shader", "每次点击旋转并幻化出全新对称冰晶图案的 3D 雪花。"],
  "sled": ["冲坡木雪橇", "游戏 UI", "沿雪道俯冲滑行并扬起雪花的 3D 木质雪橇。"],
  "ice-skates": ["滑痕冰刀鞋", "游戏 UI", "在冰面轻盈滑过并刻出优美弧线的 3D 花样冰鞋。"],
  "skis": ["腾跃双板滑雪", "游戏 UI", "加速冲跳腾空并稳健落地的 3D 双板滑雪装备。"],
  "winter-boots": ["跺雪冬季雪地靴", "游戏 UI", "重重跺脚震落满靴积雪粒子的 3D 暖绒雪地靴。"],
  "mittens": ["击掌毛线连指手套", "游戏 UI", "两只毛茸茸手套互相欢快拍掌的 3D 冬季手套。"],
  "christmas-jumper": ["亮灯复古毛衣", "卡片", "点击点亮胸前像素雪花图案彩灯的 3D 针织毛衣。"],
  "roast-turkey": ["掀盖烤火鸡大餐", "游戏 UI", "轻轻掀开银质圆拱餐盖露出热腾烤鸡的 3D 晚宴盘。"],
  "christmas-pudding": ["蓝焰圣诞布丁", "游戏 UI", "点击在顶端点燃一簇幽蓝酒火的 3D 节日布丁。"],
  "yule-log": ["撒糖霜树干蛋糕", "游戏 UI", "轻点洒下漫天雪白糖粉的 3D 巧克力木桩蛋糕。"],
  "market-stall": ["开窗节日市集摊", "卡片", "撑开木质窗板并亮起摊位暖灯的 3D 冬季集市小屋。"],
  "snowy-cabin": ["炊烟雪地木屋", "卡片", "亮起温暖窗灯并从烟囱缓缓冒出炊烟的 3D 雪屋。"],
  "ski-lift": ["循环高山缆车", "游戏 UI", "沿索道平稳运送吊椅循环往复的 3D 滑雪场缆车。"],
  "snow-plough": ["推雪铲雪车", "游戏 UI", "前铲推动积雪一路清理道路的 3D 迷你铲雪车。"],
  "ice-rink": ["冰场花滑旋转", "游戏 UI", "冰面上小滑手优雅腾转画圆的 3D 迷你溜冰场。"],
  "north-pole-sign": ["北极多向路标", "导航", "多块彩色木牌随点击旋指不同地标的 3D 指示牌。"],
  "nice-list": ["展开好孩子名册", "卡片", "轻点顺滑滚展卷轴并列出自定义名单的 3D 羊皮卷。"],
  "tree-on-a-car": ["载树归家小轿车", "游戏 UI", "车顶绑着圣诞树欢快驶回家的 3D 复古汽车玩具。"],
  "year-numbers": ["翻滚新年年份牌", "文字动效", "立体年份数字逐位翻滚迈入新年的 3D 数字滚轮。"],
  "midnight-ball": ["午夜降落水晶球", "游戏 UI", "沿铁塔滑落并在零点绽放璀璨光芒的 3D 跨年水晶球。"],
  "champagne-tower": ["倾注香槟杯塔", "游戏 UI", "从顶杯倾注金色气泡酒逐层溢满整座杯塔的 3D 香槟塔。"],
  "sparkler": ["燃放手持仙女棒", "背景/Shader", "沿金属丝滋滋燃烧并四溅金色火星的 3D 仙女棒烟花。"],
  "firecrackers": ["连响喜庆鞭炮串", "游戏 UI", "自下而上接连噼啪炸响并腾起红纸碎屑的 3D 鞭炮串。"],
  "party-hat": ["弹跳派对尖顶帽", "游戏 UI", "点击弹起并喷洒彩色丝带的 3D 庆祝派对帽。"],
  "party-horn": ["吹响卷筒派对哨", "语音/光球", "咻地展开纸卷并发出欢快哨声的 3D 派对吹龙玩具。"],
  "fortune-cookie": ["掰开幸运签饼", "游戏 UI", "咔嚓掰开金黄脆壳并抽出幸运签语纸条的 3D 签饼。"],
  "lucky-envelope": ["开封金币红包", "游戏 UI", "启封大红利是并涌出闪亮金币的 3D 新春红包。"],
  "clock-tower": ["零点报时钟楼", "数据图表", "时针走至十二点并敲响洪亮钟声的 3D 复古钟楼。"],
};

function buildClackables() {
  const cDir = join(fetchDir, "repos/clackables/components/clackables");
  const cReg = JSON.parse(readFileSync(join(fetchDir, "clackables-registry.json"), "utf8"));
  const engineDir = join(cDir, "engine");
  const engineFiles = readdirSync(engineDir)
    .sort()
    .map((f) => makeFile(`components/clackables/engine/${f}`, readFileSync(join(engineDir, f), "utf8")));

  if ((cReg.items || []).length !== 143) {
    throw new Error(`Expected 143 free Clackables items, found ${(cReg.items || []).length}`);
  }

  const out = [];
  for (const entry of cReg.items) {
    const slug = entry.name;
    const meta = CLACKABLES_META[slug];
    if (!meta) throw new Error(`Missing CLACKABLES_META for ${slug}`);
    const [nameZh, category, descZh] = meta;
    const tsxPath = join(cDir, `${slug}.tsx`);
    if (!existsSync(tsxPath)) throw new Error(`Missing repo file for Clackables/${slug}`);

    const files = [makeFile(`components/clackables/${slug}.tsx`, readFileSync(tsxPath, "utf8"))];
    if (slug === "laptop") {
      files.push(...engineFiles);
    }

    const pageUrl = `https://clackables.com/`;
    out.push({
      id: `clackables-${slug}`,
      name: entry.title || slug,
      nameZh,
      sourceId: "clackables",
      sourceName: "Clackables",
      sourceUrl: "https://clackables.com/",
      originalUrl: pageUrl,
      author: "Clackables",
      repo: "https://github.com/snplmntn/clackables",
      license: "MIT（143 个免费组件）",
      licenseUrl: "https://github.com/snplmntn/clackables/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 Clackables",
      category,
      tags: ["Clackables", "触感", "玩具", "交互", "音频", "MIT", slug].filter((v, i, a) => a.indexOf(v) === i),
      description: descZh,
      descriptionEn: (entry.description || entry.title || slug).trim(),
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight: 380,
      heavy: true,
      files,
      prompt: "",
      install: `npx shadcn@latest add https://clackables.com/r/${slug}.json`,
      notice: [
        "MIT（仅公开仓库的 143 个免费组件，不含任何付费项），Copyright (c) 2026 Clackables。",
        "原页 https://clackables.com/。",
        "仓库 https://github.com/snplmntn/clackables。",
        `注册表 https://clackables.com/r/${slug}.json（共享 8 模块 Three.js / Web Audio 引擎 components/clackables/engine/ 随源集一并收录）。依赖：three。`,
      ].join(""),
    });
  }
  return out;
}

/* =========================== 3. WIZARDCN (82) =========================== */
const WIZARDCN_SHARED = new Set([
  "tokens",
  "spellwork-core",
  "spellwork-field-core",
  "spellwork-panel-core",
  "spellwork-picker-core",
  "spellwork-foundations",
  "spellwork-fx-core",
]);

const WIZARDCN_HEAVY = new Set([
  "sealed-letter",
  "owl-post",
  "ink-map",
  "potion-meter",
  "spellwork-familiar",
  "spellwork-voice",
  "spellwork-veil",
  "spellwork-beam",
  "spellwork-dashboard-block",
]);

const WIZARDCN_META = {
  "owl-post": ["猫头鹰飞信通知", "卡片", "手绘猫头鹰展翅投递并在到达后展开羊皮卷信件的互动消息通知组件。"],
  "sealed-letter": ["火漆封印信笺", "卡片", "带 WebGL 烛光着色器与破封音效的火漆印章信封，点击撕封展开信件内容。"],
  "ink-map": ["墨迹羊皮卷地图", "导航", "带有动态墨水笔迹动画与地点标点的羊皮纸互动地图，支持列表视图无障碍切换。"],
  "potion-meter": ["魔药液面计量瓶", "数据图表", "由 WebGL 着色器实时渲染流体摇晃、气泡与荧光液面的透明魔药瓶仪表。"],
  "spellwork-button": ["法术鎏金按钮", "按钮", "带指针追踪烛光与金属压印边框的法术风格按钮，提供实心与静默两种变体。"],
  "spellwork-input": ["墨迹单行输入框", "表单", "内置标签、提示与聚焦墨迹描边过渡的羊皮纸风单行输入框。"],
  "spellwork-textarea": ["羊皮纸多行文本域", "表单", "适配长文笔记与报告撰写的羊皮纸风多行文本输入框。"],
  "spellwork-file-input": ["手卷文件上传框", "表单", "本地选择与展示附件信息的纸感文件上传字段控件。"],
  "spellwork-checkbox": ["火漆笔迹复选框", "表单", "勾选时手绘落笔打勾的羊皮纸风格复选框。"],
  "spellwork-radio-group": ["羊皮纸单选组", "表单", "成组排布、支持键盘切换与明确焦点框的单选按钮组。"],
  "spellwork-switch": ["黄铜拨动开关", "表单", "呈现黄铜质感与柔和回弹阻尼的双态开关控件。"],
  "spellwork-slider": ["烛光调光滑块", "表单", "带数值格式化与刻度的黄铜滑动调节条，可平滑控制亮度或比例。"],
  "spellwork-select": ["法术下拉选择框", "表单", "弹出羊皮纸风选项面板并完整支持表单提交的自定义选择框。"],
  "spellwork-date-picker": ["手卷日期选择器", "表单", "结合输入框与弹出月历面板的羊皮纸风日期选择控件。"],
  "spellwork-dialog": ["法术模态对话框", "卡片", "带卷轴进场动效、标题描述与焦点管理的模态对话框组件。"],
  "spellwork-drawer": ["侧边羊皮抽屉", "导航", "从侧边滑出的法术档案抽屉面板，适合在不离开当前页时调整设置。"],
  "spellwork-disclosure": ["折叠卷轴披露区", "导航", "轻巧的单段展开/收起说明面板，带有细腻边框展开反馈。"],
  "spellwork-card": ["档案标本卡片", "卡片", "带插画媒体位、衬线标题与描述文本的典藏纸感卡片容器。"],
  "spellwork-alert": ["语义提示横幅", "卡片", "提供信息、成功、警告与危险四种纸感色调的内联告警条。"],
  "spellwork-badge": ["法术状态徽标", "卡片", "用于标注草稿、就绪、审核或异常状态的精致纸感小徽标。"],
  "spellwork-avatar": ["典藏人像头像", "卡片", "展示人物肖像并在无图时优雅退化为首字母的圆形纸感头像。"],
  "spellwork-kbd": ["快捷键铭牌", "文字动效", "以雕刻感小按键样式呈现键盘快捷键组合的内联标签。"],
  "spellwork-separator": ["羊皮纸分隔线", "卡片", "用于区隔笔记与档案区块的柔和衬线装饰分割线。"],
  "spellwork-progress": ["卷轴进度条", "加载动画", "带百分比标签与平滑推进动画的法术档案进度条。"],
  "spellwork-skeleton": ["羊皮纸骨架占位", "加载动画", "数据加载时以温润微光扫过占位的纸感骨架块。"],
  "spellwork-spinner": ["法阵旋转加载器", "加载动画", "带有辅助文本与柔和旋转动效的典雅等待加载指示器。"],
  "spellwork-empty": ["空档案占位面板", "卡片", "列表或搜索暂无内容时引导用户的手绘纸感空状态卡片。"],
  "spellwork-aspect-ratio": ["固定画幅容器", "卡片", "精准锁定 16:9 等任意纵横比的插画与媒体展示容器。"],
  "spellwork-breadcrumb": ["典藏面包屑导航", "导航", "清晰呈现当前文档或档案层级路径的面包屑导航条。"],
  "spellwork-pagination": ["典籍分页导航", "导航", "在多页档案与数据表间翻页的纸感分页控件。"],
  "spellwork-tabs": ["三变体法术标签页", "导航", "基于 Radix Tabs，提供黄铜雕刻、湿墨迹与折页纸张三种切换样式。"],
  "spellwork-table": ["典藏静态数据表", "数据图表", "针对标题、归属人与页数等档案字段排版的经典衬线表格。"],
  "spellwork-data-table": ["交互排序数据表", "数据图表", "支持列排序、关键词筛选与前端分页的完整法术数据表格。"],
  "spellwork-collapsible": ["可折叠笔记块", "导航", "点击平滑展开与收起补充说明的折叠内容容器。"],
  "spellwork-accordion": ["典籍手风琴面板", "导航", "支持多条问答与说明条目逐项展开的手风琴组件。"],
  "spellwork-toggle": ["图钉切换按钮", "按钮", "支持按下保持激活状态的独立纸感切换按钮。"],
  "spellwork-toggle-group": ["密度切换按钮组", "按钮", "用于视图密度或模式切换的多项互斥切换按钮组。"],
  "spellwork-dropdown-menu": ["法术下拉菜单", "导航", "基于 Radix DropdownMenu 的弹出操作菜单，支持禁用项与键盘操作。"],
  "spellwork-popover": ["悬浮笔记气泡层", "卡片", "基于 Radix Popover 的非模态弹出配置浮层，可内嵌开关与表单。"],
  "spellwork-tooltip": ["悬停提示气泡", "卡片", "基于 Radix Tooltip 的轻量悬停与聚焦文案提示层。"],
  "spellwork-alert-dialog": ["危险确认对话框", "卡片", "基于 Radix AlertDialog 的不可误触确认弹窗，守护关键删除操作。"],
  "spellwork-toast": ["羊皮纸轻提示", "卡片", "基于 Radix Toast 的右上角滑入通知卡片与状态管理容器。"],
  "spellwork-attachment": ["档案附件卡片", "卡片", "展示图片缩略图或草稿文件详情的附件条目组件。"],
  "spellwork-bubble": ["手写对话气泡", "AI 界面组件", "区分左右对齐与柔和背景色调的简洁对话消息气泡。"],
  "spellwork-button-group": ["合并操作按钮组", "按钮", "将相邻操作按钮无缝拼接成一体的组合工具按钮排。"],
  "spellwork-calendar": ["手卷月历组件", "表单", "基于 React Day Picker 定制的羊皮纸风交互月历。"],
  "spellwork-carousel": ["插画画板轮播器", "卡片", "支持左右切换与多张典藏插画浏览的轮播展示容器。"],
  "spellwork-chart": ["档案周报柱状图", "数据图表", "带图例数值与纸感配色的轻量统计条形图组件。"],
  "spellwork-code-block": ["语法高亮代码块", "文字动效", "基于 Prism.js 实现语法高亮与一键复制的代码展示块。"],
  "spellwork-combobox": ["检索式组合框", "表单", "支持输入过滤并从目录选项中快速选取的组合选择框。"],
  "spellwork-command": ["法术命令面板", "导航", "基于 cmdk 的快捷键搜索与指令执行面板。"],
  "spellwork-context-menu": ["右键法术菜单", "导航", "基于 Radix ContextMenu 的右键或快捷键呼出上下文菜单。"],
  "spellwork-direction": ["双向排版容器", "卡片", "基于 Radix Direction 支持 RTL 与 LTR 双向文字排布的容器。"],
  "spellwork-field": ["表单字段包装器", "表单", "统一绑定表单标签、帮助文案与校验错误的无障碍字段壳。"],
  "spellwork-hover-card": ["悬停插画预览卡", "卡片", "基于 Radix HoverCard，在悬停链接时展开图文预览卡片。"],
  "spellwork-input-group": ["前后缀输入框组", "表单", "为文本或数值输入框平滑拼接前缀符号与单位后缀的组合控件。"],
  "spellwork-input-otp": ["六位验证码输入", "表单", "基于 input-otp 的分格一次性验证码输入控件，带完成回调。"],
  "spellwork-item": ["人物与档案列表项", "卡片", "组合头像媒体、标题、副标题与右侧操作链接的通用列表项。"],
  "spellwork-label": ["衬线表单标签", "表单", "与输入控件语义关联的经典衬线表单字段标签。"],
  "spellwork-marker": ["荧光墨水高亮笔", "文字动效", "如荧光墨水笔涂抹划重点的文本内联高亮标记，支持多色变体。"],
  "spellwork-menubar": ["顶部应用菜单栏", "导航", "基于 Radix Menubar 的桌面级顶部下拉菜单栏组件。"],
  "spellwork-message": ["带头像对话消息", "AI 界面组件", "集成作者名、时间戳、头像与对齐方向的完整对话消息行。"],
  "spellwork-message-scroller": ["流式消息滚动区", "AI 界面组件", "随着新消息涌入自动平滑贴底滚动的对话容器。"],
  "spellwork-native-select": ["原生纸感下拉框", "表单", "保留原生 select 移动端与无障碍体验的羊皮纸风下拉选择器。"],
  "spellwork-navigation-menu": ["多栏展开导航菜单", "导航", "基于 Radix NavigationMenu 的带描述子面板主导航栏。"],
  "spellwork-questionnaire": ["分步问卷引导卡", "AI 界面组件", "逐题引导单选与开放文本输入的多步骤交互问卷组件。"],
  "spellwork-resizable": ["可拖拽分栏面板", "导航", "基于 react-resizable-panels 的双栏自由拖拽调宽布局容器。"],
  "spellwork-scroll-area": ["自定义滚动区域", "滚动动效", "带细腻纸感滚动条与平滑滚动体验的内容容器。"],
  "spellwork-sheet": ["底部浮出操作表", "导航", "从底部或边缘滑出的轻量筛选与辅助操作面板。"],
  "spellwork-sidebar": ["工作区侧边导航", "导航", "支持分组标题与当前页高亮的档案工作区侧边栏导航。"],
  "spellwork-trace": ["步骤执行轨迹", "AI 界面组件", "清晰展示已完成、进行中与等待中各环节的智能体执行步骤链。"],
  "spellwork-typography": ["典藏衬线排版系统", "文字动效", "涵盖展示标题、导语、引文与图注的统一衬线排版组件。"],
  "spellwork-report-ledger": ["报告台账管理区块", "数据图表", "结合筛选、搜索、头像与状态徽标的完整报告台账管理页面区块。"],
  "spellwork-digest-settings": ["摘要订阅设置区块", "表单", "包含开关、邮箱输入、频率选择与保存提示的设置表单区块。"],
  "spellwork-auth-block": ["典藏登录认证区块", "表单", "融合羊皮纸卡片、校验提醒与提交交互的登录注册页面区块。"],
  "spellwork-sidebar-block": ["完整侧栏应用区块", "导航", "集成导航、搜索筛选、弹窗与标签页的完整工作台侧边栏区块。"],
  "spellwork-dashboard-block": ["综合档案仪表盘区块", "数据图表", "整合侧边栏、多维图表套件与报告台账的全功能仪表盘区块。"],
  "spellwork-chart-suite": ["Recharts 法术图表套件", "数据图表", "基于 Recharts 打造的折线、面积、柱状与雷达等全套纸感数据图表。"],
  "spellwork-beam": ["鎏金流光边框", "背景/Shader", "基于 border-beam 驱动的悬停/常亮流光边框特效，遵循减少动态偏好。"],
  "spellwork-voice": ["鎏金语音光束", "语音/光球", "基于 voice-glow 与麦克风采集构建的实时声波流光交互光束。"],
  "spellwork-veil": ["场景幕布流光转场", "背景/Shader", "基于 glimm 的局部场景流光波纹转场容器，不阻塞用户操作。"],
  "spellwork-familiar": ["七灵宠智能体徽灵", "AI 界面组件", "内置猫头鹰、灵猫、雄鹰等七种动物着色器形态的交互式 AI 守护灵。"],
};

function buildWizardcn() {
  const wDir = join(fetchDir, "repos/wizardcn");
  const wReg = JSON.parse(readFileSync(join(fetchDir, "wizardcn-registry.json"), "utf8"));
  const regCache = new Map();

  function readWizardFile(itemName, filePath) {
    const repoFile = join(wDir, filePath);
    if (existsSync(repoFile)) return readFileSync(repoFile, "utf8");
    if (!regCache.has(itemName)) {
      const regFile = join(fetchDir, "reg-wizardcn", `${itemName}.json`);
      if (!existsSync(regFile)) throw new Error(`Missing Wizardcn file ${filePath} and registry cache ${regFile}`);
      regCache.set(itemName, JSON.parse(readFileSync(regFile, "utf8")));
    }
    const payload = regCache.get(itemName);
    const match = (payload.files || []).find((f) => f.path === filePath);
    if (!match || typeof match.content !== "string") {
      throw new Error(`Missing content for ${filePath} in reg-wizardcn/${itemName}.json`);
    }
    return match.content;
  }

  const sharedEntries = (wReg.items || []).filter((it) => WIZARDCN_SHARED.has(it.name));
  const sharedFiles = [];
  const seenShared = new Set();
  for (const entry of sharedEntries) {
    for (const f of entry.files || []) {
      const p = f.path;
      if (seenShared.has(p)) continue;
      seenShared.add(p);
      sharedFiles.push(makeFile(p, readWizardFile(entry.name, p)));
    }
  }

  const targetEntries = (wReg.items || []).filter((it) => !WIZARDCN_SHARED.has(it.name));
  if (targetEntries.length !== 82) {
    throw new Error(`Expected 82 Wizardcn items, found ${targetEntries.length}`);
  }

  const out = [];
  for (const entry of targetEntries) {
    const slug = entry.name;
    const meta = WIZARDCN_META[slug];
    if (!meta) throw new Error(`Missing WIZARDCN_META for ${slug}`);
    const [nameZh, category, descZh] = meta;

    const files = (entry.files || []).map((f) => {
      const p = f.path;
      return makeFile(p, readWizardFile(entry.name, p));
    });
    if (slug === "owl-post") {
      files.push(...sharedFiles);
    }

    const docSlug = slug.startsWith("spellwork-") ? slug.slice("spellwork-".length) : slug;
    const pageUrl = entry.type === "registry:block"
      ? `https://wizardcn.educalvolopez.com/blocks/${docSlug}`
      : slug === "spellwork-chart-suite"
        ? "https://wizardcn.educalvolopez.com/charts"
        : ["spellwork-beam", "spellwork-voice", "spellwork-veil"].includes(slug)
          ? "https://wizardcn.educalvolopez.com/effects"
          : slug === "spellwork-familiar"
            ? "https://wizardcn.educalvolopez.com/familiars"
            : `https://wizardcn.educalvolopez.com/docs/${docSlug}`;

    const deps = (entry.dependencies || []).join(", ");
    const extraTags = entry.type === "registry:block" ? ["区块"] : [];

    out.push({
      id: `wizardcn-${slug}`,
      name: entry.title || slug,
      nameZh,
      sourceId: "wizardcn",
      sourceName: "Wizardcn",
      sourceUrl: "https://wizardcn.educalvolopez.com/",
      originalUrl: pageUrl,
      author: "Eduardo Calvo",
      repo: "https://github.com/educlopez/wizardcn",
      license: "MIT",
      licenseUrl: "https://github.com/educlopez/wizardcn/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 Eduardo Calvo",
      category,
      tags: ["Wizardcn", "手绘纸感", "法术交互", "MIT", ...extraTags, slug].filter((v, i, a) => a.indexOf(v) === i),
      description: descZh,
      descriptionEn: (entry.description || entry.title || slug).trim(),
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight: entry.type === "registry:block" || slug === "spellwork-chart-suite" || slug === "ink-map" ? 540 : 440,
      heavy: WIZARDCN_HEAVY.has(slug),
      files,
      prompt: "",
      install: `npx shadcn@latest add https://wizardcn.educalvolopez.com/r/${slug}.json`,
      notice: [
        "MIT，Copyright (c) 2026 Eduardo Calvo（内嵌 Cinzel 与 Italianno 字体保留各自 OFL 许可文本）。",
        `原页 ${pageUrl}。`,
        "仓库 https://github.com/educlopez/wizardcn。",
        `注册表 https://wizardcn.educalvolopez.com/r/${slug}.json（依赖的 7 个共享令牌、核心与基础样式模块已随源集一并收录）。`,
        deps ? `上游声明的依赖：${deps}。` : "上游无额外第三方依赖。",
      ].join(""),
    });
  }
  return out;
}

const galliumItems = buildGallium();
const clackablesItems = buildClackables();
const wizardcnItems = buildWizardcn();
const additions = [...galliumItems, ...clackablesItems, ...wizardcnItems];

const itemsPath = join(root, "src/data/items.json");
const existing = JSON.parse(readFileSync(itemsPath, "utf8"));

const NEW_SOURCES = new Set(["gallium", "clackables", "wizardcn"]);
const filtered = existing.filter((it) => !NEW_SOURCES.has(it.sourceId));
const existingIds = new Set(filtered.map((it) => it.id));
for (const it of additions) {
  if (existingIds.has(it.id)) throw new Error(`Duplicate ID detected: ${it.id}`);
  existingIds.add(it.id);
}

const merged = [...filtered, ...additions];
writeFileSync(itemsPath, JSON.stringify(merged, null, 2) + "\n");

console.log(
  `Added: gallium=${galliumItems.length}, clackables=${clackablesItems.length}, wizardcn=${wizardcnItems.length} (total +${additions.length})`,
);
console.log(`Catalog total: ${merged.length} (was ${filtered.length})`);
