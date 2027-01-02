/**
 * Add 3 verified 100% free MIT UI component libraries (2027-01-02) to src/data/items.json:
 *   1. SPEC-01 Hardware (70 items: 1 core hardware runtime + 62 registry:ui controls + 7 registry:block pocket devices; 52 demos attached as preview references)
 *   2. Skins UI         (163 items: 1 registry:theme token foundation + 162 single-file .tsx material skins across 27 components)
 *   3. Tween UI         (71 items: 34 registry:ui GSAP/CSS micro-interactions + 37 registry:block interactive sections; 71 demos attached as preview references)
 *
 * Usage:
 *   FETCH_DIR=/path/to/scratch node scripts/add-jan02-sources.mjs
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const fetchDir = process.env.FETCH_DIR || "/tmp/yuanji-fetch-jan02";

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

function normalizeZhSpacing(zh) {
  return zh
    .replace(/([A-Za-z]{2,})([\p{Script=Han}])/gu, "$1 $2")
    .replace(/([\p{Script=Han}])([A-Za-z]{2,})/gu, "$1 $2")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/* =========================== 1. SPEC-01 HARDWARE (70) =========================== */
const SPEC01_META = {
  "hardware": ["SPEC-01 硬件皮肤运行时", "卡片", "核心 <Hardware> 根容器、整套硬件模压样式表与声学/触觉行为运行时（包含震动触觉、Web Audio 按键声、仅键盘焦点环与方块光标）。"],
  "accordion": ["硬件按键手风琴", "导航", "逐项展开收起的堆叠面板，每层配有独立机械按键与旋转指示箭头。"],
  "alert-dialog": ["硬件高危确认弹窗", "卡片", "面向破坏性操作设计的强制应答模态确认面板，带独立确认与取消机械键。"],
  "alert": ["状态灯提示条", "卡片", "带硬件 LED 状态灯（信息、成功、警告、危险）的丝印通知横幅。"],
  "avatar": ["点阵圆盘头像", "卡片", "在点阵圆盘表面丝印用户首字母的微型硬件风格头像组件。"],
  "badge": ["五色硬件状态徽标", "卡片", "提供五种语义色调的紧凑丝印状态标签。"],
  "bar-graph": ["多通道 LED 柱状电平表", "数据图表", "跨多通道呈现分段 LED 电平指示的经典音频与遥测柱状图控件。"],
  "breadcrumb": ["显示屏路径面包屑", "导航", "以机载屏幕菜单轨迹形式印制的层级面包屑导航。"],
  "button-group": ["连体翘板按键组", "按钮", "水平或垂直排布的连体翘板机械按键，支持长按连发触发。"],
  "button": ["凹槽机械按键", "按钮", "嵌于开孔中的主/次/圆形硬件按键，按下自带触觉反馈与合成咔哒声。"],
  "card": ["模压凸起面板卡", "卡片", "带丝印标题栏、操作槽与底栏的浅色模压分组卡片容器。"],
  "carousel": ["机载屏幕轮播器", "导航", "在硬件屏幕内通过物理翻页键与指示圆点步进切换的幻灯片组件。"],
  "checkbox": ["自锁带灯复选键", "表单", "按下即锁定下陷状态并点亮指示灯的机械自锁复选开关。"],
  "code-block": ["机载屏幕代码块", "卡片", "嵌于黑色屏幕边框内的语法高亮代码视图，附带一键复制机械键。"],
  "collapsible": ["单键折叠内容区", "导航", "由单个硬件按键控制展开与收起的精简折叠容器。"],
  "combobox": ["实时筛选组合框", "表单", "随输入即时过滤候选项列表的硬件风格组合输入框。"],
  "command-palette": ["硬件指令搜索面板", "导航", "置于模态外壳内的可检索快捷指令列表面板。"],
  "context-menu": ["右键与长按硬件菜单", "导航", "右键点击或触控长按唤出的便携仪器级上下文操作菜单。"],
  "data-table": ["硬件遥测数据表", "数据图表", "支持全选复选、状态徽标与逐行操作菜单的紧凑仪表数据表格。"],
  "date-picker": ["硬件日期选择器", "表单", "带侧边展开月历面板的紧凑日期输入与拾取控件。"],
  "date-setter": ["腕表按键月历设定器", "表单", "如电子腕表般用实体上下左右按键调节月份与日期的硬件日历。"],
  "device": ["模压口袋设备外壳", "卡片", "带铭牌与电源 LED 的浅灰模压机身容器，在窄屏下自动等比缩放保持硬件比例。"],
  "dialog": ["硬件模态对话框", "卡片", "含标题、说明以及确认/取消实体按键的居中模态硬件面板。"],
  "display": ["厚黑边框机载显示屏", "卡片", "置于厚实黑色面板开窗中的嵌入式屏幕容器，用于呈现画面或数据界面。"],
  "dpad": ["四向倾斜十字方向键", "游戏 UI", "朝按压方向真实物理倾斜的掌机级四向十字方向键（D-Pad）。"],
  "drawer": ["侧滑硬件抽屉面板", "导航", "从视口边缘顺滑滑出的抽屉式扩展操作面板。"],
  "feed": ["设备活动日志流", "卡片", "带头像圆盘与时间戳的紧凑操作动态与事件流水列表。"],
  "fieldset": ["丝印括号控件分组框", "表单", "顶部印有细线括号与图例标签的无障碍原生表单控件分组容器。"],
  "flat-knob": ["环形刻度平面旋钮", "表单", "可拖拽旋转的平面编码器旋钮，环绕点亮刻度环与数字读数。"],
  "hover-card": ["灰阶 LCD 悬停预览卡", "卡片", "悬停、聚焦或轻触时在灰阶液晶屏上浮现详情的预览卡片。"],
  "icon": ["Carbon 硬件图标集", "按钮", "基于 IBM Carbon 图标库封装并统一适配硬件皮肤尺寸与着色的图标原语。"],
  "item-list": ["屏幕多列选中列表", "导航", "在机载屏幕内按列排布并支持单行高亮选中的交互列表。"],
  "lcd": ["七段数码液晶显示屏", "数据图表", "仿真经典电子仪器七段数码管与分段字体的液晶读数屏。"],
  "menu": ["圆形按键下拉菜单", "导航", "由独立圆形硬件按键触发展开的动作命令菜单。"],
  "menubar": ["横向多菜单控制条", "导航", "支持多组下拉与可勾选开关项的顶部硬件菜单栏。"],
  "meter": ["刻度轨道仪表指示器", "数据图表", "在带标尺刻度的凹槽轨道中实时显示电平或占比的仪表条。"],
  "mode-dial": ["挡位丝印模式拨盘", "表单", "带实体档位刻度的旋转模式选择器，支持拖拽与方向键逐档切换。"],
  "navbar": ["亚克力带灯顶栏导航", "导航", "半透明亚克力材质顶部导航栏，每个页面链接旁均配独立指示灯。"],
  "otp-input": ["分段一次性验证码槽", "表单", "逐格键入单个字符的硬件凹槽式 OTP 验证码输入框。"],
  "page-wheel": ["拇指滚轮分页器", "导航", "结合居中拇指滚轮与前后连发机械键的便携硬件翻页控件。"],
  "pagination": ["机械键页码分页条", "导航", "带上一页、下一页与省略号的物理按键式分页导航。"],
  "popover": ["按键弹出气泡面板", "卡片", "点击硬件按键就近弹出的带标题与正文气泡浮层。"],
  "progress": ["带读数硬件进度条", "加载动画", "清晰标示标签与百分比数值的嵌入式线性进度条。"],
  "radio-group": ["带指示灯单选按钮组", "表单", "逐项配备状态指示灯的互斥硬件单选控件组。"],
  "resizable": ["可拖拽手柄分栏容器", "卡片", "通过机械纹理手柄拖拽或键盘步进调节双栏比例的分割容器。"],
  "scroll-area": ["硬件定制滚动视口", "滚动动效", "内置工业风滚动条滑块与平滑裁切的独立滚动区域。"],
  "segmented-control": ["滑动游标分段选择器", "导航", "支持拖拽与点击切换、带物理滑动指示块的分段选择条。"],
  "select": ["拇指滚轮下拉选择器", "表单", "模拟硬件拇指滚轮手感、可滚动或拖拽选值的下拉选择控件。"],
  "separator": ["丝印细线分隔符", "卡片", "在面板各功能区块之间划定边界的丝印标尺分隔线。"],
  "side-tabs": ["侧边档位拨杆标签页", "导航", "如便携收音机波段开关般沿机身侧边排布的多档位切换标签。"],
  "skeleton": ["硬件加载占位骨架屏", "加载动画", "内容载入期间模拟屏幕文本与头像占位脉冲的轻量骨架组件。"],
  "slide-switch": ["丝印刻度滑动拨动开关", "表单", "沿水平或垂直刻度槽在多个实体档位间切换的机械滑动开关。"],
  "slider": ["背光轨道推子滑块", "表单", "模拟调音台推子的带背光轨道与实时数值读数范围滑块。"],
  "stepper": ["屏幕加减数值步进器", "表单", "将数值置于微型屏幕中并配独立加减实体按键的步进调节器。"],
  "switch": ["机械滑块拨动开关", "表单", "支持点击或滑动拨动、带清晰阻尼手感的硬件开关控件。"],
  "tabs": ["滑块指示硬件标签页", "导航", "底部带丝滑游标指示条的多面板标签切换组件。"],
  "text-field": ["方块光标单行输入框", "表单", "带丝印标签与经典终端方块光标的单行硬件文本输入控件。"],
  "textarea": ["硬件多行文本输入框", "表单", "带标签与嵌入式屏幕边界的多行文本编辑框。"],
  "toast": ["带通知区轻提示按键", "卡片", "一键弹出硬件风格状态提示条并自带 Toast 队列区域的演示控件。"],
  "toaster": ["全局硬件通知调度器", "卡片", "提供全局 Toast 队列区域与 notify() 命令式调用接口的通知基座。"],
  "toggle-group": ["自锁联排切换键组", "按钮", "支持单选或多选联锁下陷状态的一组机械切换按键。"],
  "toolbar": ["方向键漫游硬件工具栏", "导航", "集成实体按钮与切换键并支持键盘方向键漫游的工具条。"],
  "tooltip": ["悬停与轻触提示标签", "卡片", "悬停、聚焦或触屏轻触时浮现的紧凑丝印工具提示。"],
  "color": ["CX-1 口袋调色仪器", "数据图表", "完整口袋硬件调色设备区块：集成色相/亮度双旋钮、和谐色板、一键复制与随机取色键。"],
  "dashboard": ["DX-1 掌机部署控制台", "游戏 UI", "掌机形态服务运维控制台：集成机载列表屏、多通道 LED 柱状图、D-Pad 与部署按键。"],
  "image-editor": ["IX-1 口袋影像编辑器", "卡片", "完整便携修图硬件设备：集成画幅与滤镜拨动开关、裁切旋转键与高反差机载取景屏。"],
  "midi-editor": ["MX-1 口袋 MIDI 音序器", "语音/光球", "可交互步进音序器设备：内置空间方向键钢琴卷帘、节拍合成器、节奏旋钮与多轨样式切换。"],
  "music-player": ["MP-1 口袋音乐播放器", "语音/光球", "便携硬件播放器设备：配备传输机械键、七段 LCD 屏、进度推子滑块与播放列表。"],
  "paint": ["PX-1 口袋像素画板", "游戏 UI", "玻璃屏幕下的口袋绘图硬件：含画笔/橡皮/墨色机械键、笔刷旋钮与撤销清空保存功能。"],
  "timer": ["TM-1 口袋倒计时器", "数据图表", "极简液晶倒计时硬件设备：配备七段 LCD 读数、模式拨杆与启动/重置实体键。"],
};

const SPEC01_DEMO_ALIAS = {
  "date-setter": "calendar-demo.tsx",
  "command-palette": "command-demo.tsx",
  "dpad": "d-pad-demo.tsx",
  "stepper": "number-stepper-demo.tsx",
};

function buildSpec01() {
  const sDir = join(fetchDir, "spec-01");
  const reg = JSON.parse(readFileSync(join(fetchDir, "spec01-registry.json"), "utf8"));
  const out = [];

  for (const it of reg.items) {
    if (it.type === "registry:component") continue;
    const slug = it.name;
    const meta = SPEC01_META[slug];
    if (!meta) throw new Error(`Missing SPEC01_META for ${slug}`);
    const [nameZh, category, descZh] = meta;

    const files = [];
    const seenPaths = new Set();
    for (const f of it.files || []) {
      const full = join(sDir, f.path);
      if (!existsSync(full)) throw new Error(`Missing SPEC-01 file ${f.path}`);
      if (seenPaths.has(f.path)) continue;
      seenPaths.add(f.path);
      files.push(makeFile(f.path, readFileSync(full, "utf8")));
    }

    // Ensure devices.css is shipped with hardware runtime so Device & all 7 blocks build offline
    if (slug === "hardware") {
      const devCss = "registry/hardware/ui/hardware/devices.css";
      if (!seenPaths.has(devCss) && existsSync(join(sDir, devCss))) {
        files.push(makeFile(devCss, readFileSync(join(sDir, devCss), "utf8")));
      }
    }

    // Attach official demo file as preview reference (not a duplicate card)
    if (it.type === "registry:ui") {
      const demoFile = SPEC01_DEMO_ALIAS[slug] || `${slug}-demo.tsx`;
      const demoRel = `registry/hardware/examples/${demoFile}`;
      if (existsSync(join(sDir, demoRel))) {
        files.push(makeFile(demoRel, readFileSync(join(sDir, demoRel), "utf8")));
      }
    }

    const isBlock = it.type === "registry:block";
    const isCore = it.type === "registry:item";
    const blockRouteMap = {
      "color": "/color",
      "dashboard": "/dashboard",
      "image-editor": "/image",
      "midi-editor": "/midi",
      "music-player": "/music",
      "paint": "/paint",
      "timer": "/timer",
    };
    const pageUrl = isBlock
      ? `https://spec-01.vercel.app${blockRouteMap[slug] || "/"}`
      : `https://spec-01.vercel.app/#${slug}`;

    out.push({
      id: `spec01-${slug}`,
      name: it.title || slug,
      nameZh: normalizeZhSpacing(nameZh),
      sourceId: "spec01",
      sourceName: "SPEC-01 Hardware",
      sourceUrl: "https://spec-01.vercel.app/",
      originalUrl: pageUrl,
      author: "Shu Ding",
      repo: "https://github.com/shuding/spec-01",
      license: "MIT",
      licenseUrl: "https://github.com/shuding/spec-01/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 Shu Ding",
      category,
      tags: [
        "SPEC-01",
        "硬件",
        "口袋硬件",
        "声学反馈",
        "MIT",
        ...(isBlock ? ["区块"] : []),
        ...(isCore ? ["设计令牌"] : []),
        slug,
      ].filter((v, i, a) => a.indexOf(v) === i),
      description: descZh,
      descriptionEn: it.description,
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight: isBlock ? 540 : ["data-table", "carousel", "display", "date-picker", "date-setter", "resizable", "side-tabs", "tabs", "hardware"].includes(slug) ? 440 : 380,
      heavy: false,
      files,
      prompt: "",
      install: `npx shadcn@latest add https://spec-01.vercel.app/r/${slug}.json`,
      notice: [
        `MIT，Copyright (c) 2026 Shu Ding（100% 免费开源，无 Pro 档；基于 @ui-sdk/react、@ui-sdk/core 与 @carbon/icons-react 构建；严禁且未复制上游 public/photos/ Unsplash 照片与 SIL OFL 1.1 Spec Mono 字体二进制）。`,
        `原页 ${pageUrl}。`,
        "仓库 https://github.com/shuding/spec-01。",
      ].join(""),
    });
  }
  return out;
}

/* =========================== 2. SKINS UI (163) =========================== */
const SKINS_COMP_ZH = {
  "accordion": ["手风琴", "导航"],
  "avatar": ["头像", "卡片"],
  "background": ["背景着色器", "背景/Shader"],
  "badge": ["状态徽标", "卡片"],
  "button": ["按钮", "按钮"],
  "card": ["卡片", "卡片"],
  "checkbox": ["复选框", "表单"],
  "counter": ["数字计数器", "数据图表"],
  "dropdown-menu": ["下拉菜单", "导航"],
  "frame": ["画框相片架", "卡片"],
  "input": ["单行输入框", "表单"],
  "loader": ["加载指示器", "加载动画"],
  "modal": ["模态对话框", "卡片"],
  "navbar": ["顶部导航栏", "导航"],
  "popover": ["弹出气泡框", "卡片"],
  "progress": ["进度条", "加载动画"],
  "radio": ["单选按钮组", "表单"],
  "segmented": ["分段选择器", "导航"],
  "select": ["下拉选择器", "表单"],
  "skeleton": ["骨架屏", "加载动画"],
  "slider": ["范围滑块", "表单"],
  "switch": ["拨动开关", "表单"],
  "tabs": ["标签页", "导航"],
  "text": ["排版特效文字", "文字动效"],
  "textarea": ["多行文本框", "表单"],
  "toast": ["轻提示通知", "卡片"],
  "tooltip": ["工具提示气泡", "卡片"],
};

const SKINS_STYLE_ZH = {
  "brutal": ["粗野墨框", "新粗野主义", "粗黑墨线描边与硬朗实心投影，按压贴平。"],
  "chrome": ["镀铬液态金属", "镀铬金属", "阳极氧化与抛光液态金属质感，随交互掠过金属光泽。"],
  "clay": ["膨软黏土", "黏土拟态", "饱满膨软圆角与柔和顶部高光，按压微陷回弹。"],
  "depth": ["深邃纵深", "材质皮肤", "由主题感知色向近黑深色调过渡的立体纵深渐变。"],
  "dither": ["有序抖动", "抖动", "通过精细有序抖动矩阵将主题色逐级过渡至深暗阴影。"],
  "double": ["双细线画框", "材质皮肤", "双层精致细线夹出窄缝，宛如装裱版画边框。"],
  "dusk": ["暮色天际", "着色器", "日落后单一色相的天际微光与地平线缓动光带。"],
  "edge": ["微距镶边", "材质皮肤", "主体嵌于纤薄底板内，内外圆角同心呼应。"],
  "flat": ["极简扁平", "材质皮肤", "克制纯粹的现代扁平表面与纤细描边，适配任意产品。"],
  "flip": ["机械翻页牌", "材质皮肤", "每位数字置于上下剖分的暗色翻页卡片上立体翻动。"],
  "glass": ["磨砂毛玻璃", "玻璃", "通透毛玻璃背景模糊叠加顶部亮边高光与通透折射。"],
  "letterpress": ["凸版压印", "材质皮肤", "仿佛压入纸面般的微凹字迹，下边缘捕捉柔和反光。"],
  "liquid": ["流动液态", "材质皮肤", "液滴拉丝融合或光流缓动穿过透明管壁的液态质感。"],
  "mat": ["画廊卡纸装裱", "材质皮肤", "细黑外框包裹宽阔浅色卡纸与斜切内窗的展览装裱。"],
  "neumorph": ["柔影新拟态", "新拟态", "自页面柔和凸起或凹陷的双向光影新拟态触感。"],
  "odometer": ["机械里程滚轮", "材质皮肤", "数字印于圆柱滚筒并在暗色窗口后顺滑滚动。"],
  "orbit": ["星轨环绕", "材质皮肤", "主题色光珠沿淡色圆环公转并拖曳渐隐尾迹。"],
  "outline": ["线框轮廓", "材质皮肤", "利落细线胶囊描边，悬停即刻转为实色填充。"],
  "pixel": ["像素阶梯", "像素", "缺角阶梯倒角搭配像素字体，呈现复古街机按压质感。"],
  "plasma": ["等离子星云", "着色器", "缓慢扭曲流动的主题色等离子云雾实时着色器场。"],
  "polaroid": ["宝丽来相纸", "材质皮肤", "底部留白宽边配微倾角度的即时成像相纸风格。"],
  "ring": ["极简圆环", "材质皮肤", "纤细主题色弧段沿柔和轨道匀速旋转。"],
  "roll": ["竖向滚轴", "材质皮肤", "数字在上下边缘柔化淡入淡出的纵向平滑滚动。"],
  "sheen": ["柔光扫掠", "材质皮肤", "净朗墨字间不时掠过一道主题色柔光的动态排版。"],
  "silk": ["熔丝绸缎", "着色器", "如熔融绸缎般缓缓垂落并泛起光泽的着色器褶皱。"],
  "soft": ["柔润 3D 键帽", "材质皮肤", "立于同色底座之上的立体柔润按键，按下顺滑沉入。"],
  "sticker": ["模切贴纸", "贴纸", "厚实纯白模切白边与轻盈浮起投影的创意贴纸质感。"],
};

function buildSkinsUi() {
  const skDir = join(fetchDir, "skins-ui");
  const reg = JSON.parse(readFileSync(join(fetchDir, "skinsui-registry.json"), "utf8"));
  const themeJsonText = readFileSync(join(fetchDir, "skinsui-theme.json"), "utf8");
  const skinsCss = readFileSync(join(skDir, "packages/tokens/skins.css"), "utf8");

  // Collect component.json & meta.json so stage generator works 100% offline from items.json
  const specsBundle = { components: {}, skins: {} };
  const regRoot = join(skDir, "registry");
  for (const compEntry of readdirSync(regRoot, { withFileTypes: true })) {
    if (!compEntry.isDirectory()) continue;
    const compJsonPath = join(regRoot, compEntry.name, "component.json");
    if (!existsSync(compJsonPath)) continue;
    specsBundle.components[compEntry.name] = JSON.parse(readFileSync(compJsonPath, "utf8"));
    for (const skinEntry of readdirSync(join(regRoot, compEntry.name), { withFileTypes: true })) {
      if (!skinEntry.isDirectory()) continue;
      const metaPath = join(regRoot, compEntry.name, skinEntry.name, "meta.json");
      if (existsSync(metaPath)) {
        const meta = JSON.parse(readFileSync(metaPath, "utf8"));
        specsBundle.skins[meta.name] = { ...meta, slug: skinEntry.name };
      }
    }
  }

  const out = [];
  for (const it of reg.items) {
    const slug = it.name;
    if (it.type === "registry:theme") {
      out.push({
        id: "skinsui-theme",
        name: it.title || "Skins UI tokens",
        nameZh: "Skins UI 感知色系令牌基座",
        sourceId: "skinsui",
        sourceName: "Skins UI",
        sourceUrl: "https://skinsui.dev/",
        originalUrl: "https://skinsui.dev/docs/theming",
        author: "Skins UI",
        repo: "https://github.com/ksparth12/skins-ui",
        license: "MIT",
        licenseUrl: "https://github.com/ksparth12/skins-ui/blob/main/LICENSE",
        copyright: "Copyright (c) 2026 Skins UI",
        category: "卡片",
        tags: ["Skins UI", "设计令牌", "材质皮肤", "MIT", "theme"],
        description: "Skins UI 全部 162 套材质皮肤共享的 OKLCH 感知色阶、深浅主题表面、层级投影、字体与动效曲线令牌基座（skins.css）。",
        descriptionEn: it.description,
        kind: "code",
        preview: "code",
        iframeSrc: "",
        reactPreview: "",
        iframeHeight: 440,
        heavy: false,
        files: [
          makeFile("packages/tokens/skins.css", skinsCss),
          makeFile("registry/theme.json", themeJsonText),
          makeFile("registry/specs.json", JSON.stringify(specsBundle)),
        ],
        prompt: "",
        install: "npx shadcn@latest add https://skinsui.dev/r/theme.json",
        notice: [
          "MIT，Copyright (c) 2026 Skins UI（100% 免费开源，无 Pro 档；覆盖 27 类组件 × 27 种材质皮肤的 OKLCH 感知色阶令牌基座；支持 llms.txt 与免认证 HTTP MCP https://skinsui.dev/mcp）。",
          "原页 https://skinsui.dev/docs/theming。",
          "仓库 https://github.com/ksparth12/skins-ui。",
        ].join(""),
      });
      continue;
    }

    const filePath = it.files[0].path; // registry/<comp>/<skin>/<name>.tsx
    const parts = filePath.split("/");
    const compKey = parts[1];
    const skinKey = parts[2];
    const compInfo = SKINS_COMP_ZH[compKey];
    const styleInfo = SKINS_STYLE_ZH[skinKey];
    if (!compInfo || !styleInfo) {
      throw new Error(`Missing Skins UI zh mapping for ${slug} (${compKey}/${skinKey})`);
    }
    const [compZh, category] = compInfo;
    const [styleZh, styleTag, styleDesc] = styleInfo;
    const nameZh = `${styleZh}${compZh}`;
    const descZh = `Skins UI 单文件 ${compZh}皮肤（${styleZh}风）：${styleDesc}`;
    const pageUrl = `https://skinsui.dev/components/${compKey}/${skinKey}`;
    const code = readFileSync(join(skDir, filePath), "utf8");

    out.push({
      id: `skinsui-${slug}`,
      name: it.title || slug,
      nameZh: normalizeZhSpacing(nameZh),
      sourceId: "skinsui",
      sourceName: "Skins UI",
      sourceUrl: "https://skinsui.dev/",
      originalUrl: pageUrl,
      author: "Skins UI",
      repo: "https://github.com/ksparth12/skins-ui",
      license: "MIT",
      licenseUrl: "https://github.com/ksparth12/skins-ui/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 Skins UI",
      category,
      tags: ["Skins UI", "材质皮肤", styleTag, "MIT", compKey, skinKey].filter((v, i, a) => a.indexOf(v) === i),
      description: descZh,
      descriptionEn: it.description,
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight: ["card", "frame", "background", "modal", "tabs", "accordion"].includes(compKey) ? 440 : 380,
      heavy: compKey === "background",
      files: [makeFile(filePath, code)],
      prompt: "",
      install: `npx shadcn@latest add https://skinsui.dev/r/${slug}.json`,
      notice: [
        `MIT，Copyright (c) 2026 Skins UI（100% 免费开源，无 Pro 档；单文件 .tsx 材质皮肤实现，依赖 skins.css 感知色令牌；另提供 llms.txt 与免认证 HTTP MCP https://skinsui.dev/mcp）。`,
        `原页 ${pageUrl}。`,
        "仓库 https://github.com/ksparth12/skins-ui。",
      ].join(""),
    });
  }
  return out;
}

/* =========================== 3. TWEEN UI (71) =========================== */
const TWEEN_META = {
  // 34 registry:ui
  "icon-trail-button": ["图标轨迹展开按钮", "按钮", "悬停或聚焦时图标胶囊延展并播出一串交错箭头轨迹再停驻的零动效库纯 CSS 按钮。"],
  "sliding-tabs": ["磁吸滑动标签页", "导航", "亮青绿游标随指针与键盘焦点丝滑滑移、离开后自动回位至激活标签的胶囊导航条。"],
  "avatar-reveal": ["弹性模糊头像显现", "卡片", "三枚叠放头像沿弹性缓动从左侧缩放解糊弹出、右侧紧随滑入说明文案的组合动效。"],
  "auth-modal": ["交错进场认证弹窗", "表单", "遮罩淡入、主卡片放大、随后关闭键/标题/登录入口与表单项依次交错进退场的登录模态框。"],
  "number-counter": ["滚动触发数字计数", "数据图表", "结合 GSAP ScrollTrigger 与 Number Flow，在进入视口时顺滑滚转数字的统计计数器。"],
  "voice-sample-player": ["声波均衡试听胶囊", "语音/光球", "点击播放后标题滑出、实时跳动的青绿波形均衡器滑入并切换暂停图标的音频试听条。"],
  "flip-card": ["3D 翻转详情卡片", "卡片", "悬停或轻触执行 3D 翻面，背面描述、特性清单与行动按钮依次交错落位的交互卡片。"],
  "faq-accordion": ["拆行显现问答手风琴", "导航", "单选展开高度动画搭配 GSAP SplitText 逐行遮罩显现与加减号形变的 FAQ 手风琴。"],
  "shiny-button": ["斜光扫掠星芒按钮", "按钮", "悬停时斜向高光掠过表面并伴随前端星芒闪烁的纯 CSS 无依赖质感按钮。"],
  "text-roll-button": ["逐字翻转滚轴按钮", "按钮", "悬停瞬间按钮文字按精细字符交错从顶部翻出、下方同步滚入新字符副本的微交互按钮。"],
  "slide-arrow-button": ["箭标滑轨接力按钮", "按钮", "纯 CSS 实现：标签文字向上滚转的同时，徽章内箭头滑出并由左侧滑入新箭头。"],
  "glow-button": ["四色柔晕悬浮按钮", "按钮", "悬停上浮时下方红/琥珀/紫/青四色光晕锐化点亮并伴随箭头滑过的纯 CSS 发光按钮。"],
  "magnetic-button": ["磁吸视差引力按钮", "按钮", "光标靠近即被磁性吸附牵引、文字产生更强视差位移并在移出后柔顺回弹的磁力按钮。"],
  "dot-bloom-button": ["圆点绽放漫灌按钮", "按钮", "悬停时前端圆点极速绽放漫灌整枚按钮表面，文字同步翻滚并反转为高对比色。"],
  "arrow-tile-button": ["箭块撞击波浪按钮", "按钮", "标签块与独立箭头块成对联动：倾斜模式撞击字母如波浪倾倒回正，互换模式滚转换位。"],
  "focus-frame-button": ["取景框锁定对焦按钮", "按钮", "悬停宛如相机取景器般将细框折入四角并收紧对焦括号，同时文字滚转与箭头滑入。"],
  "slant-morph-button": ["斜缝铰链形变按钮", "按钮", "借助 GSAP MorphSVG 在悬停时如铰链般翻转斜切接缝角度并互换双色块的斜角按钮。"],
  "logo-orbit": ["公转保持正立徽标环", "卡片", "沿圆环匀速公转且每枚徽标反向自转以始终保持正立的品牌轨道，悬停即时暂停。"],
  "logo-cycle": ["交错模糊轮换徽标排", "卡片", "固定槽位内当前徽标交错上浮模糊淡出、下一组从下方滑入替补的循环品牌栏。"],
  "logo-wave": ["波峰涌动无限徽标带", "卡片", "无缝滚动中越靠近中心点的徽标自动抬升放大、两侧依次落成波浪的品牌跑马灯。"],
  "image-fan-slider": ["扇形景深照片轮播", "卡片", "纯 CSS 实现的自动轮播扇形画廊：居中主图清晰放大，左右邻图偏转虚化。"],
  "morphing-text": ["液态融合变词标题", "文字动效", "通过 SVG Alpha 阈值滤镜将交替词句融为液态形变、同时丝滑伸缩槽宽的标题动效。"],
  "wordmark-reveal": ["轴转装配字标显现", "文字动效", "结合 ScrollTrigger 与 SplitText，每个字母绕纵轴转入装配后斜体副标沿基线倾斜浮现。"],
  "svg-draw": ["矢量描边自动绘制", "文字动效", "基于 GSAP DrawSVG 逐笔勾勒任意内联 SVG 路径、圆环与图形轮廓并平滑淡入填充。"],
  "spring-tooltip": ["临界阻尼弹簧提示条", "卡片", "工具栏共用一枚由 GSAP Ticker 驱动的弹簧气泡，随鼠标高速掠过保留惯性速度并柔滑变形。"],
  "pixel-fill-button": ["入点像素波漫灌按钮", "按钮", "光标触碰刹那从准确入点向外绽放青绿闪光像素波填满按钮，移出时沿离点退潮排空。"],
  "morphing-search": ["液滴膨胀标签搜索框", "表单", "聚焦时下拉面板如液滴膨出，回车后关键词飞出化作筛选标签、删除时飞回历史记录。"],
  "theme-toggle-reveal": ["八种像素视口切题开关", "表单", "基于 View Transitions API，点击以圆形/菱形/均衡条/拉链/螺旋等八种像素遮罩重绘明暗主题。"],
  "elastic-slider": ["弹性刻度尺预算滑块", "表单", "刻度线随光标呈波浪隆起、拉过两端如手风琴弹性拉伸回弹并联动 Number Flow 滚转数字。"],
  "package-command": ["翻牌差量包管理命令条", "卡片", "在 npm/pnpm/yarn/bun 间切换时仅差异字符如机场翻牌般翻转，并全局记住偏好。"],
  "ink-stroke-button": ["WebGL 流体墨迹按钮", "按钮", "内嵌微型 WebGL 流体模拟，光标划过处涌入青绿流体墨迹随轨迹推卷并在一秒内消融。"],
  "password-strength": ["四格动态密码强度框", "表单", "随输入强度逐格变色、状态词滚转、每条校验规则自绘对勾并配眨眼显隐图标的密码框。"],
  "morph-dropzone": ["形变交互文件上传区", "表单", "悬停时上传图标形变且虚线边框行进，文件队列逐行展开、进度缓动、失败抖动重试。"],
  "relay-arrow-button": ["胶囊包裹接力箭头钮", "按钮", "纯 CSS 两段式按钮：悬停时青绿胶囊延展包住箭头块并微幅回弹，箭标顺滑接力滑过。"],
  // 37 registry:block
  "pricing-plan-switch": ["方案形变切换定价区", "卡片", "切换方案时徽章形变、说明交叉淡化、价格由 Number Flow 旋转换数并逐行点亮权益清单。"],
  "process-card-reveal": ["连接线蓄力步骤卡片", "卡片", "时间轴连接线蓄满后卡片双向滑入解糊的自动流程区块，悬停暂停、点击直达指定步骤。"],
  "process-sticky-steps": ["粘性标号流程滚动区", "滚动动效", "纯 Intersection Observer 驱动，标题、分割线与步骤编号固定吸附而右侧步骤卡流过。"],
  "strip-wipe": ["百叶条纹擦除证言轮播", "卡片", "左右分栏客户证言区块：肖像以分块竖条纹擦除切换、序号由 Number Flow 同步跳动。"],
  "rating-carousel": ["景深模糊评分轮播区块", "卡片", "基于 Swiper 的评分卡片流，滑出窗口的卡片自动渐隐虚化，悬停暂停自动轮播。"],
  "cta-image-fan": ["扇形画册行动召唤区块", "卡片", "将自动扇形照片堆栈置于醒目标题上方、底部衔接斜光星芒按钮的转化引导区块。"],
  "cta-photo-headline": ["图文嵌入式标题 CTA", "卡片", "头像弹出后标题内嵌两幅灵动照片——横胶囊左展与微倾方卡落位——的创意行动区块。"],
  "blog-hover-expand": ["悬停延展三栏博客区", "卡片", "纯 CSS 三篇精选博客横排：悬停卡片平滑展宽、封面缩放微倾且标题自绘下划线。"],
  "integration-hub": ["星形光点脉冲集成中枢", "数据图表", "核心图标弹出后向六大集成徽标绘出连线并由 MotionPathPlugin 驱动光点沿轨迹穿梭。"],
  "infinite-rotating-cards": ["穹顶圆弧旋转卡片轮", "卡片", "将图文卡片排布于巨型圆环顶部弧段并缓慢旋转，令最新灵感想法源源滑入视口。"],
  "card-hover-expand": ["悬停展开渐变卡片排", "卡片", "纯 CSS 卡片组：悬停展宽、封面图淡入、标题落至底部暗幕渐变，小屏自动全展开。"],
  "card-spotlight-grid": ["3D 聚光倾斜错落网格", "卡片", "高低错落的六周期项目网格，悬停卡片朝光标 3D 倾斜而其余卡片同步缩小变暗。"],
  "column-drift": ["三列视差漂移评价墙", "滚动动效", "GSAP ScrollTrigger 驱动三列评价卡从两侧摆入并以不同视差速率交错漂移。"],
  "team-scatter-focus": ["散落聚焦团队拼贴墙", "卡片", "成员卡片从各向飞入组成散落拼贴，悬停某人时其余成员卡片自然虚化后退突出焦点。"],
  "tab-wipe": ["裁剪边线擦除画幕区块", "卡片", "居中演示视口沿 clip-path 利落擦除换帧，底部真实无障碍缩略图标签栏支持自动播放。"],
  "logo-wall-shuffle": ["遍历轮替错位品牌墙", "卡片", "每次仅一枚品牌格轻盈抬走并由新徽标自下而上升起，遍历全部格子后才重复且离屏暂停。"],
  "testimonial-line-sweep": ["遮罩扫行与光圈证言区", "卡片", "借助 SplitText 将证言文本逐行扫入遮罩，同时人像光圈闭合再以同样节奏切出下一条。"],
  "cta-starfall": ["紫晕星落暗幕 CTA 区块", "背景/Shader", "首帧即满天星辰缓降并沐浴紫罗兰微光的深色行动召唤区块，离屏与后台标签自动暂停。"],
  "pricing-usage-slider": ["用量滑块实时计费定价区", "卡片", "双方案定价卡支持拖动用量滑块实时计算价格并由 Number Flow 顺滑翻滚数字。"],
  "grid-cascade": ["三列级联退进证言网格", "卡片", "整页三张证言卡先交错下坠清场、随后新一组自上方瀑布级联落位，全程零重叠穿插。"],
  "cube-roll-item": ["3D 滚筒方向感知索引", "导航", "编号目录每行都是 3D 四面滚筒，悬停按指针进入方向顺势翻转四分之一圈展现填充面。"],
  "shutter-slider": ["交替百叶窗特性滑块", "卡片", "垂直百叶条上下交替揭幕画面、标题逐字滚筒转入、正文遮罩抬升，倒切全程镜像回放。"],
  "testimonial-reel-focus": ["粘性横向滚轴证言胶片", "滚动动效", "纵滚驱动粘性舞台内的宽幅证言胶片横移并如浪涌起，底部标尺实时回读、悬停聚焦虚化背景。"],
  "kinetic-type-ring": ["真 3D 环绕动态字环", "文字动效", "短语完整缠绕在真实 3D 圆环上，落点将字母拉出模糊态后支持拖拽与滚动自由旋拧。"],
  "footer-wordmark-rise": ["底部辉光巨型字标页脚", "导航", "深色页脚随底部渐亮微光升起，底部通栏巨型字标逐字跃出遮罩完成落幕。"],
  "loader-line-fold": ["细线折叠中心揭幕预载", "加载动画", "字标逐字升起同时细线携数字推进，就绪后汇聚中点折叠再由中心向四边豁然揭幕页面。"],
  "loader-iris-ring": ["光圈环表预载飞入顶栏", "加载动画", "环形进度表分段蓄能并在镜片内闪播图帧与四角同步计数，随后光圈展开环体飞入导航徽标。"],
  "testimonial-ring": ["镜面网格 3D 证言旋转环", "卡片", "证言卡立于反光网格地板的 3D 圆环上，拖拽带惯性吸附居中并解糊文字、滚转核心指标。"],
  "gyro-gallery": ["三环陀螺仪轨道画廊", "卡片", "三道同心反向旋转的倾斜轨道托起画作，随指针转向并在指向作品时由中心伸出青绿辐条高亮。"],
  "navbar-push-menu": ["下压页面背景菜单顶栏", "导航", "展开菜单将整页下压为圆角内嵌卡片并逐张擦升链接海报卡，滚动自动隐现并模糊底层。"],
  "navbar-pill-glide": ["磨砂胶囊滑光进度顶栏", "导航", "悬停柔光在胶囊链接间滑行、青绿进度线追踪阅读深度，窄屏化作圆形全屏海报菜单。"],
  "navbar-corner-panel": ["角落方块展开面板顶栏", "导航", "整套菜单收纳于角落磨砂小方块中，点击延展为高面板并伴随指针跟随的青绿关闭气泡。"],
  "footer-pulse-links": ["心电下划线动效深色页脚", "导航", "每条链接悬停逐字翻滚变青绿并自绘心跳波纹线，底部通栏巨型字标随指针抬升倾斜。"],
  "arc-carousel": ["拱形弧线轮播展示区", "卡片", "卡片垂挂于下弯弧线且外侧逐级偏转，切换时整道弧线摆动并由青绿轮廓高亮居中主卡。"],
  "navbar-gooey-bloom": ["液态粘连绽放导航栏", "导航", "青绿液态高光在链接间拉丝滴落，菜单自液滴膨成粘连面板并在图标间流淌变形色块。"],
  "project-hover-reveal": ["分栏项目光圈预览区块", "卡片", "左侧精选项目标题联动右侧单舞台：悬停即从最近边沿如光圈揭幕大图并逐行滚入项目元信息。"],
  "cta-contact-morph": ["弹簧展开联络句式 CTA", "表单", "点击按钮原地弹簧展开为填空式互动联络表单，发送后平滑折回确认态且全程零页面抖动。"],
};

function buildTweenUi() {
  const tDocs = join(fetchDir, "tween-ui/apps/docs");
  const reg = JSON.parse(readFileSync(join(fetchDir, "tweenui-registry.json"), "utf8"));
  const utilsCode = readFileSync(join(tDocs, "lib/utils.ts"), "utf8");
  const out = [];

  const heavySlugs = new Set(["ink-stroke-button", "cta-starfall", "gyro-gallery", "testimonial-ring", "kinetic-type-ring"]);

  let idx = 0;
  for (const it of reg.items) {
    if (it.type === "registry:example") continue;
    const slug = it.name;
    const meta = TWEEN_META[slug];
    if (!meta) throw new Error(`Missing TWEEN_META for ${slug}`);
    const [nameZh, category, descZh] = meta;

    const compPath = join(tDocs, "registry/tweenui", `${slug}.tsx`);
    const demoPath = join(tDocs, "registry/demos", `${slug}.tsx`);
    if (!existsSync(compPath) || !existsSync(demoPath)) {
      throw new Error(`Missing Tween UI component/demo for ${slug}`);
    }

    const compCode = readFileSync(compPath, "utf8");
    const demoCode = readFileSync(demoPath, "utf8");
    const files = [
      makeFile(`components/tweenui/${slug}.tsx`, compCode),
      makeFile(`examples/${slug}-demo.tsx`, demoCode),
    ];
    if (idx === 0) {
      files.push(makeFile("lib/utils.ts", utilsCode));
    }

    const isBlock = it.type === "registry:block";
    const isZeroGsap = !compCode.includes("from 'gsap'") && !compCode.includes('from "gsap"') && !compCode.includes("@gsap/react");
    const pageUrl = isBlock
      ? `https://tween-ui.staticmania.com/docs/block/${slug}`
      : `https://tween-ui.staticmania.com/docs/component/${slug}`;

    out.push({
      id: `tweenui-${slug}`,
      name: it.title || slug,
      nameZh: normalizeZhSpacing(nameZh),
      sourceId: "tweenui",
      sourceName: "Tween UI",
      sourceUrl: "https://tween-ui.staticmania.com/",
      originalUrl: pageUrl,
      author: "StaticMania",
      repo: "https://github.com/StaticMania/tween-ui",
      license: "MIT",
      licenseUrl: "https://github.com/StaticMania/tween-ui/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 StaticMania",
      category,
      tags: [
        "Tween UI",
        "微交互动效",
        ...(isBlock ? ["动效区块", "区块"] : []),
        ...(isZeroGsap ? ["零依赖"] : []),
        "MIT",
        slug,
      ].filter((v, i, a) => a.indexOf(v) === i),
      description: descZh,
      descriptionEn: it.description,
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight: isBlock ? 540 : ["auth-modal", "flip-card", "faq-accordion", "image-fan-slider", "wordmark-reveal", "morphing-search", "morph-dropzone", "password-strength", "elastic-slider"].includes(slug) ? 440 : 380,
      heavy: heavySlugs.has(slug),
      files,
      prompt: "",
      install: `npx shadcn@latest add https://tween-ui.staticmania.com/r/${slug}.json`,
      notice: [
        `MIT，Copyright (c) 2026 StaticMania（100% 免费开源，无 Pro 档；GSAP 与纯 CSS 微交互组件及动效区块，官方 AI 文档位于 https://tween-ui.staticmania.com/llms.txt）。`,
        `原页 ${pageUrl}。`,
        "仓库 https://github.com/StaticMania/tween-ui。",
      ].join(""),
    });
    idx++;
  }
  return out;
}

/* =========================== MERGE INTO items.json =========================== */
const itemsPath = join(root, "src/data/items.json");
const existing = JSON.parse(readFileSync(itemsPath, "utf8"));
const filtered = existing.filter((it) => !["spec01", "skinsui", "tweenui"].includes(it.sourceId));

const specItems = buildSpec01();
const skinsItems = buildSkinsUi();
const tweenItems = buildTweenUi();

const merged = [...filtered, ...specItems, ...skinsItems, ...tweenItems];
writeFileSync(itemsPath, JSON.stringify(merged, null, 2) + "\n");

console.log(
  `Added SPEC-01 Hardware (${specItems.length}), Skins UI (${skinsItems.length}), Tween UI (${tweenItems.length}) -> total ${merged.length} items (was ${filtered.length}).`,
);
