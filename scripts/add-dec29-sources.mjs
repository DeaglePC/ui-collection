/**
 * Add 3 verified free MIT UI component libraries to src/data/items.json:
 *   1. ThreeUI Community (43 free MIT WebGL/Three.js shader, button, 3D & landing-page parent components; NO Pro/Beta)
 *   2. interior.dev      (63 free MIT single-file React micro-interaction components + headless hooks; NO pro.interior.dev)
 *   3. Fluid (useFluid)  (32 free MIT Metamorph, Characters, Controls, Data, Text, Transitions & Splash components + @usefluid/motion engine)
 *
 * Usage:
 *   FETCH_DIR=/tmp/yuanji-fetch-dec29 node scripts/add-dec29-sources.mjs
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const fetchDir = process.env.FETCH_DIR || "/tmp/yuanji-fetch-dec29";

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

/* =========================== 1. THREEUI COMMUNITY (43) =========================== */
// Strictly the 43 free MIT Community parent components from MengTo/threeui (commit 68802d5).
// All 108 Pro parents and 23 Beta parents are excluded.
const THREEUI_META = {
  "kage-landing-page": ["影之禅院着陆页", "背景/Shader", "含 3D 场景与分层前景视差的日式禅院主题着陆页。", "Japanese temple garden landing page with layered parallax artwork and WebGL atmosphere."],
  "complete-shelf-landing-page": ["立体书架英雄页", "卡片", "以可交互 3D 书卷与排版定制为核心的完整英雄页。", "Hero showcase featuring an interactive book shelf and customizable editorial typography."],
  "bestsellers-book-showcase": ["畅销书立体展示页", "卡片", "支持多本立体书籍翻转与检视的交互式出版物陈列页。", "Interactive 3D showcase for browsing featured books with tactile hover and detail views."],
  "sylva-hero": ["森林秘境英雄区", "背景/Shader", "以实时 3D 森林蕨类与微光花粉为背景的自然系首屏英雄区。", "Living forest hero section backed by a real-time Three.js foliage and pollen scene."],
  "meng-to-sketchbook-landing-page": ["新加坡手绘速写着陆页", "卡片", "以手绘水彩质感与纸面排版呈现的新加坡城市速写着陆页。", "Editorial Singapore sketchbook landing page with hand-painted watercolor plates and paper wash."],
  "predictive-arc": ["预测光弧着色器集", "背景/Shader", "含 8 种模式（预测弧、像素流、信号粒子、色带、半调流等）的交互式 WebGL 背景集。", "Interactive WebGL background collection with 8 modes including predictive arc, data pixels, ribbon field, and halftone flow."],
  "liquid-form": ["液态金属曲面背景", "背景/Shader", "随指针形变折射的实时 GLSL 液态金属流体背景。", "Real-time GLSL liquid-metal organic form that morphs smoothly with pointer movement."],
  "crt": ["复古显像管背景集", "背景/Shader", "含终端、电影、蓝屏与复古游戏 4 种扫描线模式的 CRT 着色器背景。", "CRT scanline and phosphor shader background with 4 modes: terminal, cinematic, blue screen, and retro game."],
  "energy-orb": ["能量光球着色器", "语音/光球", "内置流光纹理与动态能场脉动的 3D 能量球体着色器。", "Glowing 3D energy sphere driven by animated GLSL plasma and orbital field lines."],
  "spark-badge": ["雨夜电火花徽章", "卡片", "在雨夜微光与金属质感中呈现动态电火花的 3D 凭证徽章。", "Interactive 3D credential badge set in atmospheric rain with dynamic spark reflections."],
  "elements": ["元素自然场背景集", "背景/Shader", "集合水火雷元素徽记、冷凝水珠、色带场与分形生长树的 5 变体背景集。", "Collection of 5 organic WebGL backgrounds including elemental marks, condensation, stream convergence, and generative tree."],
  "typography-vortex": ["文字旋涡画布", "文字动效", "围绕中心旋转吸入的 3D 空间排版旋涡交互画布。", "Interactive 3D typographic vortex spiraling words through depth space on canvas."],
  "semantic-bloom": ["语义绽放文字动效", "文字动效", "随交互展开多层次光晕与字符流转的语义绽放排版组件。", "Expressive typographic bloom effect unfolding glowing semantic layers on interaction."],
  "globe-study": ["球面文字路径研究集", "文字动效", "包含 6 种文字沿路径流动、布料波动与球体缠绕研究的 3D 字体实验。", "Six interactive studies exploring kinetic typography across paths, cloth waves, ripples, and spheres."],
  "gallery-heading": ["画廊标题动效集", "文字动效", "含 4 种高对比展示型标题动效与粒子字标的视觉首屏标题集。", "Showcase heading collection with 4 animated title treatments, particle wordmark, and audio-reactive type."],
  "star-portal": ["星门着色器按钮集", "按钮", "内置 6 款实时着色器光晕与粒子边框的高光 CTA 按钮集合。", "Collection of 6 shader-driven CTA buttons with starfield portals, plasma fields, and luminous hover states."],
  "rectangle-buttons": ["矩形动效按钮全集", "按钮", "涵盖 22 种渐变光束、点阵边框、触感微压与思考态的矩形交互按钮集。", "Comprehensive set of 22 animated rectangular buttons spanning plasma, dot borders, tactile press, and gradient beams."],
  "circle-buttons": ["圆形光效按钮集", "按钮", "含 3 种环形光晕与物理按压反馈的精致圆形按钮组件。", "Three tactile circular icon buttons with radial sheen and crisp press feedback."],
  "liquid-metal-button": ["液态铬金按钮", "按钮", "带 3 种合金预设与实时折射高光的液态金属交互按钮。", "Liquid-metal button with 3 shader presets and real-time specular reflections."],
  "character-carousel": ["角色胶片轮播集", "卡片", "含胶片带与波浪队列 2 种立体透视模式的交互式角色卡片轮播。", "Interactive character carousel featuring 3D filmstrip and wave perspective modes."],
  "gallery": ["圆柱体立体画廊", "卡片", "基于 Three.js 构建的 360 度旋转圆柱面沉浸式图片画廊。", "Rotating Three.js cylindrical image gallery with smooth vertical float and shader controls."],
  "sylva-living-world": ["森境生态实时场景", "背景/Shader", "由 Three.js 驱动的蕨叶、繁花、漂浮花粉与飞舞蝴蝶实时自然场景。", "Real-time Three.js botanical diorama with swaying ferns, blossoms, drifting pollen, and a butterfly."],
  "temple-night": ["月夜神社三维场景", "背景/Shader", "带灯笼暖光、水面倒影与微风粒子的 Three.js 夜间神社场景。", "Atmospheric Three.js night temple scene with warm lantern light, water reflections, and drifting embers."],
  "landscape": ["程序化四季地貌场景", "背景/Shader", "支持日出、正午、日落、夜幕与雨雪风暴 7 种天时气候的程序化 3D 地貌。", "Procedural Three.js landscape with 7 time-of-day and weather presets from sunrise to storm and snow."],
  "japanese-tower": ["东亚古塔三维建筑", "背景/Shader", "实时程序化生长与旋转检视 6 种亚洲古典楼塔结构的 Three.js 场景。", "Procedural Three.js architectural scene showcasing 6 historic Asian tower forms with interactive orbit."],
  "bookshelf": ["三维书架交互场景", "卡片", "支持自由拖拽视角与实时抽阅书卷的 Three.js 3D 书架空间。", "Interactive Three.js bookshelf room with orbit controls, realistic lighting, and selectable volumes."],
  "structure-flow": ["结构粒子流场集", "背景/Shader", "聚合 13 种数据拓扑、轨道球体、点阵与星云结构的 Three.js 粒子流场集。", "Collection of 13 Three.js particle and structural flow backgrounds including orbital sphere, dot matrix, and topology field."],
  "warp-field": ["曲速空间背景集", "背景/Shader", "含 4 种超空间星轨、星云与流光穿梭效果的 Three.js 曲速背景集。", "Four Three.js warp-speed and hyperspace tunnel backgrounds with interactive camera motion."],
  "engraved-certificate": ["雕版纹饰证书卡片", "卡片", "以车床精雕扭索纹与金属光泽质感呈现的互动证书卡片。", "Interactive guilloche-engraved certificate card with fine metallic sheen and perspective response."],
  "woven-cloth": ["织物绸缎物理场景", "背景/Shader", "含工坊丝绸、虹彩绸缎与和纸纹理 4 种实时布料波动模拟的 3D 场景。", "Real-time Three.js woven cloth simulation with 4 fabric presets including atelier silk, iridescent weave, and washi."],
  "performance-gauges": ["性能仪表盘组件集", "数据图表", "含 4 种高精密实时指针与状态读数的性能监控仪表组件。", "Four precision performance gauge panels with animated needles and live diagnostic telemetry."],
  "uplink-loader": ["上行链路加载器", "加载动画", "带信号扫描脉冲与等宽状态读数的科幻风上行链路加载动效。", "Sci-fi uplink loader with synchronized signal sweep, telemetry readout, and crisp monospace styling."],
  "koi-studies": ["锦鲤半调堆叠卡片", "卡片", "可拖拽切牌并实时呈现指针半调光栅的 3 张日式锦鲤交互卡片叠。", "Draggable 3-card stack of Japanese koi studies with interactive halftone reveal trails."],
  "article-headings": ["文章标题解码动效集", "文字动效", "含 3 种字符解码、滚动显现与层次切入的编辑级文章标题动效。", "Three editorial article heading animations with character decode, kinetic reveal, and layered emphasis."],
  "animated-top-dock": ["悬浮动态顶栏导航", "导航", "结合玻璃粒子场、复古像素与流体指示器的 4 种顶部悬浮导航栏。", "Animated floating top dock with 4 interactive glass, particle, and retro pixel backdrop modes."],
  "sketchbook": ["互动速写画册", "卡片", "以水彩插画与纸质翻页氛围构建的交互式手绘速写画册组件。", "Interactive watercolor sketchbook reader with illustrated plates and layered editorial typography."],
  "constellation-field": ["星座连线粒子场集", "背景/Shader", "含 8 种星空粒子漂移、引力连线与光环扩散模式的交互式背景集。", "Interactive constellation and particle network background collection with 8 distinct visual presets."],
  "portal-field": ["传送门光场背景集", "背景/Shader", "含 5 种涡旋传送门、光流汇聚与深空光环效果的着色器背景集。", "Collection of 5 luminous portal and vortex field shader backgrounds."],
  "diagnostics-panel": ["系统诊断状态面板", "数据图表", "含 3 种实时波形、拓扑连线与遥测指标的工业风诊断面板。", "Industrial telemetry and diagnostics panel collection with 3 live monitoring layouts."],
  "skeuomorphic-toggle": ["拟物玻璃拨动开关", "表单", "含 4 种拟物玻璃、着色器光泽与现代材质的立体交互开关集。", "Collection of 4 skeuomorphic, glass-shader, and modern tactile toggle switches."],
  "matrix-field": ["矩阵激光光束场", "背景/Shader", "含 4 种激光网格、矩阵脉冲与扫描线变化的实时着色器背景。", "Real-time laser and matrix grid shader background with 4 interactive beam modes."],
  "wireframe-forms": ["线框几何形态集", "背景/Shader", "含 3 种线框网格、防御力场与等高线地形变化的几何交互场景。", "Collection of 3 interactive geometric wireframe, defense-line, and topographic field visuals."],
  "brand-orbs": ["品牌光球画廊集", "语音/光球", "囊括 23 个风格各异的品牌光球与立体书卡双视图的交互光球集合。", "Interactive gallery of 23 brand-inspired glowing orbs with book-card and orb study views."],
};

// Map shader subdirectories to their primary parent item id so every non-binary text file
// under threeui/src/shaders/ is cleanly preserved once in items.json for reproducible stage builds.
const THREEUI_PRIMARY_DIR = {
  "kage-landing-page": ["landing-pages"],
  "predictive-arc": ["predictive-arc", "data-pixel-arc", "ribbon-field"],
  "liquid-form": ["liquid-form"],
  "crt": ["crt"],
  "energy-orb": ["globe", "energy-orb"],
  "spark-badge": ["spark-badge"],
  "elements": ["elements", "condensation", "stream-convergence", "bell-field"],
  "typography-vortex": ["typography-vortex"],
  "semantic-bloom": ["semantic-bloom"],
  "globe-study": ["text-path-studies"],
  "gallery-heading": ["neuform-isolated"],
  "star-portal": ["shader-buttons", "lumen-cta"],
  "rectangle-buttons": ["rectangle-buttons"],
  "circle-buttons": ["circle-buttons"],
  "liquid-metal-button": ["liquid-metal-button"],
  "character-carousel": ["character-carousel"],
  "gallery": ["gallery"],
  "sylva-living-world": ["sylva-living-world"],
  "temple-night": ["temple-night"],
  "landscape": ["landscape"],
  "japanese-tower": ["japanese-tower"],
  "bookshelf": ["bookshelf"],
  "structure-flow": ["structure-flow", "emerald-horizon", "orbital-sphere", "dot-matrix"],
  "warp-field": ["warp-field"],
  "woven-cloth": ["woven-cloth"],
  "uplink-loader": ["uplink-loader"],
  "koi-studies": ["koi-studies"],
  "article-headings": ["article-headings", "section-elements"],
  "animated-top-dock": ["animated-top-dock"],
  "sketchbook": ["sketchbook"],
  "constellation-field": ["constellation-field"],
  "portal-field": ["portal-field"],
  "skeuomorphic-toggle": ["skeuomorphic-toggle"],
  "matrix-field": ["laser"],
  "brand-orbs": ["brand-orbs"],
};

// Secondary items that share a renderer file with another parent get their package-component wrapper + renderer reference
const THREEUI_EXTRA_REF = {
  "complete-shelf-landing-page": ["src/package-components/CompleteShelfLandingPage.ts"],
  "bestsellers-book-showcase": ["src/package-components/BestsellersBookShowcase.ts"],
  "sylva-hero": ["src/package-components/SylvaHero.ts"],
  "meng-to-sketchbook-landing-page": ["src/package-components/MengToSketchbookLandingPage.ts"],
  "engraved-certificate": ["src/package-components/EngravedCertificate.ts", "src/shaders/neuform-isolated/sources/kinetic-lathe-certificate.html"],
  "performance-gauges": ["src/package-components/PerformanceGauges.ts", "src/shaders/neuform-isolated/sources/performance-gauges.html"],
  "diagnostics-panel": ["src/package-components/DiagnosticsPanel.ts", "src/shaders/neuform-isolated/sources/diagnostics-panel.html"],
  "wireframe-forms": ["src/package-components/WireframeForms.ts", "src/shaders/neuform-isolated/sources/wireframe-forms.html"],
};

function shouldSkipThreeuiFile(relFromShaders) {
  if (relFromShaders === "japanese-tower/Towers.html") return true; // optimized in public/threeui/japanese-tower.html
  if (relFromShaders === "sylva-living-world/sources/inner-green-assets/three.min.js") return true; // shared in public/threeui/three.min.js
  if (relFromShaders.startsWith("gallery/assets/")) return true; // binary webps in public/threeui/gallery/
  if (relFromShaders.startsWith("fonts/")) return true; // binary woff2 in public/threeui/fonts/
  return false;
}

function buildThreeUI() {
  const tDir = join(fetchDir, "repos/threeui");
  const report = JSON.parse(readFileSync(join(tDir, "public/community-sync-report.json"), "utf8"));
  const shadersDir = join(tDir, "src/shaders");
  const shadersTxt = readFileSync(join(tDir, "src/data/shaders.tsx"), "utf8");

  // Parse READY_SHADERS metadata for labels/importNames/variants
  const start = shadersTxt.indexOf("export const READY_SHADERS");
  const arrStart = shadersTxt.indexOf("= [", start) + 2;
  const arrEnd = shadersTxt.indexOf("\n];", arrStart) + 2;
  const cleanJson = shadersTxt
    .slice(arrStart, arrEnd)
    .replace(/,\s*component:\s*(CommunityRenderer\d+)\s*\}/g, ', "_renderer": "$1" }')
    .replace(/\{\s*\.\.\.\{/g, "{")
    .replace(/\}\s*,\s*"_renderer":/g, ', "_renderer":');
  const parsed = JSON.parse(cleanJson);
  const byId = new Map(parsed.filter((x) => !x.variantOf).map((x) => [x.id, x]));

  const out = [];
  for (const comp of report.components) {
    const id = comp.id;
    const meta = THREEUI_META[id];
    if (!meta) throw new Error(`Missing THREEUI_META for ${id}`);
    const [nameZh, category, descZh, descEn] = meta;
    const raw = byId.get(id);
    if (!raw) throw new Error(`Missing READY_SHADERS parent for ${id}`);

    const files = [];
    const seenPaths = new Set();
    const pushFile = (repoRel) => {
      if (seenPaths.has(repoRel)) return;
      const full = join(tDir, repoRel);
      if (!existsSync(full)) return;
      seenPaths.add(repoRel);
      files.push(makeFile(repoRel, readFileSync(full, "utf8")));
    };

    const dirs = THREEUI_PRIMARY_DIR[id] || [];
    for (const sub of dirs) {
      const subFull = join(shadersDir, sub);
      if (!existsSync(subFull)) continue;
      for (const f of walkFiles(subFull)) {
        const relFromShaders = `${sub}/${f}`;
        if (shouldSkipThreeuiFile(relFromShaders)) continue;
        pushFile(`src/shaders/${relFromShaders}`);
      }
    }
    for (const extra of THREEUI_EXTRA_REF[id] || []) {
      pushFile(extra);
    }
    if (raw.importName) {
      pushFile(`src/package-components/${raw.importName}.ts`);
    }
    // Attach shared community.css on the first item so generate-dec29-stages.mjs stays 100% offline
    if (id === "kage-landing-page") {
      pushFile("src/shaders/community.css");
    }

    const variantIds = comp.variantIds || [];
    const variantNoteZh = variantIds.length > 0 ? `含 ${variantIds.length} 个社区变体：${variantIds.join("、")}。` : "";
    const pageUrl = `https://threeui.com/shaders/${id}`;

    out.push({
      id: `threeui-${id}`,
      name: raw.label || raw.importName || id,
      nameZh,
      sourceId: "threeui",
      sourceName: "ThreeUI Community",
      sourceUrl: "https://threeui.com/",
      originalUrl: pageUrl,
      author: "Meng To",
      repo: "https://github.com/MengTo/threeui",
      license: "MIT（43 个免费社区组件）",
      licenseUrl: "https://github.com/MengTo/threeui/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 Meng To",
      category,
      tags: ["ThreeUI", "Three.js", "WebGL", "着色器", "MIT", id].filter((v, i, a) => a.indexOf(v) === i),
      description: descZh,
      descriptionEn: descEn,
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight: ["kage-landing-page", "complete-shelf-landing-page", "bestsellers-book-showcase", "sylva-hero", "meng-to-sketchbook-landing-page", "bookshelf", "sketchbook"].includes(id) ? 500 : 420,
      heavy: true,
      files,
      prompt: "",
      install: "npm install @designcodeio/threeui three",
      notice: [
        "MIT，Copyright (c) 2026 Meng To（仅收录 MengTo/threeui 公开仓库的 43 个免费 Community 组件，不含任何 Pro 或 Beta 项；配套原创纹理与内置 Three.js 运行时按 ASSET-LICENSES.md 为 MIT，附带字体为 SIL OFL 1.1）。",
        `原页 ${pageUrl}。`,
        "仓库 https://github.com/MengTo/threeui。",
        variantNoteZh,
      ].join(""),
    });
  }
  return out;
}

/* =========================== 2. INTERIOR.DEV (63) =========================== */
const INTERIOR_META = {
  // 01 Action Feedback
  "copy-button": ["稳宽复制按钮", "按钮", "点击复制后平滑切换为对勾并锁定按钮宽度，2 秒后自动复原。", "Copy button that morphs into a checkmark with locked width and reverts after two seconds."],
  "loading-button": ["无抖动加载按钮", "按钮", "在默认、加载与完成态间无缝切换且不引起任何布局位移的按钮。", "Button transitioning smoothly between idle, loading, and done states with zero layout shift."],
  "hold-to-confirm": ["长按确认防护钮", "按钮", "在危险操作前增加长按蓄力进度条防护，中途松手自动回弹取消。", "Destructive action guard requiring a deliberate hold with spring-back cancellation on early release."],
  "like-burst": ["连击烟花点赞钮", "按钮", "支持快速连点与乐观更新的粒子绽放点赞按钮。", "Optimistic like button with celebratory burst particles built to survive rapid tapping."],
  "ripple": ["指针涟漪触控层", "按钮", "从实际点击或触摸坐标原点扩散开来的材质水波纹反馈组件。", "Tactile ripple surface radiating outward from the exact pointer or touch origin."],
  "icon-morph": ["双态图标流畅变体", "按钮", "播放/暂停与菜单/关闭在单一机制中平滑变形的图标按钮。", "Play/pause and menu/close icons morphing as one unified spring mechanism."],
  "press-depth": ["按压沉降反馈层", "按钮", "赋予控件扎实物理下沉手感与轻快回弹反馈的按压深度容器。", "Press wrapper giving controls a tactile physical depression and crisp spring return."],
  "reaction-bar": ["动态排序表情赞条", "按钮", "票数滚动递增并实时按热度重排位置的互动表情反应栏。", "Reaction pill bar with rolling vote counts and spring-animated rank reordering."],
  "status-tag": ["原地时态状态标签", "卡片", "在原地平滑过渡状态时态与颜色指示而不抖动排版的微型标签。", "Compact status pill smoothly transitioning tense, copy, and indicator tone in place."],
  // 02 Input
  "floating-label": ["浮动标签输入框", "表单", "聚焦与输入时标签平滑上移让出空间而非直接消失的文本框。", "Text field whose label floats smoothly out of the way on focus instead of disappearing."],
  "inline-validation": ["无推移内联校验", "表单", "实时反馈校验错误或通过状态且绝不把下方表单内容顶开的输入框。", "Inline field validation reporting errors and success without shoving surrounding layout."],
  "password-strength": ["分段密码强度条", "表单", "随输入逐段点亮并即时反馈安全等级的密码强度检测组件。", "Segmented password strength meter lighting up step by step as complexity improves."],
  "otp-input": ["验证码分格输入", "表单", "支持自动跳格、整段粘贴与错误震动恢复的一次性验证码输入框。", "Multi-cell OTP code input with auto-advance, full-code paste, and error shake recovery."],
  "tag-input": ["回车高亮标签输入", "表单", "回车新增标签、退格先选中高亮再确认删除的多标签输入控件。", "Tag input where Enter appends pills and Backspace highlights before removing the last tag."],
  "expanding-search": ["展开式搜索输入框", "表单", "由图标平滑展开为带自动聚焦与快捷清空能力的搜索输入框。", "Search button expanding smoothly into a focused input field and collapsing cleanly on blur."],
  "spring-switch": ["可拖拽弹簧开关", "表单", "支持点击、方向键与手势拖拽甩动切换的物理弹簧开关。", "Draggable, flickable spring switch with velocity-preserving settlement and rubber-band ends."],
  "number-stepper": ["长按阻尼数字步进", "表单", "支持长按连续增减且触及边界时呈现物理阻尼墙感的数字步进器。", "Numeric stepper with press-and-hold acceleration and tactile resistance at min/max bounds."],
  "shortcut-keys": ["实时响应快捷键帽", "表单", "按下真实键盘快捷键时同步下沉点亮的交互式键帽指示组。", "Interactive keyboard shortcut keycaps that physically depress when matching keys are pressed."],
  // 03 Async
  "skeleton-swap": ["零偏移骨架切换", "加载动画", "骨架占位平滑过渡至真实内容且保持容器高度零跳变的加载组件。", "Crossfade swap from skeleton placeholder to live content with zero layout shift."],
  "progress-bar": ["双模过渡进度条", "加载动画", "从不定长巡航态自然交接至确定百分比推进的进度条组件。", "Progress bar handing off seamlessly from indeterminate motion to determinate completion."],
  "load-more": ["哨兵自动加载更多", "滚动动效", "在用户滚动临近底部前由哨兵提前触发追加数据的列表加载器。", "Intersection-driven sentinel that loads the next batch before the reader hits the bottom."],
  "streaming-text": ["逐字流式输出文本", "AI 界面组件", "带闪烁光标逐词浮现的 AI 流式响应文本渲染器。", "Token-by-token streaming text renderer with a live caret for AI and async responses."],
  "task-steps": ["系统叙事任务步骤", "AI 界面组件", "以清晰状态节点与动态描述实时播报多步异步任务进展的组件。", "Live step-by-step progress narrator showing queued, active, and completed system tasks."],
  // 04 Notification
  "live-activity": ["实时活动胶囊", "卡片", "以小巧灵动胶囊承载后台持续进度并可点击展开详情的实时活动条。", "Compact live activity capsule surfacing ongoing background work with expandable detail."],
  "collapsible-banner": ["可折叠通知横幅", "卡片", "可收拢至精简标题栏或彻底关闭移除的顶部公告横幅。", "Notification banner that folds smoothly down to its title or dismisses completely."],
  "presence-avatars": ["在线协作者头像堆", "卡片", "成员加入与离开时以弹簧布局优雅补位的实时在线头像组。", "Live presence avatar stack animating member joins and departures via smooth layout motion."],
  "typing-indicator": ["正在输入脉冲提示", "AI 界面组件", "细腻表达协作者或智能体正在撰写回复的律动输入指示器。", "Subtle animated typing indicator signaling an active participant or AI response."],
  "new-items-pill": ["新消息悬浮提示丸", "导航", "有新内容到达时柔和浮现、不强行打断当前阅读滚动的提示胶囊。", "Floating pill announcing new arriving items without stealing the user's scroll position."],
  // 05 Overlay
  "modal": ["焦点锁定模态框", "卡片", "自带遮罩过渡、背景滚动锁定与无障碍焦点陷阱的轻量模态对话框。", "Accessible modal dialog with backdrop transition, scroll lock, and keyboard focus trap."],
  "popover": ["智能避碰弹出浮层", "卡片", "记住触发源方向并在触碰视口边缘时自动翻转定位的浮层面板。", "Origin-aware popover panel that automatically flips placement on viewport collision."],
  "tooltip-group": ["联动延时提示气泡组", "卡片", "首次悬停短暂延迟、随后在同组按钮间切换时即时闪现的提示气泡组。", "Coordinated tooltip group with initial hover delay and instant subsequent transitions."],
  "command-palette": ["动态重排命令面板", "导航", "随键入关键词实时重排候选命令顺序并支持键盘直达的快捷面板。", "Keyboard-first command palette whose matching actions smoothly reorder as you type."],
  "drawer": ["保位侧边抽屉面板", "导航", "从视口侧缘平滑滑出并稳妥维持内容滚动与焦点秩序的抽屉组件。", "Side drawer panel sliding cleanly from the viewport edge while preserving layout context."],
  "context-menu": ["指针定位右键菜单", "导航", "从实际右键点击坐标就地展开并支持键盘方向键穿梭的上下文菜单。", "Context menu opening directly at the pointer coordinates with full keyboard navigation."],
  "dropdown": ["流光滑轨下拉菜单", "导航", "高亮选框随悬停与方向键在菜单选项间弹性滑行的下拉操作菜单。", "Dropdown menu whose active highlight glides fluidly between items on hover or key press."],
  // 06 Navigation
  "tabs": ["共享滑块标签页", "导航", "多个标签间共享同一条物理弹簧指示线的无障碍标签页切换器。", "Accessible tabs component sharing a single spring-driven indicator across tab triggers."],
  "segmented-control": ["反色滑块分段控", "导航", "白色滑块平滑穿梭且内部标签文字随之反色显影的分段选择器。", "Segmented control with a sliding thumb that cleanly inverts label contrast underneath."],
  "accordion": ["自适应高度手风琴", "导航", "精准测量并平滑动画过渡 auto 高度的折叠手风琴面板。", "Collapsible accordion animating height to auto cleanly without clip glitches."],
  "wizard-steps": ["方向感知向导步骤", "导航", "根据前进或后退方向自动切换内容滑入方向的分布式流程向导。", "Multi-step wizard whose slide transitions dynamically reflect forward or backward navigation."],
  "pagination": ["稳位滑动分页栏", "导航", "窗口页码灵活滑动更新而整行按钮宽度保持稳定的分页导航。", "Pagination control that shifts its page window smoothly while keeping the row steady."],
  "tree-view": ["键盘漫游树形目录", "导航", "支持方向键展开收起与上下漫游的平滑折叠树形文件视图。", "Expandable tree view supporting smooth disclosure animation and full arrow-key navigation."],
  // 07 Scroll
  "sticky-header": ["滚动收缩吸顶顶栏", "滚动动效", "随页面向下滚动平滑收紧高度与标题比例的吸顶导航栏。", "Sticky header that condenses gracefully in height and scale as the page scrolls down."],
  "reading-progress": ["顶部阅读进度条", "滚动动效", "紧贴容器顶缘精准映射当前阅读百分比的细线进度指示器。", "Hairline reading progress indicator tracking exact scroll completion across an article."],
  "scroll-spy": ["滚动章节侦测目录", "滚动动效", "随滚动实时锁定当前视口所在章节并移动指示游标的侧栏目录。", "Scroll-spy table of contents highlighting the active section as you scroll through prose."],
  "snap-carousel": ["惯性吸附轮播条", "滚动动效", "带手势拖拽动量与精准单卡吸附落位的水平滑块轮播。", "Momentum-driven horizontal carousel that snaps cleanly onto each card slide."],
  "hide-on-scroll": ["滚动自动隐匿工具栏", "滚动动效", "向下阅读时主动退隐让出视野、向上轻滑即刻回归的顶部工具栏。", "Toolbar that hides out of the way on downward scroll and returns immediately on upward scroll."],
  // 08 Data
  "sortable-table": ["弹簧重排排序表格", "数据图表", "点击列头切换升降序时整行数据以物理动效滑向新位置的表格。", "Sortable data table whose rows glide smoothly to their new positions on column sort."],
  "filter-grid": ["平滑重排筛选网格", "数据图表", "切换筛选分类时卡片自然重排就位而非生硬闪烁的动态网格。", "Filterable card grid rearranging items smoothly with layout animations instead of blinking."],
  "value-flash": ["数值变动高亮闪烁", "数据图表", "数值上涨或下跌瞬间以语义色轻闪标示变化方向的数据读数器。", "Numeric readout flashing subtle positive or negative highlights whenever its value changes."],
  "poll-results": ["动态揭晓投票柱条", "数据图表", "投票后各选项进度条错落生长且最高票获胜项压轴定格的结果条。", "Animated poll result bars where choices expand smoothly and the winner settles last."],
  "segment-meter": ["分段刻度电平表", "数据图表", "按安全、预警、过载三色区间逐格点亮与回落的精密分段刻度表。", "Precision segmented level meter lighting outward through green, amber, and red thresholds."],
  "spark-bars": ["指针读数迷你柱图", "数据图表", "静息展示总量、悬停或键盘遍历时标题即时切为单柱读数的迷你柱图。", "Compact spark bar chart whose header readout tracks hovered or keyboard-focused bars."],
  "quota-ring": ["弹簧额度仪表环", "数据图表", "以无过冲弹簧驱动圆弧与刻度同步点亮并报出剩余额度的环形表。", "Spring-driven radial quota meter updating ticks, color tone, and remaining percentage smoothly."],
  "heat-cells": ["季节活跃热力格阵", "数据图表", "按日呈现一季活跃度分布并支持聚焦查看单日详情的热力方格图。", "Seasonal activity heatmap grid with crisp hover readouts for every individual day cell."],
  // 09 Gesture
  "slider-detents": ["刻度阻尼磁吸滑块", "表单", "拖动经过关键预设档位时可清晰感知磁吸停顿的物理刻度滑块。", "Tactile range slider with magnetic detents and subtle haptic-like stops at key presets."],
  "swipe-deck": ["手势滑动决策卡叠", "卡片", "支持左右拖拽甩出做出决定并弹性补位下一张卡片的堆叠交互组件。", "Draggable swipe card deck for rapid left/right decisions with velocity-based tosses."],
  "reorder-list": ["空隙预览拖拽排序", "表单", "拖拽条目移动时相邻项主动让出落位空隙的流畅重排列表。", "Drag-to-reorder list where siblings open a clear spring gap showing the exact drop target."],
  "long-press": ["意图确认长按手势", "按钮", "通过蓄力时长确认真实操作意图、移动或松手即刻取消的长按交互件。", "Long-press gesture ring confirming deliberate intent by duration and cancelling on drift."],
  "lightbox": ["原位缩放灯箱看图", "卡片", "点击缩略图平滑放大为全屏灯箱，关闭时精准缩回原图坐标的看图器。", "Image lightbox zooming smoothly out of its thumbnail and returning to its exact origin."],
  // 10 Content
  "text-reveal": ["阅读序逐词显现", "文字动效", "按自然阅读节奏逐词柔和浮现并可随时重播的标题与段落显现动效。", "Choreographed word-by-word text reveal unfolding in natural reading order."],
  "logo-marquee": ["悬停即停品牌跑马", "滚动动效", "无缝循环滚动且在指针注视悬停时平滑减速暂停的品牌标识跑马灯。", "Seamless infinite logo marquee that pauses cleanly whenever the user looks closely."],
  "blur-up-image": ["渐进模糊清晰看图", "卡片", "先展示低清色彩占位并在大图就绪后柔和去模糊定格的渐进图片组件。", "Progressive image loader dissolving smoothly from a blurred LQIP placeholder into the sharp photo."],
  "show-more": ["无重排展开全文", "文字动效", "平滑展开与收起长文本高度而绝不引起文字换行抖动的阅读展开组件。", "Expandable prose container animating height smoothly without text reflow jitter."],
};

function buildInterior() {
  const iDir = join(fetchDir, "repos/interior");
  const compDir = join(iDir, "components/interior");
  const demoDir = join(iDir, "lib/demos");
  const slugs = readdirSync(compDir)
    .filter((f) => f.endsWith(".tsx"))
    .map((f) => f.replace(/\.tsx$/, ""))
    .sort();

  if (slugs.length !== 63) {
    throw new Error(`Expected 63 interior components, found ${slugs.length}`);
  }

  // Keep original registry ordering from lib/registry.ts
  const regTxt = readFileSync(join(iDir, "lib/registry.ts"), "utf8");
  const ordered = [];
  for (const m of regTxt.matchAll(/\["\d+\.\d+",\s*"([a-z0-9-]+)",\s*"([^"]+)",\s*"([^"]+)"\]/g)) {
    ordered.push({ slug: m[1], name: m[2], blurb: m[3] });
  }
  const orderedSet = new Set(ordered.map((x) => x.slug));
  for (const s of slugs) {
    if (!orderedSet.has(s)) throw new Error(`Slug ${s} missing from registry.ts`);
  }

  const globalsCss = readFileSync(join(iDir, "app/globals.css"), "utf8");
  const out = [];
  for (let idx = 0; idx < ordered.length; idx++) {
    const { slug, name } = ordered[idx];
    const meta = INTERIOR_META[slug];
    if (!meta) throw new Error(`Missing INTERIOR_META for ${slug}`);
    const [nameZh, category, descZh, descEn] = meta;

    const files = [
      makeFile(`components/interior/${slug}.tsx`, readFileSync(join(compDir, `${slug}.tsx`), "utf8")),
    ];
    const demoPath = join(demoDir, `${slug}-demo.tsx`);
    if (existsSync(demoPath)) {
      files.push(makeFile(`lib/demos/${slug}-demo.tsx`, readFileSync(demoPath, "utf8")));
    }
    if (idx === 0) {
      files.push(makeFile("app/globals.css", globalsCss));
    }

    const pageUrl = `https://www.interior.dev/docs/components/${slug}`;
    out.push({
      id: `interior-${slug}`,
      name,
      nameZh,
      sourceId: "interior",
      sourceName: "interior.dev",
      sourceUrl: "https://www.interior.dev/",
      originalUrl: pageUrl,
      author: "ozzy",
      repo: "https://github.com/ddoemonn/interior",
      license: "MIT",
      licenseUrl: "https://github.com/ddoemonn/interior/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 ozzy",
      category,
      tags: ["interior", "微交互", "无样式", "弹簧", "MIT", slug].filter((v, i, a) => a.indexOf(v) === i),
      description: descZh,
      descriptionEn: descEn,
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight: ["modal", "drawer", "command-palette", "sortable-table", "swipe-deck", "lightbox", "wizard-steps", "sticky-header", "scroll-spy", "hide-on-scroll"].includes(slug) ? 460 : 380,
      heavy: false,
      files,
      prompt: "",
      install: `npx shadcn@latest add https://www.interior.dev/r/${slug}.json`,
      notice: [
        "MIT，Copyright (c) 2026 ozzy（完整收录 ddoemonn/interior 开源仓库 63 个单文件 MIT 微交互组件，导出无样式 Hook 与样式组件；不含 pro.interior.dev 商业内容）。",
        `原页 ${pageUrl}。`,
        "仓库 https://github.com/ddoemonn/interior。",
        "AI MCP：https://www.interior.dev/api/mcp。依赖：motion。",
      ].join(""),
    });
  }
  return out;
}

/* =========================== 3. FLUID / useFluid (32) =========================== */
const FLUID_META = {
  // Metamorph (7)
  "shape-morph": ["品牌轮廓液态形变", "背景/Shader", "经由多组几何轮廓液态流动并精准落位于品牌 Logo 的弹簧形变引擎展示。", "Flows through organic shapes and lands smoothly on any brand logo outline via Metamorph springs."],
  "icon-morph": ["图标轮廓液态变体", "按钮", "菜单与关闭、播放与暂停等图标在同一轮廓弹簧引擎中液态互变。", "Icons that flow organically into each other—menu to close, play to pause—on one contour engine."],
  "menu-morph": ["按钮流变折叠菜单", "导航", "圆形菜单按钮直接液态舒展为菜单卡片、三条横杠化作菜单行的动效导航。", "Circular menu button that flows into the menu card while each bar stretches into a menu row."],
  "morph-dialog": ["源位流变模态窗口", "卡片", "从触发卡片原地液态拉伸展开、关闭时精准流回原卡片的原生 dialog 窗口。", "Native dialog window that morphs smoothly out of its triggering card and flows right back into it."],
  "morph-button": ["提交球形流变按钮", "按钮", "发送时收缩为流动球体并在完成瞬间展开对勾反馈的形变提交按钮。", "Submit button that shrinks into a morphing sphere while sending and expands back with a checkmark."],
  "copy-morph": ["双纸流变复制按钮", "按钮", "复制图标的两页纸张液态融合成对勾、胶囊宽度同步弹簧伸缩的复制钮。", "Copy button where the two document sheets flow into a checkmark while the pill width springs."],
  "morph-loader": ["多态流变完成加载", "加载动画", "加载期间持续在多组几何轮廓间液态流变、就绪后定格为对勾的加载器。", "Loader that continuously morphs across shapes while busy and flows cleanly into a checkmark when done."],
  // Characters (3)
  "pet": ["眼神追随情绪萌宠", "游戏 UI", "仅靠灵动双眼表达多种情绪并实时追随指针移动的品牌微交互小方宠。", "Soft brand companion that expresses moods with its eyes alone while tracking the pointer."],
  "bot": ["多态变形对话助手", "AI 界面组件", "通过外形与表情变化直观传达聆听、思考与回复状态的智能对话助手角色。", "Expressive chat assistant character that shifts shape across listening, thinking, and replying states."],
  "mascot": ["三十余款物象吉祥物", "游戏 UI", "内置 30 余种可眨眼、追随光标并彼此液态流变的咖啡杯与物件吉祥物。", "Over thirty object mascots—from coffee mug to dumbbell—that blink, track pointers, and morph seamlessly."],
  // Controls (5)
  "segmented-picker": ["流变胶囊分段选择", "导航", "选中滑块两侧边缘以不同弹簧频率先后出发、呈现液态拉伸感的分段控件。", "Segmented picker whose active pill stretches like liquid as its leading and trailing edges spring independently."],
  "pill-tabs": ["计数流变药丸标签", "导航", "深色胶囊底座内浅色滑块流态穿梭、并附带实时条目计数的标签页组件。", "Dark pill tab bar with a flowing light thumb and inline badge counts beside each tab."],
  "spring-switch": ["拉伸回弹弹簧开关", "表单", "拨动切换途中滑块沿速度方向弹性拉长并利落落位的物理开关。", "Toggle switch whose knob stretches mid-flight with velocity and settles on a closed-form spring."],
  "spring-button": ["重力压扁弹簧按钮", "按钮", "按下时沉降受压、松手后伴随速度形变回弹的质感物理弹簧按钮。", "Tactile spring button that sinks under touch and rebounds with velocity-sensitive squash."],
  "morph-island": ["药丸展翼灵动岛", "导航", "在同一实体容器内由紧凑药丸液态生长为完整信息面板的灵动岛控件。", "Compact pill that expands seamlessly into a rich panel within the same morphing body."],
  // Text (2)
  "word-cycle": ["稳宽模糊轮换词句", "文字动效", "关键词从柔焦模糊中优雅切换且整句宽度绝不跳动的动态标题组件。", "Rotating headline word emerging out of blur while keeping surrounding sentence width locked."],
  "text-reveal": ["逐字显现无障碍标题", "文字动效", "按字母节奏错落浮现、同时为屏幕阅读器提供完整语义句子的标题动效。", "Letter-by-letter spring headline reveal that preserves the full accessible sentence for screen readers."],
  // Transitions (2)
  "logo-wipe": ["品牌标识转场幕布", "背景/Shader", "以品牌 Logo 放大覆盖全屏、短暂停驻后向上揭幕离场的页面转场动效。", "Full-screen transition wipe where your brand logo expands to cover, holds, and exits upward."],
  "island-toast": ["顶降扩展胶囊轻提示", "卡片", "从顶部化作药丸降落、随消息内容流态展开并优雅收回的通知提示条。", "Notification toast dropping from the top as a pill, expanding for the message, and retracting smoothly."],
  // Splash (3)
  "splash-choice": ["品牌选项互动开屏", "卡片", "多态图形汇聚成品牌标识升起，选择不同选项实时联动图形与标语的开屏。", "Interactive onboarding splash where shapes form the logo and each choice morphs the silhouette and copy."],
  "splash-shapes": ["轮廓聚合品牌开屏", "卡片", "几何图形液态流变为品牌标识并顺势托出标题与行动按钮的启动开屏。", "Product opening where morphing shapes coalesce into your logo before revealing the headline and CTA."],
  "splash-dots": ["星点汇聚标识开屏", "加载动画", "漫天散点沿弹簧轨迹飞向品牌轮廓并饱满填充成完整标识的粒子开屏。", "Scattered dots fly onto your brand logo outline on springs and seamlessly fill into the solid mark."],
  // Data (10)
  "stat-counter": ["滚动数字指标卡", "数据图表", "数字平滑滚向新数值、涨跌徽章箭头同步流变翻转向上的关键指标卡。", "Dashboard KPI counter with rolling digits and a delta badge whose arrow morphs up or down."],
  "spring-bars": ["液态升起弹簧柱图", "数据图表", "柱体如液体般弹簧升起、数值气泡沿指针丝滑滑行的交互式柱状图。", "Bar chart whose columns rise like liquid with a floating value bubble tracking the pointer."],
  "area-morph": ["轮廓流变面积图表", "数据图表", "基于同款 Metamorph 轮廓引擎在多组趋势数据间液态流动的面积图。", "Area chart flowing organically from one dataset to another on the same Metamorph contour engine."],
  "spring-calendar": ["流态选日弹簧日历", "表单", "选中日期光标流态穿梭、切换月份时按来源方向弹性滑入的交互月历。", "Month calendar where selection flows smoothly between days and months slide in directionally."],
  "progress-ring": ["弹簧滚动百分比环", "数据图表", "外环沿闭式弹簧平滑灌注目标进度、中心百分比同步滚动的环形进度表。", "Circular progress ring filling toward its target on a spring with a rolling center percentage."],
  "rank-list": ["弹簧移位排行榜", "数据图表", "数值变化时各行条目以物理弹簧优雅移动至最新名次的动态排行榜。", "Leaderboard whose rows travel smoothly on springs to their updated ranks as figures change."],
  "dashboard": ["全局联动动效仪表盘", "数据图表", "切换时间区间即同步驱动数字滚动、柱图升降、面积流变与榜单重排的全套仪表盘。", "Coordinated analytics dashboard where switching ranges rolls counters, lifts bars, morphs trends, and reorders ranks together."],
  "line-dots": ["波纹涟漪折线点图", "数据图表", "每个数据点各乘独立弹簧、切换数据时沿折线荡起涟漪且气泡滑移的折线图。", "Line chart whose spring-mounted points ripple on updates with a sliding hover readout bubble."],
  "donut-morph": ["弹簧流变环形饼图", "数据图表", "各扇区沿弹簧生长位移、中心总额滚动且图例同步换算占比的环形图。", "Donut chart whose slices grow and glide on springs alongside a rolling total and percentage legend."],
  "dot-grid": ["对角波浪活跃点阵", "数据图表", "每个圆点按活跃等级弹簧缩放、状态切换呈对角波浪扫过的活动点阵图。", "Activity dot matrix whose circles scale on springs with changes sweeping across in a diagonal wave."],
};

function buildFluidUI() {
  const fDir = join(fetchDir, "repos/fluidui");
  const regDir = join(fDir, "registry");
  const regIndexTxt = readFileSync(join(regDir, "index.ts"), "utf8");

  // Parse canonical order & names from registry/index.ts
  const entries = [];
  for (const m of regIndexTxt.matchAll(/slug:\s*"([^"]+)",\s*\n\s*name:\s*"([^"]+)",\s*\n\s*category:\s*"([^"]+)"/g)) {
    entries.push({ slug: m[1], name: m[2], upstreamCat: m[3] });
  }
  if (entries.length !== 32) {
    throw new Error(`Expected 32 Fluid components, found ${entries.length}`);
  }

  // Shared zero-dependency @usefluid/motion engine + brands + demo-context + tokens.css
  const motionSrcDir = join(fDir, "packages/motion/src");
  const sharedFiles = [
    ...readdirSync(motionSrcDir)
      .filter((f) => (f.endsWith(".ts") || f.endsWith(".tsx")) && !f.endsWith(".test.ts"))
      .sort()
      .map((f) => makeFile(`packages/motion/src/${f}`, readFileSync(join(motionSrcDir, f), "utf8"))),
    makeFile("registry/brands.ts", readFileSync(join(regDir, "brands.ts"), "utf8")),
    makeFile("registry/demo-context.tsx", readFileSync(join(regDir, "demo-context.tsx"), "utf8")),
    makeFile("apps/site/app/tokens.css", readFileSync(join(fDir, "apps/site/app/tokens.css"), "utf8")),
  ];

  const out = [];
  for (let idx = 0; idx < entries.length; idx++) {
    const { slug, name, upstreamCat } = entries[idx];
    const meta = FLUID_META[slug];
    if (!meta) throw new Error(`Missing FLUID_META for ${slug}`);
    const [nameZh, category, descZh, descEn] = meta;

    const compDir = join(regDir, slug);
    const files = readdirSync(compDir)
      .filter((f) => !f.endsWith(".test.ts") && !f.endsWith(".test.tsx"))
      .sort()
      .map((f) => makeFile(`registry/${slug}/${f}`, readFileSync(join(compDir, f), "utf8")));

    if (idx === 0) {
      files.push(...sharedFiles);
    }

    const pageUrl = `https://fluidui.willradoux.com/components/${slug}`;
    out.push({
      id: `fluidui-${slug}`,
      name,
      nameZh,
      sourceId: "fluidui",
      sourceName: "Fluid",
      sourceUrl: "https://fluidui.willradoux.com/",
      originalUrl: pageUrl,
      author: "Willian Figueiredo",
      repo: "https://github.com/useFluid/fluidui",
      license: "MIT",
      licenseUrl: "https://github.com/useFluid/fluidui/blob/main/LICENSE",
      copyright: "Copyright (c) 2026 Willian Figueiredo",
      category,
      tags: ["Fluid", "useFluid", "形变", "弹簧", "零依赖", "MIT", upstreamCat.toLowerCase(), slug].filter((v, i, a) => a.indexOf(v) === i),
      description: descZh,
      descriptionEn: descEn,
      kind: "code",
      preview: "code",
      iframeSrc: "",
      reactPreview: "",
      iframeHeight: ["dashboard", "morph-dialog", "menu-morph", "splash-choice", "splash-shapes", "splash-dots", "spring-calendar", "rank-list", "logo-wipe"].includes(slug) ? 480 : 390,
      heavy: false,
      files,
      prompt: "",
      install: `npx @usefluid/cli add ${slug}`,
      notice: [
        "MIT，Copyright (c) 2026 Willian Figueiredo（100% 免费开源，无 Pro 档；完整收录 registry/ 全部 32 个组件与零依赖闭式弹簧/Metamorph 引擎 @usefluid/motion，保留 --fluid-* 主题变量；仓库另含 7 个官方 Agent Skills）。",
        `原页 ${pageUrl}。`,
        "仓库 https://github.com/useFluid/fluidui。",
        "依赖：@usefluid/motion（零第三方依赖）。",
      ].join(""),
    });
  }
  return out;
}

const itemsPath = join(root, "src/data/items.json");
const existing = JSON.parse(readFileSync(itemsPath, "utf8"));
const removeIds = new Set(["threeui", "interior", "fluidui"]);
const base = existing.filter((x) => !removeIds.has(x.sourceId));

const threeuiItems = buildThreeUI();
const interiorItems = buildInterior();
const fluidItems = buildFluidUI();

const next = [...base, ...threeuiItems, ...interiorItems, ...fluidItems];
writeFileSync(itemsPath, JSON.stringify(next, null, 2) + "\n");

console.log(
  `Added Dec-29 MIT sources: threeui=${threeuiItems.length}, interior=${interiorItems.length}, fluidui=${fluidItems.length} (+${threeuiItems.length + interiorItems.length + fluidItems.length}, total=${next.length})`,
);
