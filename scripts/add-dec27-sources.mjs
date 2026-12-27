/**
 * Add 3 verified 100% free MIT UI component registries to src/data/items.json:
 *   1. islandcn   (25 Dynamic Island primitives, live activities & split-pill block + island-core)
 *   2. Fabric Kit (49 cloth, dither & goo physics components + shared material engines & demos)
 *   3. SynthKit   (30 hardware synthesizer controls & IN-5 pocket synth + core, sounds & CSS)
 *
 * Usage:
 *   FETCH_DIR=/tmp/yuanji-fetch-dec27 node scripts/add-dec27-sources.mjs
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const fetchDir = process.env.FETCH_DIR || "/tmp/yuanji-fetch-dec27";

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

/* =========================== 1. ISLANDCN (25) =========================== */
const ISLANDCN_META = {
  "island-content": {
    zh: "灵动岛内容套件",
    cat: "卡片",
    descZh: "灵动岛统一视觉规范与排版工具：配色、字号、图标系统、安全区布局与活动生命周期 Hook，附带零依赖弹簧引擎 island-core。",
    descEn: "Shared Dynamic Island styling, typography, glyph kit, concentric safe-area layout, and useActivity hook, bundled with the zero-dependency spring engine island-core.",
    url: "https://islandcn.dev/docs/api/content-kit",
  },
  "progress-ring": {
    zh: "环形进度条",
    cat: "加载动画",
    descZh: "圆角端点的灵动岛环形进度指示器，适配紧凑与展开两种视图状态。",
    descEn: "Circular progress ring with rounded caps sized for compact and expanded Dynamic Island views.",
    url: "https://islandcn.dev/docs/api/primitives",
  },
  "linear-progress": {
    zh: "胶囊进度条",
    cat: "加载动画",
    descZh: "在合成器线程平滑推进的胶囊形线性进度条，适用于上传与下载进度。",
    descEn: "Capsule-shaped linear progress bar whose fill slides smoothly on the compositor thread.",
    url: "https://islandcn.dev/docs/api/primitives",
  },
  "level-meter": {
    zh: "音频电平柱",
    cat: "语音/光球",
    descZh: "为音乐播放与录音打造的跳动音频电平柱，支持实时音量信号驱动。",
    descEn: "Animated audio level bars for music playback and voice recording, supporting live level input.",
    url: "https://islandcn.dev/docs/api/primitives",
  },
  "ticking-time": {
    zh: "零重渲染计时器",
    cat: "文字动效",
    descZh: "直接更新文本节点的正计时与倒计时数字组件，走秒时不会触发灵动岛重渲染。",
    descEn: "Elapsed, remaining, or fixed clock display that updates its own text node without re-rendering the island.",
    url: "https://islandcn.dev/docs/api/primitives",
  },
  artwork: {
    zh: "生成式专辑封面",
    cat: "卡片",
    descZh: "根据种子自动生成光影与颗粒质感的抽象专辑封面，也支持叠加自定义图片。",
    descEn: "Abstract album artwork generated from a seed with curated palettes, light, and grain, or an overlaid image.",
    url: "https://islandcn.dev/docs/api/primitives",
  },
  avatar: {
    zh: "灵动岛头像",
    cat: "卡片",
    descZh: "支持照片、首字母徽标与未知来电剪影的圆形联系人头像。",
    descEn: "Circular contact avatar supporting photos, monogram initials on soft grey, and silhouettes for phone numbers.",
    url: "https://islandcn.dev/docs/api/primitives",
  },
  "island-button": {
    zh: "灵动岛按钮",
    cat: "按钮",
    descZh: "为展开态灵动岛设计的胶囊与圆形操作按钮，具备按压、悬停与焦点反馈。",
    descEn: "Capsule and circular action buttons for expanded islands with press, hover, and focus states.",
    url: "https://islandcn.dev/docs/api/primitives",
  },
  "shimmer-text": {
    zh: "扫光等待文字",
    cat: "文字动效",
    descZh: "高光掠过的微光提示文字，适合 AI 思考与不定长等待状态。",
    descEn: "Label with a sweeping light shimmer for thinking and open-ended waiting states.",
    url: "https://islandcn.dev/docs/api/primitives",
  },
  spinner: {
    zh: "灵动岛加载环",
    cat: "加载动画",
    descZh: "轻巧紧凑的旋转弧线加载器，用于灵动岛后台处理状态。",
    descEn: "Compact spinning arc indicator for active background work inside the island.",
    url: "https://islandcn.dev/docs/api/primitives",
  },
  sparkline: {
    zh: "迷你折线图",
    cat: "数据图表",
    descZh: "适合紧凑槽位或展开面板的实时迷你折线图，可选填充、参考线与终点高亮。",
    descEn: "Live sparkline for prices, heart rates, or queues with optional gradient wash, reference line, and end dot.",
    url: "https://islandcn.dev/docs/api/primitives",
  },
  "step-progress": {
    zh: "分段步骤进度",
    cat: "加载动画",
    descZh: "按阶段或轮次展示进度的分段条与拉长圆点指示器，内置步骤状态辅助。",
    descEn: "Segmented bar or elongated-dot progress indicator across named stages or counted rounds.",
    url: "https://islandcn.dev/docs/api/primitives",
  },
  "countdown-ring": {
    zh: "自驱动倒计时环",
    cat: "加载动画",
    descZh: "独立计时并平滑排空的倒计时圆环，适用于验证码过期或专注倒计时。",
    descEn: "Self-ticking circular countdown ring for expiring codes, focus timers, or timed holds.",
    url: "https://islandcn.dev/docs/api/primitives",
  },
  metric: {
    zh: "指标读数排",
    cat: "数据图表",
    descZh: "带灰底标签、大号数值与单位的指标读数单元，配合 MetricRow 横向排布。",
    descEn: "Labelled metric reading with a 20 pt value, unit, and MetricRow layout for expanded island panels.",
    url: "https://islandcn.dev/docs/api/primitives",
  },
  "tail-text": {
    zh: "尾部滚动字幕",
    cat: "文字动效",
    descZh: "单行末尾持续追加并柔和渐隐左侧旧字，适用于实时转写或智能体流式输出。",
    descEn: "Single-line growing text that keeps the newest words visible under a soft fade for live transcripts or agent output.",
    url: "https://islandcn.dev/docs/api/primitives",
  },
  "media-row": {
    zh: "媒体分享行",
    cat: "卡片",
    descZh: "组合缩略图、双行状态文案与百分比进度环的展开行组件，完成后自动切换为对勾。",
    descEn: "Expanded sharing row combining a thumbnail, status copy, and progress ring that morphs into a checkmark at 100%.",
    url: "https://islandcn.dev/docs/api/primitives",
  },
  "upload-activity": {
    zh: "上传实时活动",
    cat: "加载动画",
    descZh: "文件与照片上传灵动岛活动：紧凑态显示缩略图与进度环，展开后展示文件名、大小与完成对勾。",
    descEn: "Photo and file upload Dynamic Island activity with a compact progress ring and expanded status card.",
    url: "https://islandcn.dev/docs/presets/upload",
    demo: "upload-demo.tsx",
  },
  "timer-activity": {
    zh: "计时器实时活动",
    cat: "卡片",
    descZh: "倒计时灵动岛活动：紧凑态走秒，分屏态显示环形余量，展开支持暂停与取消。",
    descEn: "Countdown timer activity with live compact time, draining split ring, and pause/cancel controls when expanded.",
    url: "https://islandcn.dev/docs/presets/timer",
    demo: "timer-demo.tsx",
  },
  "now-playing-activity": {
    zh: "正在播放活动",
    cat: "卡片",
    descZh: "音乐播放灵动岛活动：紧凑态呈现封面与电平柱，展开后提供曲目信息、进度条与播控按钮。",
    descEn: "Now Playing activity showing album art and level meter in compact mode, plus scrubber and transport controls when expanded.",
    url: "https://islandcn.dev/docs/presets/now-playing",
    demo: "now-playing-demo.tsx",
  },
  "call-activity": {
    zh: "来电通话活动",
    cat: "语音/光球",
    descZh: "来电响铃与接通灵动岛活动：展开显示来电头像、接听与挂断按钮，接通后切为绿色通话计时。",
    descEn: "Incoming call activity with caller avatar, Accept and Decline actions, transitioning into a live green call timer.",
    url: "https://islandcn.dev/docs/presets/incoming-call",
    demo: "call-demo.tsx",
  },
  "eta-activity": {
    zh: "行程预计到达活动",
    cat: "卡片",
    descZh: "打车与配送预计到达灵动岛活动：实时倒数抵达分钟数，展开展示车辆、司机与消息按钮。",
    descEn: "Ride and delivery ETA activity counting down minutes to arrival with vehicle badge, driver info, and message action.",
    url: "https://islandcn.dev/docs/presets/eta",
    demo: "eta-demo.tsx",
  },
  "recording-activity": {
    zh: "语音录制活动",
    cat: "语音/光球",
    descZh: "录音灵动岛活动：紧凑态显示红色波形与时长，展开呈现滚动波形和环形停止按钮。",
    descEn: "Voice recording activity with red compact waveform and elapsed time, expanding to a scrolling waveform and stop ring.",
    url: "https://islandcn.dev/docs/presets/recording",
    demo: "recording-demo.tsx",
  },
  "nearby-transfer-activity": {
    zh: "隔空快传活动",
    cat: "卡片",
    descZh: "近场设备互传灵动岛活动：紧凑态显示设备与进度环，展开展示发送预览、接收方与停止控件。",
    descEn: "Nearby device transfer activity showing device icon, photo badge, recipient status, and stop-able progress ring.",
    url: "https://islandcn.dev/docs/presets/transfer",
    demo: "nearby-transfer-demo.tsx",
  },
  "battery-activity": {
    zh: "充电状态活动",
    cat: "卡片",
    descZh: "充电提示灵动岛胶囊：高亮百分比与充盈绿色电池图标，展开补充预计充满时间。",
    descEn: "Charging pill displaying battery percentage and an animated green fill icon, with time-to-full details when expanded.",
    url: "https://islandcn.dev/docs/presets/battery",
    demo: "battery-demo.tsx",
  },
  "split-demo": {
    zh: "双活动分屏灵动岛",
    cat: "卡片",
    descZh: "计时器与音乐并行运行的分屏灵动岛：自动分裂为主胶囊与独立小圆点，长按任一侧即可展开，结束后平滑合并。",
    descEn: "Dual-activity split Dynamic Island running a timer and music simultaneously, expanding either pill and merging cleanly when one ends.",
    url: "https://islandcn.dev/docs/presets/split",
  },
};

function buildIslandcn() {
  const reg = JSON.parse(readFileSync(join(fetchDir, "islandcn-registry.json"), "utf8"));
  const repoDir = join(fetchDir, "repos/islandcn");
  const corePayload = JSON.parse(readFileSync(join(fetchDir, "reg-islandcn/island-core.json"), "utf8"));
  const coreFiles = (corePayload.files || []).map((f) => makeFile(f.target || f.path, f.content));

  const targetEntries = (reg.items || []).filter(
    (it) => it.name !== "island-core" && it.name !== "islandcn-skill",
  );
  if (targetEntries.length !== 25) {
    throw new Error(`Expected 25 islandcn items, found ${targetEntries.length}`);
  }

  const out = [];
  for (const entry of targetEntries) {
    const slug = entry.name;
    const meta = ISLANDCN_META[slug];
    if (!meta) throw new Error(`Missing ISLANDCN_META for ${slug}`);

    const payload = JSON.parse(readFileSync(join(fetchDir, "reg-islandcn", `${slug}.json`), "utf8"));
    const files = (payload.files || []).map((f) => {
      if (!f.content) throw new Error(`islandcn/${slug} missing content for ${f.path}`);
      return makeFile(f.target || f.path, f.content);
    });

    // Attach shared island-core engine once on island-content so stage builds 100% from items.json
    if (slug === "island-content") {
      files.push(...coreFiles);
    }

    // Attach upstream activity demo file for activity items
    if (meta.demo) {
      const demoPath = join(repoDir, "examples", meta.demo);
      if (existsSync(demoPath)) {
        files.push(makeFile(`components/islandcn/demos/${meta.demo}`, readFileSync(demoPath, "utf8")));
      }
    }

    const title = payload.title || entry.title || slug;
    const deps = (payload.dependencies || []).join(", ");
    const pageUrl = meta.url;

    out.push({
      id: `islandcn-${slug}`,
      name: title,
      nameZh: meta.zh,
      sourceId: "islandcn",
      sourceName: "islandcn",
      sourceUrl: "https://islandcn.dev/",
      originalUrl: pageUrl,
      author: "Leo",
      repo: "https://github.com/opencoredev/islandcn",
      license: "MIT",
      licenseUrl: "https://github.com/opencoredev/islandcn/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 Leo",
      category: meta.cat,
      tags: ["islandcn", "灵动岛", "弹簧", "实时活动", "MIT", slug].filter((v, i, a) => a.indexOf(v) === i),
      description: meta.descZh,
      descriptionEn: meta.descEn,
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight: slug === "split-demo" || slug.endsWith("-activity") ? 460 : 380,
      heavy: false,
      files,
      prompt: "",
      install: `npx shadcn@latest add https://islandcn.dev/r/${slug}.json`,
      notice: [
        "MIT，Copyright (c) 2026 Leo。",
        `原页 ${pageUrl}。`,
        "仓库 https://github.com/opencoredev/islandcn。",
        `注册表 https://islandcn.dev/r/${slug}.json（依赖零动效库弹簧引擎 /r/island-core.json，另提供 Agent 技能 /r/islandcn-skill.json）。`,
        deps ? `上游声明的依赖：${deps}。` : "上游无额外第三方依赖。",
      ].join(""),
    });
  }
  return out;
}

/* =========================== 2. FABRIC KIT (49) =========================== */
const FABRICKII_META = {
  accordion: { zh: "折布手风琴", cat: "导航", descZh: "如织物般垂落展开的手风琴折叠面板，支持键盘导航与多段切换。" },
  avatar: { zh: "织纹头像", cat: "卡片", descZh: "紧凑圆形头像，支持照片、姓名首字母或由名称自动编织的专属格纹。" },
  badge: { zh: "状态徽章", cat: "卡片", descZh: "用于状态标识、计数与分类标签的小巧材质徽章。" },
  button: { zh: "弹性按压按钮", cat: "按钮", descZh: "提供三种尺寸与四种视觉变体的触感按钮，按下时产生轻微挤压形变。" },
  calendar: { zh: "织物日期区间历", cat: "表单", descZh: "像布料垂帘般展开的日期与区间选择日历。" },
  "card-stack": { zh: "织物卡片堆", cat: "卡片", descZh: "可拖拽掀起与挥手甩出的布料卡片堆，卡片在空中飘动翻折回队尾。" },
  chart: { zh: "交互式材质图表", cat: "数据图表", descZh: "支持面积图、柱状图与折线图，兼容指针悬停与键盘方向键逐点查阅。" },
  checkbox: { zh: "墨水扩散复选框", cat: "表单", descZh: "选中时墨色自中心向外润染填充的极简复选框。" },
  combobox: { zh: "织物组合选择框", cat: "表单", descZh: "支持即时筛选、单选与多选标签的布料下拉组合框。" },
  command: { zh: "全局命令面板", cat: "导航", descZh: "支持 ⌘K 唤起与模糊过滤的快捷命令搜索面板。" },
  "context-menu": { zh: "垂帘右键菜单", cat: "导航", descZh: "右键点击后从指针位置如布匹垂落展开的上下文操作菜单。" },
  "data-table": { zh: "触感数据表格", cat: "数据图表", descZh: "集排序、搜索、批量勾选与分页于一体的高密度数据表格。" },
  "date-picker": { zh: "垂落日期选择器", cat: "表单", descZh: "点击输入框即如织物垂展的轻量单日选择器。" },
  dialog: { zh: "涟漪确认弹窗", cat: "卡片", descZh: "伴随柔和涟漪弹出的模态确认与交互对话框。" },
  drape: { zh: "点阵披布光球", cat: "语音/光球", descZh: "面向智能体状态的 1-bit 点阵光球，思考时点阵布面在隐形球体上起伏舒展。" },
  drawer: { zh: "底边手势抽屉", cat: "卡片", descZh: "从屏幕底部拉出的触感抽屉，支持自由拖拽、快滑与多档吸附。" },
  dropdown: { zh: "多级织物下拉菜单", cat: "导航", descZh: "带即时展开子菜单的垂落式操作下拉菜单。" },
  dropzone: { zh: "弹性文件拖放区", cat: "表单", descZh: "拖入文件时表面像绷紧的织物般凹陷承托的上传区。" },
  folder: { zh: "缝线织物文件夹", cat: "卡片", descZh: "深浅双色缝线织物文件夹，悬停时纸张探头，点击或下拉即扇形展开。" },
  globe: { zh: "点阵国家选择地球", cat: "表单", descZh: "1-bit 点阵地球仪国家选择器，滚轮、拖拽或键入旋转拨盘并触发落点涟漪。" },
  "goo-slider": { zh: "黏液拉伸滑块", cat: "表单", descZh: "按住滑块即拉出一滴承载数值的黏液气泡，松手后自然滴落回弹。" },
  gradient: { zh: "流体抖动渐变背景", cat: "背景/Shader", descZh: "融合玻璃色带、丝绸褶皱、棱镜光影与热力光晕的指针交互渐变，辅以点阵抖动收尾。" },
  "hold-to-delete": { zh: "长按覆布删除", cat: "按钮", descZh: "长按确认危险操作时，一层织物从侧边覆过条目或按钮表面。" },
  "id-card": { zh: "挂绳织物工牌", cat: "卡片", descZh: "系于缝线挂绳上的编织工牌，拖动时会随惯性摆动并呈现布料折痕。" },
  input: { zh: "布纹校验输入框", cat: "表单", descZh: "包含标题、提示文案与织物错误抖动反馈的文本输入框。" },
  "iso-room": { zh: "等轴测房间布局器", cat: "卡片", descZh: "细线等轴测剖面房间，拖拽家具时自动抬升倾斜、磁吸对齐并支持旋转摆放。" },
  map: { zh: "可折叠旧金山布图", cat: "卡片", descZh: "按住即可像纸布地图般折叠的旧金山街区图，支持拖拽图钉定位。" },
  marble: { zh: "玻璃弹珠放大镜", cat: "文字动效", descZh: "在文字页面上自由滚动碰撞的玻璃弹珠，球面折射并高亮放大下方字句。" },
  moon: { zh: "月食点阵光球", cat: "语音/光球", descZh: "1-bit 点阵月相智能体光球，思考状态下月影缓缓掠过盘面。" },
  popover: { zh: "垂挂气泡浮层", cat: "卡片", descZh: "自触发栏柔和垂落的小型任务与详情气泡卡片。" },
  progress: { zh: "抖动边缘进度条", cat: "加载动画", descZh: "填充前沿带有细腻点阵抖动过渡的线性进度条。" },
  "pull-cord": { zh: "物理拉绳开关", cat: "按钮", descZh: "带清脆机械咔哒声的垂绳开关，下拉触发切换后绳珠会真实晃动回卷。" },
  "pull-refresh": { zh: "织物下拉刷新", cat: "滚动动效", descZh: "下拉列表顶部时边缘随指尖下沉并扇形起皱，越线松手即触发刷新。" },
  radio: { zh: "织物单选组", cat: "表单", descZh: "提供经典列表与触感卡片两种形态的单选控件组。" },
  ripple: { zh: "褶皱点阵光球", cat: "语音/光球", descZh: "1-bit 点阵布面智能体光球，思考时表面织物褶皱连绵游走。" },
  "route-map": { zh: "透视街区路线图", cat: "数据图表", descZh: "X 光风格曼哈顿中城三维街区路线图，支持拖拽旋转、配送追踪与街景巡游。" },
  scrubber: { zh: "丝线感应导览条", cat: "导航", descZh: "指针拂过时细线起伏膨胀，并如织物般垂落展示对应条目卡片。" },
  "secret-reveal": { zh: "轻纱揭秘遮罩", cat: "卡片", descZh: "覆盖于敏感内容之上的半透针织薄纱，点击或拖拽即可揭开查看。" },
  select: { zh: "垂帘下拉选择", cat: "表单", descZh: "自表单栏位自然垂落展开的单选列表控件。" },
  sheet: { zh: "织物侧边面板", cat: "卡片", descZh: "如拉动布幕般从侧边滑入的抽屉式详情面板。" },
  signature: { zh: "多特效手写签名板", cat: "表单", descZh: "笔锋随运笔速度粗细变化的签名画板，提供粉尘、布擦、抖动、融化与倒带五种橡皮擦。" },
  skeleton: { zh: "抖动织纹骨架屏", cat: "加载动画", descZh: "以点阵微光或布面涟漪起伏呈现加载状态的占位骨架屏。" },
  sortable: { zh: "织物拖拽排序列表", cat: "卡片", descZh: "抓起条目即可如软布般随手势起伏重排的可排序列表。" },
  switch: { zh: "倾身弹性开关", cat: "表单", descZh: "拨动时圆钮顺势前倾过渡的触感开关。" },
  tabs: { zh: "织物黏液标签页", cat: "导航", descZh: "支持内容面板切换与紧凑分段值的材质标签页组件。" },
  textarea: { zh: "自增高文本域", cat: "表单", descZh: "随输入自动增高、内置字数统计并带错误震动反馈的多行文本域。" },
  toast: { zh: "垂落通知轻提示", cat: "卡片", descZh: "从顶部柔和落下的通知气泡，同时支持持续追踪智能体任务进度。" },
  tooltip: { zh: "瞬显材质提示框", cat: "卡片", descZh: "响应迅速的工具提示，在相邻触发器间移动时无缝衔接零延迟。" },
  zipper: { zh: "真实拉链揭露控件", cat: "按钮", descZh: "拖动拉头即可逐齿咬合分离并向两侧翻卷布片的交互拉链。" },
};

const FK_HEAVY = new Set([
  "card-stack",
  "drape",
  "folder",
  "globe",
  "gradient",
  "id-card",
  "iso-room",
  "map",
  "marble",
  "moon",
  "pull-cord",
  "pull-refresh",
  "ripple",
  "route-map",
  "signature",
  "zipper",
]);

function buildFabricKit() {
  const reg = JSON.parse(readFileSync(join(fetchDir, "fabrickit-registry.json"), "utf8"));
  const repoDir = join(fetchDir, "repos/fabric-kit");
  const uiEntries = (reg.items || []).filter((it) => it.type === "registry:ui");
  if (uiEntries.length !== 49) {
    throw new Error(`Expected 49 Fabric Kit UI items, found ${uiEntries.length}`);
  }

  // Preload shared libs so every item includes only the shared engines it depends on
  const sharedLibFiles = new Map();
  for (const it of reg.items || []) {
    if (it.type === "registry:lib") {
      const p = JSON.parse(readFileSync(join(fetchDir, "reg-fabrickit", `${it.name}.json`), "utf8"));
      sharedLibFiles.set(
        it.name,
        (p.files || []).map((f) => makeFile(f.target || f.path, f.content)),
      );
    }
  }
  const fabricCss = readFileSync(join(repoDir, "styles/fabric.css"), "utf8");
  const carouselCss = readFileSync(join(repoDir, "app/carousel.css"), "utf8");
  const slidesTsx = readFileSync(join(repoDir, "components/docs/slides.tsx"), "utf8");
  const carouselJs = readFileSync(join(repoDir, "components/docs/carousel-engine.js"), "utf8");
  const iconTsx = readFileSync(join(repoDir, "demos/icon.tsx"), "utf8");

  const out = [];
  for (const entry of uiEntries) {
    const slug = entry.name;
    const meta = FABRICKII_META[slug];
    if (!meta) throw new Error(`Missing FABRICKII_META for ${slug}`);

    const payload = JSON.parse(readFileSync(join(fetchDir, "reg-fabrickit", `${slug}.json`), "utf8"));
    const files = [];
    const seenPaths = new Set();
    const pushUnique = (fileObj) => {
      if (!seenPaths.has(fileObj.path)) {
        seenPaths.add(fileObj.path);
        files.push(fileObj);
      }
    };

    for (const f of payload.files || []) {
      if (!f.content) throw new Error(`fabrickit/${slug} missing content for ${f.path}`);
      pushUnique(makeFile(f.target || f.path, f.content));
    }

    // Include declared shared lib dependencies (cloth-drop, dither, goo-slide, mount, etc.)
    for (const depUrl of payload.registryDependencies || []) {
      const m = depUrl.match(/\/r\/([^/]+)\.json$/);
      if (m && sharedLibFiles.has(m[1])) {
        for (const sf of sharedLibFiles.get(m[1])) pushUnique(sf);
      }
    }

    // Attach shared theme & demo support files once on accordion so stage builds 100% from items.json
    if (slug === "accordion") {
      pushUnique(makeFile("styles/fabric.css", fabricCss));
      pushUnique(makeFile("styles/carousel.css", carouselCss));
      pushUnique(makeFile("demos/icon.tsx", iconTsx));
      pushUnique(makeFile("demos/_slides.tsx", slidesTsx));
      pushUnique(makeFile("demos/_carousel-engine.js", carouselJs));
      // Also guarantee all 9 shared lib engines exist in catalog even if indirectly referenced
      for (const libFiles of sharedLibFiles.values()) {
        for (const sf of libFiles) pushUnique(sf);
      }
    }

    // Attach upstream demo & demo css
    const demoTsx = join(repoDir, "demos", `${slug}-demo.tsx`);
    if (existsSync(demoTsx)) {
      pushUnique(makeFile(`demos/${slug}-demo.tsx`, readFileSync(demoTsx, "utf8")));
    }
    const demoCss = join(repoDir, "demos", `${slug}-demo.css`);
    if (existsSync(demoCss)) {
      pushUnique(makeFile(`demos/${slug}-demo.css`, readFileSync(demoCss, "utf8")));
    }

    const title = payload.title || entry.title || slug;
    const descEn = (payload.description || entry.description || "").trim();
    const deps = (payload.dependencies || []).join(", ");
    const pageUrl = `https://fabrickit.org/docs/${slug}`;

    out.push({
      id: `fabrickit-${slug}`,
      name: title,
      nameZh: meta.zh,
      sourceId: "fabrickit",
      sourceName: "Fabric Kit",
      sourceUrl: "https://fabrickit.org/",
      originalUrl: pageUrl,
      author: "Aditya Sur",
      repo: "https://github.com/inkspireadi/fabric-kit",
      license: "MIT",
      licenseUrl: "https://github.com/inkspireadi/fabric-kit/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 Aditya Sur",
      category: meta.cat,
      tags: ["Fabric Kit", "织物", "材质", "抖动", "MIT", slug].filter((v, i, a) => a.indexOf(v) === i),
      description: meta.descZh,
      descriptionEn: descEn,
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight: FK_HEAVY.has(slug) ? 520 : 460,
      heavy: FK_HEAVY.has(slug),
      files,
      prompt: "",
      install: `npx shadcn@latest add https://fabrickit.org/r/${slug}.json`,
      notice: [
        "MIT，Copyright (c) 2026 Aditya Sur。",
        `原页 ${pageUrl}。`,
        "仓库 https://github.com/inkspireadi/fabric-kit。",
        `注册表 https://fabrickit.org/r/${slug}.json（依赖的共享材质引擎与主题 /r/theme.json 已随源集一并收录）。`,
        deps ? `上游声明的依赖：${deps}。` : "上游无额外第三方依赖。",
      ].join(""),
    });
  }
  return out;
}

/* =========================== 3. SYNTHKIT (30) =========================== */
const SYNTHKIT_META = {
  button: { zh: "硬件触感按钮", cat: "按钮", descZh: "圆角标签造型的日常硬件按钮，具备与琴键一致的按压井、弹簧回弹与机械音效。" },
  key: { zh: "键帽与锁存开关", cat: "按钮", descZh: "硬件合成器键帽控件：Key 为瞬时按键，Toggle 为带指示灯的锁存按键。" },
  keybed: { zh: "合成器琴键床", cat: "游戏 UI", descZh: "内嵌于机身的乐器琴键阵列，支持圆形网格键、钢琴键与高键帽布局，实时触发音符事件。" },
  segmented: { zh: "分段按键排", cat: "导航", descZh: "基于 Radix ToggleGroup 的单选按键组，每次按压回弹并点亮当前选中档位指示灯。" },
  fader: { zh: "印刷刻度推子", cat: "表单", descZh: "基于 Radix Slider 的横向或纵向合成器推子，附带机身凹槽与丝印刻度。" },
  dial: { zh: "阻尼旋转旋钮", cat: "表单", descZh: "提供滚花、翼片、圆柱与沟槽四种帽型的有限行程旋钮，带刻度丝印与棘轮档位感。" },
  encoder: { zh: "无极旋转编码器", cat: "表单", descZh: "无止点的 360° 无限旋钮，每圈 24 格清脆刻度，支持循环取值与方向映射。" },
  selector: { zh: "多档波段旋钮", cat: "表单", descZh: "基于 Radix RadioGroup 的硬档位旋转选择器，适合在具名波形或模式间切换。" },
  display: { zh: "点阵液晶显示屏", cat: "数据图表", descZh: "嵌入式点阵像素读数屏幕，清晰呈现参数标签、大号数值与多颗状态指示灯。" },
  case: { zh: "合成器机身外壳", cat: "卡片", descZh: "按单元格网格承载硬件部件的机箱外壳，支持整块深色面板或口袋凹槽布局。" },
  stage: { zh: "光影材质展示台", cat: "背景/Shader", descZh: "承托硬件机箱的桌面材质舞台，提供纸张、混凝土、毛毡与胡桃木表面及真实日光投影。" },
  blank: { zh: "空白盲板面板", cat: "卡片", descZh: "同材质素面填充盲板，用于补齐机箱网格空位，可选配四角螺丝。" },
  grille: { zh: "扬声器冲孔网罩", cat: "卡片", descZh: "圆孔或条槽穿孔扬声器格栅面板，支持齐平镂空直切底层机身表面。" },
  screw: { zh: "机箱固定螺丝", cat: "卡片", descZh: "居中排布的同材质硬件螺丝装饰件，支持素面、一字槽与十字槽三种样式。" },
  print: { zh: "机箱丝印标注", cat: "文字动效", descZh: "印制于面板表面的乐器铭牌、分组标题、参数标签与区域分割标线。" },
  roller: { zh: "滚轮字鼓选择器", cat: "表单", descZh: "拇指拨动滚花轮即可转动印刷字鼓的离散选项滚动选择器。" },
  jack: { zh: "音频插孔面板件", cat: "卡片", descZh: "俯视视角的 3.5mm 与 6.35mm 音频接口螺母装饰件，旁附丝印端口名。" },
  "slide-rule": { zh: "收音机游标刻度尺", cat: "数据图表", descZh: "经典收音机游标调谐窗，指针沿多波段丝印刻度随数值平滑横移。" },
  gauge: { zh: "玻璃表盘指针表", cat: "数据图表", descZh: "玻璃罩下弧形刻度的复古指针仪表，默认 VU 电平表并实时摆动指示。" },
  pad: { zh: "力度橡胶打击垫", cat: "游戏 UI", descZh: "可敲击的方形橡胶鼓垫，支持力度与触后感应并在触发时按色调亮起。" },
  lamp: { zh: "面板发光指示灯", cat: "卡片", descZh: "带丝印标签的单颗发光透镜或阶梯式多灯电平指示排。" },
  wheel: { zh: "弯音与调制滚轮", cat: "表单", descZh: "立于面板凹槽的连续拇指滚轮，开启弹簧即自动回中作弯音轮，关闭则定格作调制轮。" },
  ribbon: { zh: "发光触控滑带", cat: "表单", descZh: "配有灯珠阵列的触摸感应条，轻触即跳转至指尖位置，可选弹簧自动回中。" },
  stick: { zh: "双轴弹性摇杆", cat: "表单", descZh: "任意方向推动并自动回中的二维拇指摇杆，输出 -1 至 1 的 X/Y 连续坐标。" },
  meter: { zh: "像素点阵进度表", cat: "加载动画", descZh: "在小尺寸点阵屏上以像素块绘制的确定进度或步进状态指示条。" },
  "slide-switch": { zh: "多档滑动拨动开关", cat: "表单", descZh: "在两档或三档具名位置间清晰滑移的方形拨块开关。" },
  switch: { zh: "凹槽拨动开关", cat: "表单", descZh: "基于 Radix Switch 的电源拨钮，圆形拨头嵌于内凹胶囊滑道内。" },
  "record-player": { zh: "俯视黑胶唱机", cat: "卡片", descZh: "点击唱片即可启停的俯视黑胶转盘，支持 33⅓ 与 45 转速及唱臂随动循迹。" },
  "disc-player": { zh: "顶掀式光盘播放器", cat: "卡片", descZh: "俯视顶置光驱托盘与滚花压镇，点击镜面或彩印光盘即可加速旋转。" },
  "in-5": { zh: "IN-5 口袋橡胶合成器", cat: "游戏 UI", descZh: "内置鼓点伴奏、和弦与琶音器的可演奏口袋合成器，基于零依赖 Web Audio 实时发声。" },
};

function buildSynthKit() {
  const reg = JSON.parse(readFileSync(join(fetchDir, "synthkit-registry.json"), "utf8"));
  const repoDir = join(fetchDir, "repos/synthkit");
  const stylesDir = join(repoDir, "registry/synthkit/styles");

  const basePayload = JSON.parse(readFileSync(join(fetchDir, "reg-synthkit/synthkit.json"), "utf8"));
  const soundsPayload = JSON.parse(readFileSync(join(fetchDir, "reg-synthkit/sounds.json"), "utf8"));
  const themePayload = JSON.parse(readFileSync(join(fetchDir, "reg-synthkit/shadcn-theme.json"), "utf8"));

  const baseFiles = (basePayload.files || []).map((f) => makeFile(f.target || f.path, f.content));
  const soundsFiles = (soundsPayload.files || []).map((f) => makeFile(f.target || f.path, f.content));
  const synthkitBaseCss = readFileSync(join(stylesDir, "synthkit.css"), "utf8");

  const targetEntries = (reg.items || []).filter(
    (it) => it.type === "registry:ui" || it.type === "registry:block",
  );
  if (targetEntries.length !== 30) {
    throw new Error(`Expected 30 SynthKit items, found ${targetEntries.length}`);
  }

  const out = [];
  for (const entry of targetEntries) {
    const slug = entry.name;
    const meta = SYNTHKIT_META[slug];
    if (!meta) throw new Error(`Missing SYNTHKIT_META for ${slug}`);

    const payload = JSON.parse(readFileSync(join(fetchDir, "reg-synthkit", `${slug}.json`), "utf8"));
    const files = (payload.files || []).map((f) => {
      if (!f.content) throw new Error(`synthkit/${slug} missing content for ${f.path}`);
      return makeFile(f.target || f.path, f.content);
    });

    // Include per-part MIT stylesheet when present
    const partCssPath = join(stylesDir, "synthkit", `${slug}.css`);
    if (existsSync(partCssPath)) {
      files.push(makeFile(`styles/synthkit/${slug}.css`, readFileSync(partCssPath, "utf8")));
    }

    // Include official usage example for UI parts
    const usagePath = join(repoDir, "src/docs/usage", `${slug}.tsx`);
    if (existsSync(usagePath)) {
      files.push(makeFile(`demos/${slug}-usage.tsx`, readFileSync(usagePath, "utf8")));
    }

    // Attach shared base runtime, Web Audio sounds, base CSS & shadcn-theme once on in-5
    if (slug === "in-5") {
      files.push(...baseFiles, ...soundsFiles);
      files.push(makeFile("styles/synthkit.css", synthkitBaseCss));
      files.push(makeFile("styles/shadcn-theme.json", JSON.stringify(themePayload.cssVars || {}, null, 2)));
    }

    const title = payload.title || entry.title || slug;
    const descEn = (payload.description || entry.description || "").trim();
    const deps = (payload.dependencies || []).join(", ");
    const pageUrl = slug === "in-5" ? "https://synthkit.dev/kits/in-5" : `https://synthkit.dev/components/${slug}`;

    out.push({
      id: `synthkit-${slug}`,
      name: title,
      nameZh: meta.zh,
      sourceId: "synthkit",
      sourceName: "SynthKit",
      sourceUrl: "https://synthkit.dev/",
      originalUrl: pageUrl,
      author: "Cory Williams",
      repo: "https://github.com/synthkit/synthkit",
      license: "MIT",
      licenseUrl: "https://github.com/synthkit/synthkit/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 Cory Williams",
      category: meta.cat,
      tags: ["SynthKit", "硬件", "合成器", "音频", "MIT", slug].filter((v, i, a) => a.indexOf(v) === i),
      description: meta.descZh,
      descriptionEn: descEn,
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight: slug === "in-5" ? 540 : slug === "keybed" || slug === "record-player" || slug === "disc-player" ? 460 : 400,
      heavy: slug === "in-5",
      files,
      prompt: "",
      install: `npx shadcn@latest add https://synthkit.dev/r/${slug}.json`,
      notice: [
        "MIT（代码与样式；README 注明 SynthKit 名称与标志商标除外），Copyright (c) 2026 Cory Williams。",
        `原页 ${pageUrl}。`,
        "仓库 https://github.com/synthkit/synthkit。",
        `注册表 https://synthkit.dev/r/${slug}.json（依赖基础模块 /r/synthkit.json、音效 /r/sounds.json 与样式表，均已随源集收录）。`,
        deps ? `上游声明的依赖：${deps}。` : "上游依赖：clsx、tailwind-merge、radix-ui。",
      ].join(""),
    });
  }
  return out;
}

const icItems = buildIslandcn();
const fkItems = buildFabricKit();
const skItems = buildSynthKit();
const additions = [...icItems, ...fkItems, ...skItems];

const itemsPath = join(root, "src/data/items.json");
const existing = JSON.parse(readFileSync(itemsPath, "utf8"));

const NEW_SOURCES = new Set(["islandcn", "fabrickit", "synthkit"]);
const filtered = existing.filter((it) => !NEW_SOURCES.has(it.sourceId));
const existingIds = new Set(filtered.map((it) => it.id));
for (const it of additions) {
  if (existingIds.has(it.id)) throw new Error(`Duplicate ID detected: ${it.id}`);
  existingIds.add(it.id);
}

const merged = [...filtered, ...additions];
writeFileSync(itemsPath, JSON.stringify(merged, null, 2) + "\n");

console.log(
  `Added: islandcn=${icItems.length}, fabrickit=${fkItems.length}, synthkit=${skItems.length} (total +${additions.length})`,
);
console.log(`Catalog total: ${merged.length} (was ${filtered.length})`);
