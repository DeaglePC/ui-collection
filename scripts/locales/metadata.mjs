import { readFileSync } from "node:fs";

const names = JSON.parse(readFileSync(new URL("./names.zh.json", import.meta.url), "utf8"));

const english = JSON.parse(readFileSync(new URL("./descriptions.en.json", import.meta.url), "utf8"));
const summaries = JSON.parse(readFileSync(new URL("./descriptions.zh.json", import.meta.url), "utf8"));

// Map upstream categories to the existing gallery filters. The early imports
// used "Cards" for switches, buttons and many fields with no Chinese metadata.
const categories = {
  "버튼": "按钮", "토글·선택": "表单", "폼·입력": "表单", "입력·검색": "表单",
  "로그인·가입": "表单", "문서·데이터 편집": "表单",
  "메뉴·탭": "导航", "내비게이션": "导航",
  "위젯·차트": "数据图表", "데이터 모션": "数据图表", "분석·데이터": "数据图表",
  "스크롤 모션": "滚动动效", "텍스트 모션": "文字动效", "로딩·진행": "加载动画",
  "히어로·배경": "背景/Shader", "카드·콘텐츠": "卡片",
};

const descriptions = {
  "lucian-001": ["高光随指针移动，按下后收拢成水滴，再展开打勾。", "A glass button that folds into a drop on press."],
  "radiant-event-horizon": ["光线绕过黑洞，勾勒出扭曲的金色吸积盘。", "Light bends around a black hole’s glowing disk."],
  "lucian-021": ["轻点切换昼夜，云层沉下，太阳滚动着变成月亮。", "Roll the sun into a moon and watch the stars appear."],
  "lucian-100": ["选择专注时长，数字像机械钟一样逐页翻落。", "Set a focus timer with mechanical flip digits."],
  "radiant-silk-cascade": ["光线沿褶皱流动，像一幅缓缓垂落的绸缎。", "Soft folds of silk catch the light as they fall."],
  "foundry-text-scramble": ["指针移过标题，随机字符逐个还原成文字。", "Hover to decode the heading one letter at a time."],
  "lucian-116": ["拖动控制点，实时预览缓动曲线的速度变化。", "Drag the handles to test a custom easing curve."],
  "lucian-055": ["播放、暂停，让黑胶唱片跟着指尖转动。", "Start and stop a spinning vinyl record."],
  "foundry-clip-reveal": ["滚动进入视野时，遮罩向四周展开，露出整张图片。", "A widening mask reveals the image on scroll."],
  "radiant-aurora-curtain": ["柔和的极光在画布上缓慢折叠、变色。", "Bands of light drift across the night sky."],
  "thinkingorbs-orb": ["用闪烁、旋转和聚合表现智能体的工作状态。", "Each motion signals a different agent state."],
  "foundry-spotlight-card": ["指针扫过卡片，一束柔光跟随移动。", "A soft spotlight follows the pointer."],
};

export function localizeTitle(item) {
  if (names[item.id]) item.nameZh = names[item.id];
  if (item.id === "foundry-text-scramble") item.nameZh = "字符解码动效";
}

function englishSummary(description) {
  // Some imports wrap the original English summary in a Chinese source credit.
  const raw = description.replace(/^.*?」[。.]\s*/, "")
    .replace(/\s*Pro\s*未收录[。.]?/g, "").replace(/\s*仅链接[。.]?/g, "").trim();
  if (raw.length > 5 && !/\p{Script=Han}/u.test(raw)) return raw;
}

// Drop repeated import notes on cards. The provenance panel carries the full
// license and inclusion notes, while original files remain byte-for-byte intact.
const shared = {
  voiceorbs: "在聆听、思考和说话等语音状态之间平滑过渡。",
  mekai: "用 React 和 Motion 制作的交互动效，可查看各状态的实现。",
  eased: "通过弹簧缓动衔接不同状态，操作结束后平滑归位。",
  keyframery: "通过 CSS 实现状态过渡，可调整动效速度。",
  affect: "可交互的 React 示例，附组件源码与样式。",
  asciicn: "在字符网格上实时绘制明暗和运动。",
  ndekoui: "适用于 React 项目的界面组件，附完整源码。",
};

export function refineMetadata(item, meta) {
  if (meta?.category && categories[meta.category]) item.category = categories[meta.category];
  if (item.id === "lucian-100") item.category = "加载动画";
  if (item.id === "lucian-086") item.category = "AI 界面组件";
  const { sourceId, id, description } = item;
  const slug = id.slice(sourceId.length + 1);
  const sharedLabel = /^(eased|keyframery|affect|mekai|ndekoui)$/.test(sourceId)
    ? summaries["arc-" + slug] : undefined;
  const sourceEnglish = english[id] || englishSummary(description);
  if (sourceEnglish) item.descriptionEn = sourceEnglish;
  if (summaries[id]) {
    item.description = summaries[id];
  } else if (sourceId === "shaders") {
    item.description = "实时预览 WebGPU 效果，查看对应的 React 调用方式。";
  } else if (sourceId === "radiant" && description.startsWith("Radiant 仓库里的")) {
    item.description = "实时绘制的着色器效果，可作为独立 HTML 页面运行。";
  } else if (shared[sourceId] && /^(VoiceOrbs 的|Mekai UI 免费仓库|Eased UI 免费组件|Keyframery「|affectUI 免费组件|asciicn「|ndekoui 核心组件)/.test(description)) {
    item.description = sharedLabel || shared[sourceId];
  }
  if (item.sourceId === "lucian" && !descriptions[item.id]) {
    // Retain handwritten descriptions, replacing only machine-generated boilerplate.
    if (item.description.startsWith("Lucian 仓库中的")) item.description = item.nameZh + "，可在预览中操作并查看 HTML 源码。";
    item.descriptionEn = meta.hint;
  }
  if (descriptions[item.id]) [item.description, item.descriptionEn] = descriptions[item.id];
}
