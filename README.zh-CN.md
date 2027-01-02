<p align="right"><a href="./README.md">English</a> · <strong>简体中文</strong></p>

# 源集 · 开源 UI 美学档案馆

把许可明确、可以再分发的 **3,493** 个开源 UI 组件、动效引擎与 GPU 着色器（来自 **52** 个独立开源设计源）收在一起：分好类、毫秒级检索、支持实时交互预览，并在每条下完整注明来源与协议。

**线上地址：** <https://deaglepc.github.io/ui-collection/>

第三方代码版权归原作者。完整说明见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) 和 [LICENSES/](./LICENSES/)。

## 核心特性

- **3,363 个实时交互预览（96.3% 覆盖率）** — 涵盖独立 HTML 预览、React 预览、38 套隔离交互舞台（SPEC-01 Hardware、Skins UI、Tween UI、Aura Clash UI、Mose、1st-Pouf、Jelly UI、PlopUI、Monohud、Sakuga VFX、Liqui Design、Wobnimo、ThreeUI Community、interior.dev、Fluid、Gallium、Clackables、Wizardcn、islandcn、Fabric Kit、SynthKit、Peel UI、Liquid Glass UI、SPIMI UI、shadercn、Arc UI、ns-ui、CYBR//UI、Furin、affectUI、Eased UI、Keyframery、asciicn、Republic UI、Mekai UI、Crucible、Cue Kit、VoiceOrbs）以及 200 个 Shaders（WebGPU 原生渲染 + 实时 WebGL 回退）。
- **长列表浏览** — 首屏内置前 24 个条目，滚动时只渲染视口附近的卡片，按可见范围分批启动预览。中英文搜索共用索引。
- **深浅主题** — 拨动开关可切换并记住主题。布局适配手机到宽屏桌面，并响应系统的减少动态效果设置。
- **中英双语** — 首次访问按浏览器首选语言显示，中文环境使用简体中文，其他环境默认英文。手动切换后会记住偏好，组件演示、提示词和示例文件随之切换。详情页可查看和复制原始源码。
- **Studio 工作台与快览** — 全局 `⌘K` / `Ctrl K` 命令面板、卡片悬停快览浮层、详情页桌面/平板/移动视口切换、深幕/网格/浅底画布切换与一键复制代码/提示词。
- **离线 `file://` 可用** — 支持 GitHub Pages 静态托管，也支持构建后直接双击本地 `dist/index.html` 离线浏览。

## 本地运行

需要 **Node.js 22+**。

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # 生成 dist/（同时产出 Pages 拆包版与离线 file:// 单文件版）
npm run verify   # 核验构建后的目录、双语文案、预览路径和原始文件
npm run preview  # 预览生产构建，http://127.0.0.1:4173
```

构建完成后，也可以直接双击根目录的「打开我.html」，或打开 `dist/index.html`。站点使用相对路径（Vite `base: './'`）和 Hash 路由，因此放在 GitHub Pages 的 `/ui-collection/` 子路径下也能正常打开。

`npm run build` 会产出两套脚本：
- **HTTP / GitHub Pages（`dist/assets/app.js`）**：按需拆包，首屏仅内联首批目录，完整目录后台水合，源码按条目从 `dist/payloads/*.json` 惰性加载。
- **离线 `file://`（`dist/assets/app.file.js`）**：单文件经典脚本 + 经典脚本载荷（`dist/assets/payloads/*.js`），无需本地服务器，也不在 `file://` 下发起 `fetch`。

离线版包含完整目录和源码，可运行独立 HTML 演示及内置 React 预览。38 套基于 ES 模块的组件演示需要 HTTP 环境，可用 `npm run preview` 在本地查看。

[验证与性能测试说明](./docs/verification.md)列出了浏览器检查范围和可复现的测试步骤。

## 部署

推送到 `main` 后，GitHub Actions 会执行 `npm ci` 和 `npm run build`，并把 `dist/` 发布到 `gh-pages` 分支（含空的 `.nojekyll`）。

Pages 需要在仓库设置里打开：**Settings → Pages → Build and deployment → Source: Deploy from a branch**，Branch 选 **gh-pages**，目录选 **/ (root)**。

## 收录原则

- 只复制有明确开源许可（MIT 等）的源码，并保留版权与许可声明。
- 付费 / Pro 内容不收录，也不绕过登录或付费墙。
- 许可不清楚、或条款禁止再分发的，只做「仅链接，未确认可再分发」卡片，不复制代码、提示词或截图。
- 宁可少收，不硬凑，每条均提供原页、仓库、作者与许可溯源。

## 目录结构

- `src/data/items.json` — 全部条目（名称、来源、许可、分类、源码、提示词）
- `src/data/sources.json` — 每个来源站的许可、收录与排除说明
- `src/vendor/` — 用于站内预览的第三方源码副本（带许可证头）
- `public/previews/` — 可独立运行的 HTML 预览（Lucian、Radiant、Foundry44、Cue Kit）及双引擎 `shader-stage.html`
- `scripts/` — 目录拆包脚本（`split-catalog.mjs`）与 29 套独立舞台生成脚本
- `LICENSES/` — 各来源的许可全文
- `screenshots/` — 首页、搜索结果、条目详情的截图

新增条目：在 `scripts/lib/build_all.py` 里按同样规则加入，再运行 `python3 scripts/lib/build_all.py` 重新生成数据；或直接编辑 `src/data/items.json`。

## 截图

[中文首页](./screenshots/gallery-zh.png) · [英文首页](./screenshots/gallery-en.png) · [手机布局](./screenshots/gallery-mobile-zh.png) · [交互预览](./screenshots/studio-en.png)
