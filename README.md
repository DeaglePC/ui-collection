<p align="right"><strong>English</strong> · <a href="./README.zh-CN.md">简体中文</a></p>

# Yuanji (源集) · Open-Source UI Archive

A curated archive of **3,493** license-verified, redistributable open-source UI components, motion primitives, and GPU shaders from **52** independent libraries — categorized, searchable in milliseconds, live-previewable, and fully attributed to their original creators.

**Live Demo:** <https://deaglepc.github.io/ui-collection/>

Third-party code copyright belongs to the respective authors. See [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) and [LICENSES/](./LICENSES/) for full license texts and attribution details.

## Highlights

- **3,363 Live Previews (96.3% coverage)** — Standalone HTML previews, React previews, 38 isolated interactive component stages (SPEC-01 Hardware, Skins UI, Tween UI, Aura Clash UI, Mose, 1st-Pouf, Jelly UI, PlopUI, Monohud, Sakuga VFX, Liqui Design, Wobnimo, ThreeUI Community, interior.dev, Fluid, Gallium, Clackables, Wizardcn, islandcn, Fabric Kit, SynthKit, Peel UI, Liquid Glass UI, SPIMI UI, shadercn, Arc UI, ns-ui, CYBR//UI, Furin, affectUI, Eased UI, Keyframery, asciicn, Republic UI, Mekai UI, Crucible, Cue Kit, VoiceOrbs), and 200 Shaders with WebGPU + instant WebGL fallback.
- **Responsive gallery** — The first 24 entries are bundled with the page. Scrolling through a large result set keeps only nearby rows mounted. A shared scheduler starts visible previews, and search reuses a bilingual index.
- **Light and dark themes** — The tactile switch remembers your preference. The gallery works from compact phone widths to widescreen desktops and respects reduced motion.
- **English and Simplified Chinese** — On the first visit the browser's primary language selects Chinese or defaults to English. The header switch updates the gallery, embedded demos, prompts, and example files. You can still view and copy the upstream source.
- **Studio Inspector & Quick Peek** — Global `⌘K` / `Ctrl K` Command Palette, hover Quick Peek modal, and an interactive Studio detail page with Desktop / Tablet / Mobile viewport switching, backdrop switching, replay controls, and one-click code & prompt copying.
- **Offline `file://` Support** — Works both on static hosts (GitHub Pages) and directly from disk via `dist/index.html` without needing a local server.

## Local Development

Requires **Node.js 22+**.

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # Builds dist/ (GitHub Pages + offline file:// bundle)
npm run verify   # Verify the built catalog, translations, preview routes and source files
npm run preview  # Preview production build at http://127.0.0.1:4173
```

After running `npm run build`, you can also open `dist/index.html` (or double-click `打开我.html`) directly in your browser. The app uses relative paths (`base: './'`) and Hash routing so it works cleanly under subpaths such as `/ui-collection/`.

`npm run build` outputs two runtime bundles:
- **HTTP / GitHub Pages (`dist/assets/app.js`)**: Code-split ES modules with a tiny initial slice and background catalog hydration; per-item source payloads load on demand from `dist/payloads/*.json`.
- **Offline `file://` (`dist/assets/app.file.js`)**: Single classic script with inline compact catalog and classic-script payloads (`dist/assets/payloads/*.js`), avoiding ES module / `fetch` restrictions on local files.

The offline build includes all catalog entries, source files, standalone HTML demos and bundled React previews. The 38 ES module stages require HTTP. Run `npm run preview` to use them locally.

See [verification and performance measurements](./docs/verification.md) for browser checks, test scope and a repeatable benchmark.

## Deployment

Pushing to `main` triggers GitHub Actions to run `npm ci` and `npm run build`, publishing `dist/` (including `.nojekyll`) to the `gh-pages` branch.

Enable Pages in repository settings: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, Branch: **gh-pages**, Folder: **/ (root)**.

## Curation Policy

- **Explicit open-source licenses only**: Source code is copied only when an explicit redistributable license (such as MIT) is confirmed, with original copyright and license headers preserved.
- **No paid / Pro content**: Paid tiers, Pro libraries, and login/paywall-gated content are excluded.
- **Link-only when unverified**: Libraries with unclear or non-redistributable terms are listed strictly as *Link Only* cards — no source code, prompts, or screenshots are mirrored.
- **Full provenance**: Every item links directly to its original page, repository, author, and license.

## Project Structure

- `src/data/items.json` — Master dataset of all exhibits (metadata, source files, prompts)
- `src/data/sources.json` — Per-source license audit, inclusion, and exclusion notes
- `src/vendor/` — Vendored third-party component sources for in-app React previews (with license headers)
- `public/previews/` — Standalone HTML previews (Lucian, Radiant, Foundry44, Cue Kit) & dual-engine WebGPU/WebGL `shader-stage.html`
- `scripts/` — Build-time catalog splitter (`split-catalog.mjs`) and isolated stage generators (`generate-stages.mjs`, `generate-extra-stages.mjs`, `generate-three-stages.mjs`, `generate-dec27-stages.mjs`, `generate-dec28-stages.mjs`, `generate-dec29-stages.mjs`, `generate-dec30-stages.mjs`, `generate-nsui.mjs`, `generate-cybr.mjs`)
- `LICENSES/` — Full license texts for every included source
- `screenshots/` — Archive screenshots

To add new exhibits, add them following the same rules in `scripts/lib/build_all.py` and run `python3 scripts/lib/build_all.py`, or edit `src/data/items.json` directly.

## Screenshots

[English gallery](./screenshots/gallery-en.png) · [Chinese gallery](./screenshots/gallery-zh.png) · [Phone layout](./screenshots/gallery-mobile-zh.png) · [Interactive studio](./screenshots/studio-en.png)
