const adapt = `Integrate this UI element into my project.

1. Check the framework, styling conventions and theme system first.
2. Find the target file and explain where the existing UI is used.
3. Add the component there, replacing the intended element if applicable.
4. Preserve data, props, event handlers, form values and accessibility attributes.
5. Adapt the markup, appearance, timings, easing and delays from the example. Use idiomatic components and state without redesigning it.
6. Map --ux-* tokens to the existing theme variables and check light and dark themes.
7. Scope styles to the component class (.uNNN). Avoid global CSS, global scripts and class name collisions.
8. Use real project content and data. Omit gallery-only demo code and retain the license notice at the top of the new file.
9. Keep the UI functional and the final state visible with prefers-reduced-motion enabled.

List the files changed, any differences in behavior and what you could and could not verify for both themes, mobile widths and keyboard use.

--- Component code (MIT License) ---`;

// Localize our integration notes and prompts, preserving actual commands,
// attribution, package names and embedded source examples.
export function promptInEnglish(item, preview) {
  if (!/\p{Script=Han}/u.test(item.prompt)) return;
  if (item.sourceId === "lucian") {
    if (preview.en) return `${adapt}\n${preview.en}`;
    return "Integrate this MIT-licensed Lucian HTML element into the project. Keep the license comment at the top of the file and replace sample content with real project data.";
  }
  if (item.sourceId === "voiceorbs") {
    return `Integrate this VoiceOrbs component into my voice assistant.

Use the state prop for smooth transitions between idle, connecting, listening, thinking, speaking, error and disabled.

Pass the current volume through levelRef (a React ref from 0 to 1) to avoid re-rendering on audio updates. Use -1 for the built-in animation when volume data is unavailable.

Copy the component and shared lib files into the project. Keep the MIT license and Copyright (c) 2026 Alexis Munoz at the top. Respect prefers-reduced-motion.

Component name: ${item.prompt.split("组件名：").at(-1).trim()}`;
  }
  if (item.sourceId === "libraries") {
    const [install, example] = [item.prompt.match(/npm install [^\n]+/)[0], item.prompt.split("用法：").at(-1).trim()];
    return `Use ${item.id.slice("libraries-".length)} from Libraries.dev. Install it first.\n\n${install}\n\nFollow the official MIT-licensed example without modifying the package internals. Commercial use is allowed. Exclude Pro Studio exports and presets, which are outside the MIT license.\n\nUsage\n\n${example}`;
  }
  throw new Error(`Missing English prompt for ${item.id}`);
}

const notes = {
  cuekit: "The public Cue Kit repository uses the MIT license. Some examples need React, Tailwind, Motion or GSAP.",
  foundry44: "One of nine free MIT components from Foundry44. The preview wrapper was written for this gallery. Pro content and the upstream demo pages are excluded.",
  radiant: "Standalone, dependency-free HTML from the MIT repository. Pro content is excluded.",
  voiceorbs: "The MIT collection includes CSS orbs and GPU variants. The latter require @paper-design/shaders-react.",
  mekai: "Mekai components use Motion, theme.css and the library’s own utilities.",
  lucian: "The 400 HTML examples are licensed under MIT. Keep the original credit and license notice when reusing the source.",
  libraries: "The MIT npm package contains the implementation. This entry includes the usage example. Pro exports, presets and separately licensed models are excluded.",
  ndekoui: "The component uses ndekoui’s design system. Use the official CLI or MCP to install its dependencies. See LICENCE for attribution to prompt-kit where applicable.",
  shaders: "MIT package shaders@4.0.7. The native preview uses the vanilla bundle. A WebGL fallback is available without WebGPU.",
  nsui: "Requires the ns-ui theme, Tailwind v4 and Motion. Three.js dependencies are loaded only for demos that use them.",
  dots: "Source from the published MIT package dots-swarm@0.1.0-alpha.4. Excludes @dots-swarm/pro, Pro shapes and Studio.",
  asciicn: "Includes the original Shadcn Labs (startercn) copyright notice.",
};

export function noticeInEnglish(item) {
  const { notice, sourceId } = item;
  if (!notice || !/\p{Script=Han}/u.test(notice)) return;
  if (item.kind === "link") return "For reference only. Redistribution rights have not been verified. No source, prompts or screenshots have been copied.";
  if (sourceId === "cuekit" && !item.files.length) return "The author has released an MIT-licensed design prompt only. React source is not available yet.";
  if (sourceId === "crucible") {
    const url = notice.match(/https?:\/\/[^。\s]+/)?.[0];
    return `Only free MIT components from the public registry are included. Pro source is excluded.${url ? ` Registry entry: ${url}` : ""}`;
  }
  if (sourceId === "shadercn") {
    const registry = item.install.split(" ").at(-1);
    return "Repository and runtime: MIT, Copyright (c) 2026 Shadcn Labs. " +
      "The shader is ported with permission from @XorDev. Each gpu.ts retains the original attribution and non-commercial use notice. " +
      `Original: ${item.originalUrl}. Repository: ${item.repo}. Registry: ${registry}. ` +
      "The /r/orb.json runtime is included. Requires vgpu, typegpu and unplugin-typegpu to compile 'use gpu' shaders.";
  }
  if (sourceId === "islandcn") {
    const registry = item.install.split(" ").at(-1);
    return `MIT, Copyright (c) 2026 Leo. Original: ${item.originalUrl}. Repository: ${item.repo}. Registry: ${registry}. Includes the zero-dependency spring physics core island-core. The registry also ships islandcn-skill.`;
  }
  if (sourceId === "fabrickit") {
    const registry = item.install.split(" ").at(-1);
    return `MIT, Copyright (c) 2026 Aditya Sur. Original: ${item.originalUrl}. Repository: ${item.repo}. Registry: ${registry}. Includes the required shared Fabric Kit material engines, styles and upstream demo.`;
  }
  if (sourceId === "synthkit") {
    const registry = item.install.split(" ").at(-1);
    return `MIT (code and stylesheets; SynthKit name and logo excluded per README), Copyright (c) 2026 Cory Williams. Original: ${item.originalUrl}. Repository: ${item.repo}. Registry: ${registry}. Includes the shared synthkit core, sounds Web Audio engine and part CSS.`;
  }
  if (sourceId === "gallium") {
    return `MIT, Copyright (c) 2026 The Gallium authors. Original: ${item.originalUrl}. Repository: ${item.repo}. Includes the shared single-context WebGL2 liquid-metal renderer, GalliumProvider and prefixed CSS tokens.`;
  }
  if (sourceId === "clackables") {
    const registry = item.install.split(" ").at(-1);
    return `MIT (143 free components only; paid items excluded), Copyright (c) 2026 Clackables. Original: ${item.originalUrl}. Repository: ${item.repo}. Registry: ${registry}. Includes the shared 8-module Three.js and Web Audio engine.`;
  }
  if (sourceId === "wizardcn") {
    const registry = item.install.split(" ").at(-1);
    return `MIT, Copyright (c) 2026 Eduardo Calvo. Original: ${item.originalUrl}. Repository: ${item.repo}. Registry: ${registry}. Includes the shared Wizardcn tokens, spellwork cores and foundations (embedded Cinzel and Italianno fonts retain their OFL notices).`;
  }
  if (sourceId === "threeui") {
    return `MIT (43 free Community components only; all Pro and Beta items excluded), Copyright (c) 2026 Meng To. Original: ${item.originalUrl}. Repository: ${item.repo}. Per ASSET-LICENSES.md, ThreeUI-authored scene assets and bundled Three.js runtime are MIT and bundled fonts use SIL OFL 1.1.`;
  }
  if (sourceId === "interior") {
    return `MIT (all 63 open-source components; pro.interior.dev excluded), Copyright (c) 2026 ozzy. Original: ${item.originalUrl}. Repository: ${item.repo}. AI MCP: https://www.interior.dev/api/mcp. Dependency: motion.`;
  }
  if (sourceId === "fluidui") {
    return `MIT (100% free open-source, no Pro tier), Copyright (c) 2026 Willian Figueiredo. Original: ${item.originalUrl}. Repository: ${item.repo}. Includes the zero-dependency @usefluid/motion spring and Metamorph SVG contour engine and --fluid-* theme variables (repository also includes 7 official Agent Skills).`;
  }
  if (sourceId === "sakugavfx") {
    const slug = item.id.slice("sakugavfx-".length);
    return `MIT (100% free open-source, no Pro tier), Copyright (c) 2026 Justin Finkelman. Original: ${item.originalUrl}. Repository: ${item.repo}. Standalone zero-dependency single-file Web Component (<sakuga-${slug}>) with tree-shaken core.js and 38 Potrace vector onomatopoeia paths.`;
  }
  if (sourceId === "liquidesign") {
    const registry = item.install.split(" ").at(-1);
    return `MIT (100% free open-source, no Pro tier), Copyright (c) 2026 Fan Li. Original: ${item.originalUrl}. Repository: ${item.repo}. Registry: ${registry}. Uses Base UI and the zero-WebGL @liqui-design/glass refraction kernel (Canvas-baked displacement maps + SVG feDisplacementMap).`;
  }
  if (sourceId === "wobnimo") {
    return `MIT (100% free open-source, no Pro tier), Copyright (c) 2026 Pourya Akhbari. Original: ${item.originalUrl}. Repository: ${item.repo}. Powered by the zero-dependency ~25 KB @wobnimo/engine SDF-to-GLSL WebGL2 raymarching engine with 10 built-in AI Agent states.`;
  }
  if (sourceId === "jellyui") {
    const slug = item.id.slice("jellyui-".length);
    const tag = slug === "toast" ? "jelly-toaster" : `jelly-${slug}`;
    return `MIT (100% free open-source, no Pro tier), Copyright (c) 2026 bmson. Original: ${item.originalUrl}. Repository: ${item.repo}. Zero-dependency soft-body physics Web Component (<${tag}>) bundled with src/core/, src/element/, src/anchor/, and src/theme/.`;
  }
  if (sourceId === "plopui") {
    const registry = item.install.split(" ").at(-1);
    return `MIT (components & tokens, Copyright (c) 2026 Lark Sigmuond Babao) + SIL OFL 1.1 (Sketchpop font); 100% free open-source, no Pro tier. Original: ${item.originalUrl}. Repository: ${item.repo}. Registry: ${registry}. Includes @plop-ui/react source, PlopFilters 3-frame boiling-ink SVG filter, and @plop-ui/tokens.`;
  }
  if (sourceId === "monohud") {
    return `MIT (100% free open-source, no Pro tier), Copyright (c) 2026 Joshua Guo. Original: ${item.originalUrl}. Repository: ${item.repo}. Built on Base UI with shared @monohud/fx (WebGL2 starfield, 3D wireframe scene, distortion, decode, waveform, bleeps), @monohud/css, and @monohud/tokens.`;
  }
  if (notes[sourceId]) return notes[sourceId];
  // The other notices share a provenance template. Keep per-item URLs and dependencies.
  return notice
    .replaceAll("，", ", ").replaceAll("。", ". ").replaceAll("作者 ", "Author: ")
    .replaceAll("原页 ", "Original: ").replaceAll("仓库 ", "Repository: ").replaceAll("许可页 ", "License: ")
    .replaceAll("（源码 ", " (source: ").replaceAll("）", ")").replaceAll("注册表 ", "Registry: ")
    .replaceAll("先安装 ", "First install ").replace(/安装前把 (\S+) 注册为 /g, "Before installing, register $1 at ")
    .replaceAll("上游声明的依赖：", "Dependencies: ")
    .replaceAll("上游无额外第三方依赖", "No additional third-party dependencies")
    .replaceAll("（整包安装可用 /r/liquid-glass.json)", " (full package: /r/liquid-glass.json)")
    .replaceAll("含 WebGL2 折射引擎与上游演示文件", "Includes the WebGL2 refraction engine and upstream demos")
    .replaceAll("条目同时附上上游 demo.tsx 以便直接预览与运行", "Includes the original demo.tsx for a runnable preview")
    .replaceAll("免费组件, 不含 Pro", "Free component. Pro excluded")
    .replaceAll("这是说明文件, 没有实时画布", "Documentation only")
    .replaceAll("Pro（Agent Graph、Checkpoints、Crew、Tree 等)不在这个仓库, 没有收录", "Pro components including Agent Graph, Checkpoints, Crew and Tree are excluded")
    .replaceAll("演示图在本站 public/republic/", "Local demo assets are in public/republic/")
    .replaceAll("实时预览会载入 @cybr/tokens 与 @cybr/effects, 避免缺少设计令牌时画面空白", "The preview loads @cybr/tokens and @cybr/effects for styling")
    .replaceAll("另外依赖 ", "Also requires ").replaceAll("组件预览依赖这份样式；没有它时按钮和面板会失去颜色与描边", "Required for the colors and borders of buttons and panels")
    .replaceAll("源码来自Repository: apps/web/registry/orb, 未改实现", "Original implementation from apps/web/registry/orb")
    .replaceAll("条目里的 demos/ 是上游演示, 用来给出可运行的示例数据", "The demos/ directory contains upstream examples with sample data")
    .replaceAll("上游没有额外 npm 依赖", "No additional npm dependencies")
    .replaceAll(" 与 note-button/", " and note-button/")
    .replaceAll("滑块用到的 bevel-machined 类在Repository: src/index.css, 已随条目附上", "The slider uses bevel-machined from the included src/index.css")
    .replaceAll("该样式表还包含文档站的 lenis 引入, 组件本身不依赖 lenis", "The stylesheet imports lenis for the docs site only")
    .replaceAll("形状与绘制方式在同仓库的 shapes.ts / renders.ts", "See shapes.ts and renders.ts in the same repository")
    .replace(/从 (\S+) 引入, 或复制 /g, "Import from $1 or copy ")
    .trim();
}

// Source files stay byte-for-byte intact. A separate example translates the
// few non-English comments, sample labels and date strings in these demos.
const sampleReplacements = {
  "dots-dot": [["（入口 dots-swarm/dot，也从包根导出）", " (entry point dots-swarm/dot, also exported by the package root)"]],
  "dots-swarm": [["公开仓库 https://github.com/hamza-al/dots-next 当前不可访问。下面是该 MIT 包 README 中的免费核心用法。",
    "The public repository https://github.com/hamza-al/dots-next was unavailable. This example uses the free core from the MIT package README."]],
  "affect-date-picker": [['"9日"', '"9th"']],
  "affect-time-picker": [['"下午3:30", "오후 3:30"', '"PM 3:30", "3:30 PM"'], ['"下午3:30"', '"3:30 PM"']],
  "crucible-rigging": [['label: "日本語"', 'label: "Japanese"']],
  "threeui-elements": [
    ["水", "Water"],
    ["雷", "Lightning"],
    ["炎", "Fire"],
    ["触れてみて", "Touch to interact"],
  ],
  "threeui-gallery-heading": [["毎週の音楽", "Weekly Music"]],
};

export function localizedExamples(item, preview) {
  if (preview?.examples) return preview.examples;
  if (item.sourceId === "sakugavfx") {
    return {
      en: item.files.map((file) => ({
        ...file,
        content: file.content.replaceAll("集中線", "shuchuusen"),
      })),
    };
  }
  const pairs = sampleReplacements[item.id];
  if (!pairs) return;
  return {
    en: item.files.map((file) => ({
      ...file,
      content: pairs.reduce((text, [from, to]) => text.replaceAll(from, to), file.content),
    })),
  };
}
