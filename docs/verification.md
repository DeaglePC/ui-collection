# Gallery verification

Run `npm run build` followed by `npm run verify`. The second command uses a local Vite module loader and simulated requests. It checks language selection before first paint, template substitutions and option values, catalog hydration and retries, filters, bilingual search, preview paths, inline script parsing, and the contents of the HTTP and offline payloads against `src/data/items.json`. It also renders every bundled React demo in both languages, checks accessible labels and tests the shared thumbnail styles. It does not open a browser.

When changing an upstream demo, keep its original files, prompts and attribution in the payload. Put translated display copy in `scripts/locales/`. The Vite transform in `scripts/preview-locale.ts` works on the isolated stage build. It preserves expressions in translated templates and leaves the original export available. Always test the resulting interactive controls in both languages.

## Browser regression test

Start the production build with `npm run preview` and check that it is serving on port 4173. From the repository root, run the following with Ego Lite and its CLI installed. Use a fresh test page. This test simulates a network outage on that page and restores connectivity, the selected language and the theme.

```sh
ego-browser nodejs <<EOF
const task = await createTaskSpace("Yuanji gallery verification")
const page = task.page("p1")
const { verifyGallery } = await import("file://$PWD/scripts/verify-gallery.mjs")
await verifyGallery(page)
console.log("Gallery verified")
EOF
```

The test uses quick search from deep in the gallery in both languages, loads the next page and goes back. It checks the retention table, light-theme quick view, offline language switching and recovery, all 54 schedule cells, localized Liquid Glass UI, SPIMI UI and shadercn demos, keyboard navigation out of Filters and quick search at 320 × 568 and 844 × 390. After it passes, finish in a separate round.

```sh
ego-browser nodejs <<'EOF'
const task = await useTaskSpace("Yuanji gallery verification")
await task.finish({ keep: [] })
EOF
```

Also check scrollbar dragging by hand at 1440 × 900. Drag the thumb to the end of the first batch, then release it. The loaded count should go from 24 to 48 and stay there. Scroll down again and check that the next batch appears. This catches scroll anchoring that a simulated scroll may miss.

## Reproduce the long-list measurement

Use `npm run preview` for the production build. Open the unfiltered home page at 1440 × 900 CSS pixels and device scale 1, using the default three columns. Wait until the first previews and the Load more button are ready. Keep the tab in the foreground at the top of the page. Run the following in the page console for each revision. It loads the entire catalog, toggles the locale 18 times and leaves the original language selected.

```js
(async () => {
  const frame = () => new Promise(resolve => requestAnimationFrame(resolve))
  const more = () => document.getElementById("load-more")
  if (!more()) throw new Error("Start on a freshly loaded gallery")
  let clicks = 0
  while (more() && clicks < 110) {
    more().click()
    clicks++
    await frame()
  }
  if (more()) throw new Error("Catalog still loading")
  await frame()
  await frame()
  const nodes = document.querySelectorAll("*").length
  const cards = document.querySelectorAll("[data-item-card]").length
  const ms = []
  for (let i = 0; i < 18; i++) {
    await frame()
    const toggle = document.querySelector(
      'header [data-lang-toggle],header button[aria-label*="语言"],header button[aria-label*="language" i]'
    )
    const t = performance.now()
    toggle.click()
    await Promise.resolve()
    void document.body.offsetHeight
    ms.push(performance.now() - t)
  }
  ms.sort((a, b) => a - b)
  return { clicks, nodes, cards, medianMs: (ms[8] + ms[9]) / 2, ms }
})()
```

The forced layout measures the main document's synchronous update and layout after a language change. It excludes iframe navigation, asynchronous preview rendering, and final paint. The 95 programmatic clicks prepare the test. Use the same viewport, hardware and browser for both builds. For the measurements below, Ego Lite ran the loop in two batches of nine switches on the same page to stay within its evaluation timeout. The table reports the median of all 18 samples.

| Local production build, Ego Lite | Baseline `bdc54ae` | Updated |
| --- | ---: | ---: |
| Entries loaded | 2,303 | 2,303 |
| Main document elements | 63,448 | 405 |
| Mounted cards at the top of the page | 2,303 | 9 |
| Median click to main-document layout, 18 switches | 642.75 ms | 3.70 ms |
| HTTP entry JS, uncompressed | 134,640 bytes | 114,991 bytes |
| Main CSS, uncompressed | 71,926 bytes | 79,359 bytes |
| Full catalog JSON, uncompressed | 707,115 bytes | 708,829 bytes |

The roughly 174× speedup applies only to main-document updates with all 2,303 entries loaded. The HTTP entry size excludes asynchronous chunks. The first 24 entries use 15,696 bytes of JSON before bundling.

In a separate test with six gallery iframes, wait for each frame's `is-ready` class and matching `contentDocument.documentElement.lang`, then wait one animation frame. Six consecutive switches on the updated build took a median of 89.6 ms to reach that state (79.2–118 ms). This includes the visible preview navigations. The previous build did not switch every embedded preview, so it has no equivalent completion time.

For a first-paint check, alternate between the two local preview servers for eight visits each at the same viewport size with Chinese selected. Keep the browser cache enabled, vary the page query on each visit and wait for `performance.getEntriesByName("first-contentful-paint")[0]`. Median first contentful paint was 116 ms before and 92 ms after. These local samples do not measure cold starts, network latency or performance across all devices.

## Bilingual preview checks

The HTTP catalog contains 1,428 module demos, 702 standalone previews and 43 bundled React previews. Check each in English and Simplified Chinese. For an embedded document, wait for load, the stage root when applicable, and two animation frames. Check the document language, visible text, title, placeholder text, input values, image alternatives and accessible names. Check for error boundaries and missing content. For React previews, open each detail page and check its preview and title in both languages.

The initial-state scan checks for unexpected Chinese, Japanese or Korean text in English and Korean in Chinese. Include invalid display values such as `undefined`, `NaN` and `[object Object]` in the failure count. Check the set of item and language pairs against the catalog so that duplicates cannot hide skipped cases. This scan cannot judge translation quality or reach every interaction. Check state changes separately, especially forms, menus, validation, dates and live announcements. Language selectors may show other languages. Technical identifiers, brands and original files can retain their original spelling. Changing language reloads an embedded demo with localized initial state, so temporary edits inside a demo may reset.

## Manual checks

- At small and large screen widths, check the title, tabs, filters, keyboard shortcuts and both themes. Type continuously, including Chinese input method composition. Test backspace, clear, and a search with no results.
- Load multiple pages, open a component far down the list, then go back. Check the same card, scroll position, filter selections and column count. Try Tab across a row boundary.
- Open quick search and quick view. Use the arrow keys and Escape. Verify focus returns to the control that opened the dialog. Try the featured carousel and replay.
- In a detail page, change the viewport and backdrop. Toggle language while the demo is active. Verify the preview, labels, instructions and copy actions, including the explicit original-file option. Native language names in language pickers, author names, license notices and raw source may retain their original wording.
- Compare HTTP with `dist/index.html` opened directly. The disk build supports standalone HTML and bundled React previews. Module stages display an HTTP hint, with the source still accessible.
