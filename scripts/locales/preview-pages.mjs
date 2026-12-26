import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { generateRadiantCard } from "./radiant-cards.mjs";
import { localizeCue } from "./cue.zh.mjs";

const chinese = JSON.parse(readFileSync(new URL("./lucian.zh.json", import.meta.url), "utf8"));

// Some of the Korean originals also contain English UI copy. Match it only
// in the relevant demo, preserving control values, brands and code samples.
const lucianLabels = {
  "lucian-049": { "INTERACTION · 随笔": "交互随笔", "ISSUE 12 · 6分": "第 12 期 · 6 分钟" },
  "lucian-050": { ">DESIGN<": ">设计<" },
  "lucian-051": { ">NEW<": ">新品<", "Daily 水瓶": "日用水瓶" },
  "lucian-059": { ">OCT<": ">10月<" },
  "lucian-073": { ">NEW<": ">新<" },
  "lucian-087": { "Daily 水瓶": "日用水瓶" },
  "lucian-116": { ">小时</text>": ">时间</text>" },
  "lucian-133": { ">inch<": ">英寸<", ">cm<": ">厘米<", ">m<": ">米<" },
  "lucian-137": { "DEMO ONLY": "仅供演示" },
  "lucian-167": {
    "'gateway'": "'网关'", "'auth'": "'身份验证'", "'search'": "'检索'", "'rerank'": "'重排'", "'compose'": "'生成回复'",
    "cache hit": "缓存命中", "12 results": "12 条结果", "model small": "小型模型", "884 bytes": "884 字节",
  },
  "lucian-176": { "Quiet<br>forms.": "宁静<br>之形" },
  "lucian-187": { "入住 ↗": "验票 ↗", "CHECKED IN": "已入场" },
  "lucian-192": { VOICE: "人声", MUSIC: "音乐", AIR: "环境音" },
  "lucian-196": { "Shared<br>ideas.": "分享<br>想法" },
  "lucian-197": { ">Notes<": ">笔记<" },
  "lucian-200": { "FLAT WHITE": "馥芮白", "CARDAMOM BUN": "豆蔻面包" },
  "lucian-222": { ">Public<": ">公开<", ">build<": ">构建<", ">passing<": ">通过<", ">license<": ">许可<", ">Star<": ">收藏<", "'Starred'": "'已收藏'", "'Star'": "'收藏'" },
  "lucian-229": { ">Get started<": ">开始使用<" },
  "lucian-237": { "SS26 · CAMPAIGN": "2026 春夏系列", ">LOOKBOOK<": ">造型画册<" },
  "lucian-245": { ">DECODE<": ">解码<" },
  "lucian-311": { ">SHOP<": ">商店<" },
  "lucian-312": { ">WORK<": ">作品<", ">ABOUT<": ">关于<", ">CONTACT<": ">联系<" },
  "lucian-322": { "'NEW'": "'新上榜'" },
  "lucian-327": { "NO SIGNAL": "无信号", ">REC<": ">录制<" },
  "lucian-329": { ">SPARKLING<": ">气泡水<" },
  "lucian-372": { ">LEVEL<": ">等级<" },
  "lucian-394": { "DESIGN · MOTION · CODE": "设计 · 动效 · 代码" },
};

const foundry = {
  "进入画面后数字会翻滚到位。": "The counter rolls into place as it comes into view.",
  "把指针放在标题上试试。": "Hover over the heading to scramble the letters.",
  "在框里滚动，看图片是否比外框更慢。": "Scroll inside the frame to see the parallax effect.",
};

const foundryZh = {
  "Lines slide up from a mask.": "文字从遮罩下滑出。",
  "One after another, when they come into view.": "进入视野时，逐行浮现。",
  "Keep the licence notice with the code.": "使用源码时，请保留许可声明。",
  "A soft radial glow follows the cursor.": "柔和的光晕跟随指针移动。",
  "Card 1": "卡片一", "Card 2": "卡片二", "Card 3": "卡片三",
  "Foundry44 · Sticky Header": "Foundry44 · 吸顶导航",
  "A paragraph starts faint and each word takes full colour in reading order as the page scrolls. The effect follows the reader, not a timer.":
    "起初 文字 很淡， 随着 页面 滚动， 每个 词语 都会 按照 阅读 顺序 逐渐 显色。 由你 的 阅读 速度 决定 节奏。",
  "Build with ": "用心",
  "care,craft,patience,intent": "设计,打磨,雕琢,创造",
  ">care</span>.": ">设计</span>。",
  ">FOUNDATION<": ">解码文字<",
};

function replacePairs(html, pairs) {
  // Maps include complete JS expressions as well as individual words.
  // Use literal replacements, longest first (e.g. weekdays are substrings of tasks).
  for (const [from, to] of pairs.toSorted(([a], [b]) => b.length - a.length)) {
    if (from) html = html.split(from).join(to);
  }
  return html;
}

function localizedLucian(html, map, lang, id) {
  const en = lang === "en";
  html = html.replace(/<!--\s*@(meta|en|demo)\b[\s\S]*?-->/g, "");
  // Language pickers are functional demos. Start in the site's language while
  // keeping the other selections available if the visitor explicitly chooses one.
  if (id === "lucian-267") {
    html = html.replace("var cur = 0,", "var cur = 1,").replace("fill(0); mark()", "fill(cur); mark()")
      .replace("name: '한국어'", en ? "name: 'Korean'" : "name: '韩语'")
      .replace("name: '日本語'", en ? "name: 'Japanese'" : "name: '日语'");
    if (!en) {
      html = html.replace("var L = [", `var L = [
        { code: 'ZH', lang: 'zh-CN', name: '简体中文', flag: '🇨🇳', t: { nav1: '产品', nav2: '价格', nav3: '客户案例', h: '一起创造<br>更美好的每一天', p: '让团队共同记录、分享与成长。', cta: '免费开始' } },`)
        .replace("var cur = 1,", "var cur = 0,").replace("언어 선택", "选择语言").replace(" 선택됨", "，已选择");
      return html;
    }
  }
  if (id === "lucian-031" && !en) {
    html = html.replace("var OPTS = [", "var OPTS = [['ZH', '简体中文', '中国', 'linear-gradient(140deg,#FF6B55,#E5484D)'], ")
      .replace(">KO</span>", ">ZH</span>").replace("<b>한국어</b><small>대한민국</small>", "<b>简体中文</b><small>中国</small>")
      .replace("English", "英语").replaceAll("Español", "西班牙语").replaceAll("Français", "法语");
  }
  if (en) {
    html = replacePairs(html, map);
    if (id === "lucian-142") {
      html = replacePairs(html, [["풀잎 위에서", "across the lawn"], ["아침 햇살", "The morning sun"], ["잔잔히 빛난다", "glows softly"]]);
    }
    if (id === "lucian-031") {
      html = replacePairs(html, [["한국어", "Korean"], ["日本語", "Japanese"], ["Français", "French"], ["Español", "Spanish"]]);
    }
    return html.replaceAll("ko-KR", "en-US");
  }

  const localized = html.replaceAll("ko-KR", "zh-CN").replaceAll("日本語", "日语")
    .replace(/[\p{Script=Hangul}\p{Script=Han}]+(?:[ ,·/\-]+[\p{Script=Han}\p{Script=Hangul}]+)*/gu,
      (phrase) => chinese[phrase] ?? phrase);
  return lucianLabels[id] ? replacePairs(localized, Object.entries(lucianLabels[id])) : localized;
}

// Do all localization before scripts run. Works for canvas, text that gets
// split into spans, live regions and dynamically constructed controls on file://.
export function generatePreviewPages(root, item) {
  if (item.sourceId === "radiant" && item.iframeSrc) return generateRadiantCard(root, item);
  const cue = item.sourceId === "cuekit" && item.iframeSrc;
  if (!cue && item.sourceId !== "lucian" && item.sourceId !== "foundry44") return;
  const original = readFileSync(join(root, "public", item.iframeSrc), "utf8");
  const isLucian = item.sourceId === "lucian";
  const meta = isLucian ? JSON.parse(original.match(/<!--\s*@en\s*([\s\S]*?)-->/)[1]) : null;
  const category = isLucian ? JSON.parse(original.match(/<!--\s*@meta\s*([\s\S]*?)-->/)[1]).category : undefined;
  const examples = isLucian ? {} : undefined;
  const output = {};
  for (const lang of ["zh", "en"]) {
    const dir = join(root, "public/previews/localized", lang);
    mkdirSync(dir, { recursive: true });
    const html = isLucian ? localizedLucian(original, meta.map, lang, item.id)
      : cue ? (lang === "zh" ? localizeCue(original, item.id) : original)
      : lang === "en" ? replacePairs(original, Object.entries(foundry))
      : replacePairs(original, Object.entries(foundryZh)).replace(/Scroll down and back up\. Line (\d+)\./g, "向下滚动，然后向上滚动。第 $1 行。");
    // Omit upstream editing notes from runnable examples. The untouched
    // source tab and all third-party copyright notices stay intact.
    const title = (lang === "zh" ? item.nameZh : item.name)
      .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    const author = isLucian ? "Lucian" : cue ? "Cue Kit" : "Foundry44";
    const page = html.replace(/<title>[^<]*<\/title>/, () => `<title>${title} · ${author}</title>`)
      .replace(/lang="(?:zh-CN|en)"/, lang === "en" ? 'lang="en"' : 'lang="zh-CN"')
      .replace('src="./_fit.js"', 'src="../../_fit.js"')
      .replaceAll(" // 받는 중에 누르면 취소하고 처음으로 돌아갑니다", " // Press again to cancel and reset.")
      .replaceAll(" // 살짝 넘쳤다 돌아오는 곡선", " // Ease out with a small overshoot.")
      .replaceAll(" // 한글 조합 중에는 Enter를 기다립니다", " // Let the input method handle Enter during composition.")
      .replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm,
        (comment) => /\p{Script=Hangul}/u.test(comment) ? "" : comment);
    writeFileSync(join(dir, `${item.id}.html`), page);
    if (isLucian) {
      const content = page.replace('<script src="../../_fit.js"></script>', "");
      examples[lang] = [{ path: `${item.id}.${lang}.html`, language: "html", content }];
      if (item.prompt?.includes("<!--")) output[lang] = content;
    }
  }
  return { ...output, category, examples, hint: meta?.hint };
}
