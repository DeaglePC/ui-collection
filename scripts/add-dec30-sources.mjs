/**
 * Add 3 verified 100% free MIT UI component libraries to src/data/items.json:
 *   1. Sakuga VFX   (30 standalone zero-dependency anime VFX Web Components + shared core.js)
 *   2. Liqui Design (42 free MIT Base UI liquid-glass components, lens kernel & media-player + @liqui-design/glass)
 *   3. Wobnimo      (20 living 3D WebGL2 raymarched mascot characters + zero-dependency @wobnimo/engine)
 *
 * Usage:
 *   FETCH_DIR=/path/to/scratch node scripts/add-dec30-sources.mjs
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const fetchDir = process.env.FETCH_DIR || "/tmp/yuanji-fetch-dec30";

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
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const nextRel = rel ? `${rel}/${entry.name}` : entry.name;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full, nextRel));
    else out.push(nextRel);
  }
  return out.sort();
}

/* =========================== 1. SAKUGA VFX (30) =========================== */
const SAKUGA_META = {
  "button": ["作画冲击帧按钮", "按钮", "按下挤压蓄力、松手单帧反色爆发冲击波与拟声词的零依赖作画按钮。", "Anime impact-frame button that squashes on press, inverts for one frame on release, and erupts with clouds and cel onomatopoeia."],
  "toggle": ["漫画冲刺拨动开关", "表单", "拨动瞬间滑块拉出速度线与冲刺烟尘并弹性回弹的日式作画开关。", "Toggle switch whose thumb dashes across the track with anime speed lines, dust puffs, and crisp spring recoil."],
  "slider": ["蓄力能量滑块", "表单", "随拖动逐步激发火花、漫画速度线与边缘冲击反馈的作画滑动条。", "Range slider that escalates anime motion trails, sparks, and tactile overshoot as you drag."],
  "checkbox": ["闪光勾选复选框", "表单", "勾选瞬间打出星芒闪光、挤压回弹与漫画击打特效的独立复选框。", "Checkbox that pops with an anime flash burst, squash-and-stretch recoil, and hand-drawn checkmark."],
  "radio": ["光束切选单选组", "表单", "选项切换时触发能量聚焦光环与弹性压扁反馈的作画单选按钮组。", "Radio group animating option switches with crisp cel-shaded bursts and tactile squash recoil."],
  "input": ["击键震动输入框", "表单", "键入与聚焦时伴随漫画击键微震、火花与拟声词特效的作画文本框。", "Text input that responds to typing and focus with anime keystroke pulses, sparks, and cel accents."],
  "tabs": ["疾风切换标签页", "导航", "标签滑块高速穿梭并拖出残影尾迹与着陆尘烟的作画标签页。", "Tabs bar whose indicator whips between tabs with smear trails and landing dust puffs."],
  "progress": ["风暴云涌进度条", "加载动画", "进度前沿裹挟雷云、飞石与速度线推进，满格时爆发冲击帧的进度条。", "Loading bar ridden by a growing storm cloud, speed lines, and pebbles, erupting in an impact burst at 100%."],
  "rating": ["热血连击评星条", "表单", "逐级点亮星标并触发闪光与弹跳震动反馈的作画评分控件。", "Anime-styled rating bar that pops each selected star with crisp bursts and cel sparkle."],
  "toast": ["疾驰落尘轻提示", "卡片", "以高速残影划入屏幕并在着陆刹那扬起作画尘烟的通知轻提示。", "Notification toast that streaks into view with smear frames and skids to a halt in anime dust clouds."],
  "tooltip": ["漫画气泡提示框", "卡片", "悬停触发时如漫画分镜气泡般弹性弹出并伴随微尘的提示控件。", "Hover tooltip that pops in like a hand-inked manga speech bubble with crisp spring timing."],
  "dropzone": ["陨石落坑拖拽区", "表单", "悬停时透视弯曲并悬浮碎石，释放文件瞬间砸出方块碎裂与烟柱的上传区。", "Drag-and-drop upload zone bowing in 3D perspective with levitating rubble and a crater-slam drop impact."],
  "command": ["集中线命令面板", "导航", "展开自带漫画集中线切入、选中行以粉色斩击劈开并爆发冲击帧的命令面板。", "Command palette slamming in with radial manga focus lines, a pink crescent row slash, and impact execution."],
  "agent-status": ["多态智能体状态徽章", "AI 界面组件", "以作画粒子、电弧与冲锋光效呈现思考、执行、完成等状态的智能体指示器。", "AI agent status badge visualizing thinking, tool use, and completion with cel sparks and anime VFX."],
  "select": ["弹射展开下拉选择", "表单", "展开与选中项切换时呈现漫画弹出速度线与弹跳落位的下拉选择器。", "Custom select menu with punchy anime dropdown reveal, crisp selection bursts, and spring settle."],
  "pull-refresh": ["液态拉断下拉刷新", "滚动动效", "下拉时整张白卡拉伸形变直至液态扯断并溅起双色作画水花的刷新控件。", "Pull-to-refresh card that stretches as one continuous liquid silhouette before snapping into cel splash jets."],
  "swipe-deck": ["干刷残影滑动卡叠", "卡片", "左右甩牌时拖出中村风干刷残影与双色旋风丝带的交互卡片叠。", "Draggable card stack that whips outgoing cards with razor-tapered dry-brush smears and wind ribbons."],
  "stepper": ["震击计数步进器", "表单", "每次增减伴随数字压扁跳动与漫画微震反馈的零依赖步进控件。", "Numeric stepper giving every increment and decrement a punchy squash rebound and cel spark."],
  "copy": ["瞬闪复制胶囊钮", "按钮", "点击复制即刻触发斩击闪光与完成星芒的命令行代码复制药丸。", "One-click copy pill that flashes on copy with anime impact frames and celebratory cel sparkles."],
  "accordion": ["折页冲压手风琴", "导航", "展开与折叠自带漫画弹性缓冲与尘烟细节的可折叠手风琴面板。", "Collapsible accordion panel unfolding with cel-shaded dust puffs and lively anime spring physics."],
  "segmented": ["高速滑轨分段控件", "导航", "分段滑块伴随漫画残影疾驰切换并弹性刹停的选项分段栏。", "Segmented bar whose active pill darts across options with crisp smear frames and bounce settle."],
  "composer": ["光束发射对话输入框", "AI 界面组件", "打字伴随脉冲震动、发送瞬间压缩活塞并沿作画光束火箭升空的对话输入器。", "AI prompt composer with keystroke pulses and a full beam-launch rocket blast on submit."],
  "otp": ["电弧连击验证码输入", "表单", "四格输入逐级触发击打印记与箱间闪电链，末位引爆全行雷击必杀的验证码框。", "4-hit combo OTP input escalating from stamp hits and box-to-box lightning to a full-row electric finisher."],
  "dialog": ["重锤砸地模态窗口", "卡片", "斜角透视坠落砸出烟柱与碎块立方体，关闭时化作利刃冲天收束的模态对话框。", "Modal dialog that slams onto the viewport with Yoshinari smoke plumes and 3D rubble cubes, zipping upward on close."],
  "hold-button": ["蓄能长按确认钮", "按钮", "持续按压不断累积电火花与震动张力，满槽爆发确认冲击波的长按防护按钮。", "Hold-to-confirm button building tension sparks and vibration until erupting into a confirmed impact burst."],
  "star-rating": ["连击爆星五星评分", "表单", "按星级递进升级连击气场、满星引爆漫画光环与彩星的五星评分组件。", "Escalating combo star rating that amps up cel sparks with each star and unleashes a full 5-star burst."],
  "notify-stack": ["板野马戏团通知栈", "卡片", "新通知沿螺旋尾迹俯冲落位，一键清空化作多道导弹尾迹凌空爆破的通知队列。", "Itano Circus notification stack where toasts swoop in on corkscrew contrails and blast away mid-air on clear."],
  "popover": ["忍法卷轴弹出浮层", "卡片", "忍术烟雾散开后以 3D 旋转卷轴实时展开浮层，关闭时卷回烟环的弹出面板。", "Ninja-scroll popover that unrolls smoothly behind a 3D spinning scroll roller and rolls back into a smoke ring."],
  "sortable": ["机甲锁扣拖拽排序", "表单", "拖拽重排并在落位刹那喷射机甲排气烟雾与碎块锁定的交互排序列表。", "Drag-to-reorder sortable list snapping rows into place with mecha exhaust plumes and cel lock-in VFX."],
  "dial": ["超频爆表旋钮仪表", "数据图表", "低档平稳可控、逼近红线时指针剧震冒火花并引爆双层超频冲击波的旋钮表盘。", "Overdrive tachometer dial escalating from calm control to trembling redline sparks and a full overdrive burst."],
};

function buildSakugaVFX() {
  const sDir = join(fetchDir, "sakuga-vfx");
  const reg = JSON.parse(readFileSync(join(sDir, "registry.json"), "utf8"));
  const coreJs = readFileSync(join(sDir, "core.js"), "utf8");
  const out = [];

  for (let idx = 0; idx < reg.items.length; idx++) {
    const it = reg.items[idx];
    const slug = it.name;
    const meta = SAKUGA_META[slug];
    if (!meta) throw new Error(`Missing SAKUGA_META for ${slug}`);
    const [nameZh, category, descZh, descEn] = meta;

    const jsRel = `${slug}/${slug}.js`;
    const htmlRel = `${slug}/index.html`;
    const files = [
      makeFile(jsRel, readFileSync(join(sDir, jsRel), "utf8")),
    ];
    if (existsSync(join(sDir, htmlRel))) {
      files.push(makeFile(htmlRel, readFileSync(join(sDir, htmlRel), "utf8")));
    }
    if (idx === 0) {
      files.push(makeFile("core.js", coreJs));
    }

    const pageUrl = `https://sakuga-vfx.vercel.app/${slug}/`;
    out.push({
      id: `sakugavfx-${slug}`,
      name: it.title || `Sakuga ${slug}`,
      nameZh,
      sourceId: "sakugavfx",
      sourceName: "Sakuga VFX",
      sourceUrl: "https://sakuga-vfx.vercel.app/",
      originalUrl: pageUrl,
      author: "Justin Finkelman",
      repo: "https://github.com/finktheartist/sakuga-vfx",
      license: "MIT",
      licenseUrl: "https://github.com/finktheartist/sakuga-vfx/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 Justin Finkelman",
      category,
      tags: ["Sakuga VFX", "作画特效", "Web Components", "零依赖", "漫画", "MIT", slug].filter((v, i, a) => a.indexOf(v) === i),
      description: descZh,
      descriptionEn: descEn,
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight: ["dropzone", "command", "pull-refresh", "swipe-deck", "composer", "dialog", "notify-stack", "popover", "sortable", "dial"].includes(slug) ? 460 : 380,
      heavy: false,
      files,
      prompt: "",
      install: `<script src="/sakuga-vfx/${slug}.js"></script>`,
      notice: [
        "MIT，Copyright (c) 2026 Justin Finkelman（100% 免费开源，无 Pro 档；独立零依赖单文件 Web Component，内含裁剪版 core.js 与 38 组 Potrace 矢量拟声词路径）。",
        `原页 ${pageUrl}。`,
        "仓库 https://github.com/finktheartist/sakuga-vfx。",
      ].join(""),
    });
  }
  return out;
}

/* =========================== 2. LIQUI DESIGN (42) =========================== */
const LIQUI_META = {
  "button": ["液态玻璃按钮", "按钮", "基于零 WebGL SVG 折射滤镜打造的液态玻璃交互按钮，支持品牌实心与透明玻璃态。", "Refracting liquid-glass button built on Base UI and zero-WebGL SVG displacement filters."],
  "checkbox": ["液态玻璃复选框", "表单", "带柔和折射边框与清晰选中高亮反馈的 Base UI 液态玻璃复选框。", "Liquid-glass checkbox combining crisp tactile selection with subtle optical rim highlights."],
  "field": ["液态玻璃表单字段", "表单", "集成标签、输入控件、辅助说明与校验状态的完整液态玻璃表单字段封装。", "Accessible form field wrapper pairing labels, descriptions, and validation over glass controls."],
  "accordion": ["液态玻璃手风琴", "导航", "每个折叠面板均具备实时背景光学折射与连续超椭圆圆角的手风琴组件。", "Collapsible glass accordion with continuous squircle corners and live optical backdrop refraction."],
  "alert-dialog": ["液态玻璃警示弹窗", "卡片", "用于确认关键或破坏性操作的折射玻璃警示对话框，含遮罩与焦点锁定。", "Refracting alert dialog for high-stakes confirmation flows with backdrop scrim and focus trapping."],
  "context-menu": ["液态玻璃右键菜单", "导航", "在指针位置弹出、支持多级子菜单与快捷键提示的光学折射右键菜单。", "Pointer-anchored liquid-glass context menu supporting nested submenus, check items, and shortcuts."],
  "dialog": ["液态玻璃模态弹窗", "卡片", "悬浮于任意图像或渐变背景之上的高质感液态玻璃模态窗口。", "Modal dialog floating over imagery or gradients with real-time edge refraction and specular rims."],
  "popover": ["液态玻璃弹出浮层", "卡片", "紧随触发控件定位并实时折射后方色彩与几何层次的轻盈玻璃浮层。", "Floating liquid-glass popover panel refracting underlying gradients and imagery with crisp specular edges."],
  "tooltip": ["液态玻璃提示气泡", "卡片", "悬停或聚焦触发时轻柔浮现的紧凑型折射玻璃文字提示胶囊。", "Compact optical-glass tooltip capsule floating above controls on hover or keyboard focus."],
  "switch": ["光学透镜拨动开关", "表单", "滑块内置独立光学透镜折射内核、拨动时如真实水滴滑行的玻璃开关。", "Toggle switch featuring a custom lens-kernel glass thumb that refracts as it slides smoothly."],
  "slider": ["光学透镜范围滑块", "表单", "可拖动透镜滑块在轨道上实时弯曲下方色彩、支持单值与双端区间的玻璃滑块。", "Range slider whose moving optical lens thumb bends the backdrop underneath with spring physics."],
  "select": ["液态玻璃下拉选择", "表单", "兼具半透明玻璃触发栏与实时折射选项弹层的 Base UI 下拉选择器。", "Accessible select control pairing a glass trigger with a refracting popup list of options."],
  "tabs": ["液态玻璃标签页", "导航", "带流动玻璃态激活指示器与平滑切换手感的液态玻璃标签页导航。", "Tabs navigation featuring a luminous liquid-glass active indicator sliding across tab triggers."],
  "tab-bar": ["光学透镜底部标签栏", "导航", "采用独立透镜折射胶囊滑块的移动端/桌面端悬浮玻璃标签栏。", "Floating glass tab bar driven by the lens refraction kernel for a tactile sliding optical capsule."],
  "toggle": ["液态玻璃切换按钮", "按钮", "在静息透明与激活高亮间清晰切换状态的单态玻璃切换按钮。", "Two-state liquid-glass toggle button shifting cleanly between resting and active highlights."],
  "toggle-group": ["液态玻璃切换按钮组", "按钮", "将多个玻璃切换按钮整合于连续同心圆角容器中的单选/多选工具组。", "Segmented toggle button group arranged inside a concentric squircle liquid-glass bar."],
  "menu": ["液态玻璃下拉菜单", "导航", "支持分组、分隔线、勾选与级联子菜单的光学折射玻璃下拉菜单。", "Dropdown action menu rendered on a refracting glass surface with groups, checkboxes, and submenus."],
  "radio-group": ["液态玻璃单选按钮组", "表单", "带光学边界高光与利落选中圆点指示的 Base UI 玻璃单选组。", "Accessible radio group with optical rim borders and crisp active state indicators."],
  "progress": ["液态玻璃进度条", "加载动画", "嵌入玻璃凹槽轨道并流畅推进高光填充条的任务进度指示器。", "Linear progress bar pairing a frosted glass track with a smooth luminous fill indicator."],
  "menubar": ["液态玻璃顶部菜单栏", "导航", "仿桌面级应用体验的多菜单联动光学折射顶部菜单栏组件。", "Desktop-grade liquid-glass menubar with keyboard roving and cascading refracting menus."],
  "number-field": ["液态玻璃数字输入框", "表单", "集成加减步进按钮与精细数值格式化能力的玻璃态数字输入控件。", "Numeric input field with integrated glass increment/decrement buttons and formatting support."],
  "toast": ["液态玻璃堆叠轻提示", "卡片", "从视口边缘轻盈弹出并折射后景色彩的 Base UI 玻璃通知提示系统。", "Refracting glass toast notification stack built on Base UI Toast manager primitives."],
  "separator": ["液态玻璃分隔线", "卡片", "适配明暗背景与玻璃容器层次的水平/垂直光学微光分隔细线。", "Hairline horizontal and vertical optical separator tuned for glass surfaces and panels."],
  "avatar": ["液态玻璃用户头像", "卡片", "带玻璃高光描边与回退首字母呈现的圆形/超椭圆头像组件。", "Avatar frame with subtle glass rim speculars and crisp fallback initials over colorful backdrops."],
  "collapsible": ["液态玻璃折叠面板", "导航", "轻巧收纳次要详情并保持边缘折射一致性的可展开折叠玻璃容器。", "Expandable glass disclosure container smoothly revealing secondary content on demand."],
  "meter": ["液态玻璃计量仪表条", "数据图表", "直观可视化容量、负载或阈值区间的光学玻璃水平计量条。", "Horizontal liquid-glass meter visualizing capacity, utilization, and threshold ranges."],
  "input": ["液态玻璃文本输入框", "表单", "内置玻璃凹槽层次与清晰聚焦光环的原生无障碍文本输入框。", "Accessible text input styled with translucent glass depth and crisp focus rim feedback."],
  "fieldset": ["液态玻璃表单分组框", "表单", "以标题与玻璃面板边界优雅组织关联表单控件的语义化分组容器。", "Semantic fieldset grouping related glass form controls beneath a crisp legend header."],
  "form": ["液态玻璃表单容器", "表单", "整合字段校验、提交处理与玻璃交互控件的完整 Base UI 表单示例。", "Complete Base UI glass form combining field validation, accessible errors, and glass submit controls."],
  "checkbox-group": ["液态玻璃多选复选组", "表单", "支持父级全选/半选联动与多项协同管理的液态玻璃复选框组。", "Coordinated checkbox group supporting multi-selection and parent indeterminate state."],
  "scroll-area": ["液态玻璃滚动视口", "滚动动效", "内置悬浮折射滚动条滑块与柔边遮罩的自定义滚动区域组件。", "Custom scroll viewport featuring a floating translucent scrollbar thumb and smooth edge fades."],
  "toolbar": ["液态玻璃悬浮工具栏", "导航", "汇集按钮、切换组与分隔符于单一折射胶囊的交互式编辑工具栏。", "Interactive floating toolbar unifying glass buttons, toggle groups, and separators in one refracting bar."],
  "preview-card": ["液态玻璃悬停预览卡", "卡片", "悬停链接或触发词时平滑浮现的折射玻璃富媒体预览浮卡。", "Hover-triggered liquid-glass preview card revealing rich contextual details over the page."],
  "navigation-menu": ["液态玻璃导航菜单", "导航", "带动态共享玻璃视口与平滑面板过渡的多栏目主站导航菜单。", "Multi-section navigation menu with an animated refracting glass viewport for dropdown panels."],
  "combobox": ["液态玻璃组合搜索框", "表单", "支持实时筛选、键盘导航与折射弹层候选列表的组合选择输入框。", "Filterable combobox pairing live search input with a refracting liquid-glass option popup."],
  "autocomplete": ["液态玻璃自动补全框", "表单", "随输入即时联想匹配项并在玻璃下拉面板中清晰高亮的自动补全控件。", "Typeahead autocomplete input surfacing live suggestions inside a refracting glass list."],
  "drawer": ["液态玻璃侧边抽屉", "导航", "支持手势滑动关闭与边缘光学色散质感的 Base UI 玻璃抽屉面板。", "Swipeable liquid-glass drawer sheet sliding smoothly from the viewport edge with optical refraction."],
  "otp-field": ["液态玻璃验证码框", "表单", "分格排布、支持整段粘贴与清晰聚焦高亮的一次性验证码玻璃输入组。", "Segmented liquid-glass OTP code field with paste support and crisp per-slot focus states."],
  "listbox": ["液态玻璃列表选择框", "表单", "支持单选、多选与键盘漫游的高对比度光学折射列表选择容器。", "Keyboard-accessible liquid-glass listbox supporting single and multi-item selection."],
  "password-field": ["液态玻璃密码输入框", "表单", "内置显隐切换按钮与流畅聚焦折射质感的 Base UI 玻璃密码输入组件。", "Password input field combining Base UI visibility toggling with translucent liquid-glass styling."],
  "lens": ["可拖拽光学折射放大镜", "卡片", "专为小型交互控件打造的零 WebGL 光学透镜内核：求解曲率剖面、烘焙置换与高光贴图并驱动弹簧折射。", "Zero-WebGL optical lens refraction kernel solving glass profiles, baking displacement and specular maps, and driving spring-mounted draggable lenses."],
  "media-player": ["液态玻璃媒体播放器", "卡片", "完整 7 文件玻璃态媒体播放器区块：含动态封面背景、播放控制栏、曲库队列与音效均衡器，切歌时全部玻璃表面实时折射新封面。", "Full 7-file liquid-glass media player block with dynamic cover backdrop, transport bar, library queue, and EQ popover where every glass surface refracts the active track artwork."],
};

function buildLiquiDesign() {
  const lDir = join(fetchDir, "liqui-design");
  const wwwDir = join(lDir, "apps/www");
  const reg = JSON.parse(readFileSync(join(wwwDir, "registry.json"), "utf8"));
  const exampleByName = new Map(
    reg.items.filter((i) => i.type === "registry:example").map((i) => [i.name, i]),
  );

  // Ordered: 40 registry:ui + lens + media-player = 42 items
  const targets = [
    ...reg.items.filter((i) => i.type === "registry:ui"),
    reg.items.find((i) => i.name === "lens"),
    reg.items.find((i) => i.name === "media-player"),
  ].filter(Boolean);

  if (targets.length !== 42) {
    throw new Error(`Expected 42 Liqui Design targets, found ${targets.length}`);
  }

  // Shared @liqui-design/glass MIT refraction core + utils.ts
  const glassSrcDir = join(lDir, "packages/glass/src");
  const sharedCoreFiles = [
    ...readdirSync(glassSrcDir)
      .filter((f) => !f.endsWith(".test.ts") && !f.endsWith(".test.tsx"))
      .sort()
      .map((f) => makeFile(`packages/glass/src/${f}`, readFileSync(join(glassSrcDir, f), "utf8"))),
    makeFile("registry/liqui/lib/utils.ts", readFileSync(join(wwwDir, "registry/liqui/lib/utils.ts"), "utf8")),
  ];

  const out = [];
  for (let idx = 0; idx < targets.length; idx++) {
    const it = targets[idx];
    const slug = it.name;
    const meta = LIQUI_META[slug];
    if (!meta) throw new Error(`Missing LIQUI_META for ${slug}`);
    const [nameZh, category, descZh, descEn] = meta;

    const files = [];
    for (const f of it.files || []) {
      files.push(makeFile(f.path, readFileSync(join(wwwDir, f.path), "utf8")));
    }
    const demoItem = exampleByName.get(`${slug}-demo`);
    if (demoItem) {
      for (const f of demoItem.files || []) {
        files.push(makeFile(f.path, readFileSync(join(wwwDir, f.path), "utf8")));
      }
    }
    if (idx === 0) {
      files.push(...sharedCoreFiles);
    }

    const pageUrl =
      slug === "media-player"
        ? "https://liqui.design/blocks/media-player"
        : slug === "lens"
          ? "https://liqui.design/docs"
          : `https://liqui.design/docs/components/${slug}`;

    out.push({
      id: `liquidesign-${slug}`,
      name: it.title || slug,
      nameZh,
      sourceId: "liquidesign",
      sourceName: "Liqui Design",
      sourceUrl: "https://liqui.design/",
      originalUrl: pageUrl,
      author: "Fan Li",
      repo: "https://github.com/leefanv/liqui-design",
      license: "MIT",
      licenseUrl: "https://github.com/leefanv/liqui-design/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 Fan Li",
      category,
      tags: [
        "Liqui Design",
        "液态玻璃",
        "Base UI",
        "折射",
        "零 WebGL",
        "MIT",
        ...(slug === "media-player" ? ["区块"] : []),
        slug,
      ].filter((v, i, a) => a.indexOf(v) === i),
      description: descZh,
      descriptionEn: descEn,
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight:
        slug === "media-player"
          ? 560
          : ["dialog", "alert-dialog", "drawer", "navigation-menu", "menubar", "form", "fieldset", "scroll-area", "combobox", "autocomplete", "context-menu", "lens"].includes(slug)
            ? 460
            : 380,
      heavy: false,
      files,
      prompt: "",
      install: `npx shadcn@latest add https://liqui.design/r/${slug}.json`,
      notice: [
        "MIT，Copyright (c) 2026 Fan Li（100% 免费开源，无 Pro 档；基于 Base UI 与零 WebGL 光学折射核心 @liqui-design/glass，使用 Canvas 离线烘焙置换贴图与 SVG feDisplacementMap 滤镜）。",
        `原页 ${pageUrl}。`,
        "仓库 https://github.com/leefanv/liqui-design。",
      ].join(""),
    });
  }
  return out;
}

/* =========================== 3. WOBNIMO (20) =========================== */
const WOBNIMO_META = {
  "bao": ["圆滚熊猫团子 Bao", "AI 界面组件", "圆耳黑眼圈与蓬松绒毛质感的坐姿熊猫幼崽 3D 活体吉祥物，支持 10 种 AI Agent 状态。", "Chubby 3D panda cub mascot with soft fur shading, round ears, and all 10 interactive AI Agent states."],
  "berry": ["金籽草莓精 Berry", "游戏 UI", "满身金色籽粒与翠绿叶帽的饱满草莓 3D 活体角色，弹性十足且支持 10 种情绪状态。", "Plump 3D strawberry mascot with golden seeds, a leafy cap, and 10 expressive AI Agent states."],
  "boo": ["发光小幽灵 Boo", "AI 界面组件", "周身由内泛起柔光、拖曳微粒并自带波浪裙摆的悬浮小幽灵 3D 吉祥物。", "Floating 3D ghost mascot that glows from within, trails luminous motes, and ripples its hem."],
  "bumble": ["绒球小蜜蜂 Bumble", "游戏 UI", "靠一对袖珍翅膀欢快悬停的圆滚毛绒蜜蜂 3D 活体吉祥物，支持指针追随与戳击互动。", "Fuzzy round 3D bumblebee hovering on tiny flapping wings with pointer tracking and poke physics."],
  "cacti": ["开花仙人掌 Cacti", "游戏 UI", "头顶粉嫩花朵随动作弹跳的迷你盆栽仙人掌 3D 活体角色。", "Tiny potted 3D cactus mascot topped with a bouncy pink blossom and 10 expressive states."],
  "cap": ["红伞小蘑菇 Cap", "游戏 UI", "顶着亮泽红伞盖、步伐摇晃可爱的森林小蘑菇 3D 活体吉祥物。", "Little 3D toadstool mascot with a glossy red cap that wobbles playfully across every state."],
  "drift": ["耳机小蓝云 Drift", "AI 界面组件", "戴着头戴式耳机随旋律惬意漂浮的慵懒蓝云 3D 活体吉祥物。", "Sleepy 3D blue cloud mascot floating to the rhythm in its headphones with 10 AI Agent states."],
  "ember": ["摇尾小狐狸 Ember", "游戏 UI", "尖耳大蓬尾时刻轻摆的灵动小火狐 3D 活体角色，带实时 WebGL2 绒毛光泽。", "3D fox cub mascot with pointed ears and a fluffy constantly swishing tail rendered via SDF raymarching."],
  "hop": ["垂耳小白兔 Hop", "游戏 UI", "每次跳跃都伴随长垂耳自然摆动的柔软白兔 3D 活体吉祥物。", "Soft white 3D bunny mascot whose long floppy ears swing with every hop and emotion."],
  "inky": ["六足小章鱼 Inky", "游戏 UI", "六条触手挂接物理弹簧链条、轻盈漂浮的粉红小章鱼 3D 活体角色。", "Floating 3D octopus mascot trailing six spring-chained tentacles across all 10 interactive states."],
  "latte": ["拉花咖啡杯 Latte", "AI 界面组件", "顶着拉花奶泡与卷曲热气刘海的元气咖啡杯 3D 活体吉祥物。", "Cheerful 3D coffee cup mascot topped with latte-art foam and a curling wisp of steam."],
  "microduck": ["机械小鸭 Microduck", "AI 界面组件", "配备伺服脖颈、镜头双目、发声开合鸭喙与小战靴的双足机械鸭 3D 吉祥物。", "Bipedal 3D robot duck with servo neck, lens eyes, clacking bill, and marching boots."],
  "miso": ["丝绒虎斑猫 Miso", "游戏 UI", "拥有丝绒毛感、灵活转动双耳与摇摆尾巴的毛绒虎斑猫 3D 活体角色。", "Plush 3D tabby cat mascot with velvet fur shading, swivelling ears, and a lively tail."],
  "mochi": ["果冻团子 Mochi", "AI 界面组件", "半透明果冻质地、会弹性压扁并顶着螺旋桨嫩芽的 3D 活体吉祥物。", "Translucent 3D jelly mascot that squashes and bounces beneath a spinning propeller sprout."],
  "pebble": ["围巾小企鹅 Pebble", "游戏 UI", "系着针织围巾、步态摇摆且开心时拍动双翅的企鹅幼崽 3D 活体角色。", "3D penguin chick in a knitted scarf with satin shading, waddling walk, and happy flapping flippers."],
  "pip": ["鸣唱小雀 Pip", "语音/光球", "配备真实开合鸟喙、利落歪头节奏与拍翅动作的歌鸣小鸟 3D 活体吉祥物。", "3D songbird mascot that opens its beak to sing, snaps its head like a bird, and flaps its wings."],
  "rex": ["小霸王龙 Rex", "游戏 UI", "带卵石鳞片质感、摇晃背棘、小短手与摇摆尾巴的幼年霸王龙 3D 角色。", "Baby 3D T. rex mascot with pebbly scales, wobbly back spikes, tiny arms, and a wagging tail."],
  "swirl": ["肉桂卷蜗牛 Swirl", "游戏 UI", "背着糖霜肉桂卷外壳慢悠悠前行的甜蜜小蜗牛 3D 活体吉祥物。", "Sweet slow 3D snail mascot carrying a glossy glazed cinnamon roll as its shell."],
  "tad": ["树蛙小绿 Tad", "游戏 UI", "体表湿润反光、双目高耸且说话时喉囊鼓动的树蛙 3D 活体角色。", "Glossy 3D tree frog with a wet sheen, top-mounted eyes, and a throat pouch that puffs while speaking."],
  "volt": ["电光机器人 Volt", "AI 界面组件", "拥有 LED 表情屏、机械爪手、齿轮双耳与弹簧天线的电光小机器人 3D 吉祥物。", "3D LED-faced robot mascot with claw hands, gear ears, and a bouncy sprung antenna for AI assistants."],
};

function buildWobnimo() {
  const wDir = join(fetchDir, "wobnimo");
  const charsDir = join(wDir, "packages/characters/src");
  const slugs = readdirSync(charsDir)
    .filter((f) => f.endsWith(".ts") && f !== "index.ts")
    .map((f) => f.replace(/\.ts$/, ""))
    .sort();

  if (slugs.length !== 20) {
    throw new Error(`Expected 20 Wobnimo characters, found ${slugs.length}`);
  }

  // Shared zero-dependency @wobnimo/engine + React & custom element wrappers
  const engineDir = join(wDir, "packages/engine/src");
  const sharedEngineFiles = [
    ...walkFiles(engineDir)
      .filter((f) => !f.endsWith(".test.ts") && !f.endsWith(".test.tsx"))
      .map((f) => makeFile(`packages/engine/src/${f}`, readFileSync(join(engineDir, f), "utf8"))),
    makeFile("packages/characters/src/index.ts", readFileSync(join(charsDir, "index.ts"), "utf8")),
    makeFile("packages/wobnimo/src/react.tsx", readFileSync(join(wDir, "packages/wobnimo/src/react.tsx"), "utf8")),
    makeFile("packages/wobnimo/src/element.ts", readFileSync(join(wDir, "packages/wobnimo/src/element.ts"), "utf8")),
    makeFile("packages/wobnimo/src/index.ts", readFileSync(join(wDir, "packages/wobnimo/src/index.ts"), "utf8")),
  ];

  const out = [];
  for (let idx = 0; idx < slugs.length; idx++) {
    const slug = slugs[idx];
    const meta = WOBNIMO_META[slug];
    if (!meta) throw new Error(`Missing WOBNIMO_META for ${slug}`);
    const [nameZh, category, descZh, descEn] = meta;

    const charContent = readFileSync(join(charsDir, `${slug}.ts`), "utf8");
    const displayName = charContent.match(/export const \w+:\s*CharacterSpec\s*=\s*\{[\s\S]*?\bname:\s*['"]([^'"]+)['"]/)?.[1] || slug;

    const files = [
      makeFile(`packages/characters/src/${slug}.ts`, charContent),
    ];
    if (idx === 0) {
      files.push(...sharedEngineFiles);
    }

    const pageUrl = `https://pouryaak.github.io/wobnimo/#${slug}`;
    out.push({
      id: `wobnimo-${slug}`,
      name: `Wobnimo ${displayName}`,
      nameZh,
      sourceId: "wobnimo",
      sourceName: "Wobnimo",
      sourceUrl: "https://pouryaak.github.io/wobnimo/",
      originalUrl: pageUrl,
      author: "Pourya Akhbari",
      repo: "https://github.com/Pouryaak/wobnimo",
      license: "MIT",
      licenseUrl: "https://github.com/Pouryaak/wobnimo/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 Pourya Akhbari",
      category,
      tags: ["Wobnimo", "3D 吉祥物", "WebGL2", "光线步进", "AI Agent", "零依赖", "MIT", slug].filter((v, i, a) => a.indexOf(v) === i),
      description: descZh,
      descriptionEn: descEn,
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight: 440,
      heavy: true,
      files,
      prompt: "",
      install: "npm install wobnimo",
      notice: [
        "MIT，Copyright (c) 2026 Pourya Akhbari（100% 免费开源，无 Pro 档；基于零依赖 ~25 KB 的 SDF→GLSL WebGL2 核心引擎 @wobnimo/engine，支持 React 与 <wobnimo-mascot> 及 10 种 AI Agent 状态）。",
        `原页 ${pageUrl}。`,
        "仓库 https://github.com/Pouryaak/wobnimo。",
      ].join(""),
    });
  }
  return out;
}

const itemsPath = join(root, "src/data/items.json");
const existing = JSON.parse(readFileSync(itemsPath, "utf8"));
const removeIds = new Set(["sakugavfx", "liquidesign", "wobnimo"]);
const base = existing.filter((x) => !removeIds.has(x.sourceId));

const sakugaItems = buildSakugaVFX();
const liquiItems = buildLiquiDesign();
const wobnimoItems = buildWobnimo();

const next = [...base, ...sakugaItems, ...liquiItems, ...wobnimoItems];
writeFileSync(itemsPath, JSON.stringify(next, null, 2) + "\n");

console.log(
  `Added Dec-30 MIT sources: sakugavfx=${sakugaItems.length}, liquidesign=${liquiItems.length}, wobnimo=${wobnimoItems.length} (+${sakugaItems.length + liquiItems.length + wobnimoItems.length}, total=${next.length})`,
);
