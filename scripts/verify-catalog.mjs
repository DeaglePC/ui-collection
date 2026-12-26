import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { Script } from "node:vm";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

// Exercise the same TS catalog, search, localization and loading code as the app.
// The test never starts a listening server or uses the network.
const read = (path) => readFileSync(path, "utf8");
const json = (path) => JSON.parse(read(path));
const full = json("dist/catalog.json");
const original = new Map(json("src/data/items.json").map(item => [item.id, item]));
const sourceNotes = json("src/data/sources.en.json");
const cjk = /[\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}]/u;

// Test the production bootstrap before React or a network request can run.
const boot = new Script(read("dist/index.html").match(/<script>\s*([\s\S]+?)<\/script>/)[1]);
for (const [languages, saved, expected] of [
  [["zh-Hans", "en"], null, "zh"],
  [["en-US", "zh-CN"], null, "en"],
  [["fr-FR"], null, "en"],
  [["zh-CN"], "en", "en"],
  [["en-GB"], "zh", "zh"],
  [["zh-TW"], "invalid", "zh"],
  [["zh-CN"], "blocked", "zh"],
]) {
  const root = { dataset: {}, style: {} };
  boot.runInNewContext({
    document: { documentElement: root },
    navigator: { languages },
    localStorage: { getItem(key) {
      if (saved === "blocked") throw new Error("Storage unavailable");
      return key === "yuanji-lang" ? saved : null;
    } },
  });
  assert.equal(root.dataset.lang, expected);
  assert.equal(root.lang, expected === "zh" ? "zh-CN" : "en");
}

// Table dates, chart axes and call names all use .label. Only the duplicate
// caption in a Radiant thumbnail may be hidden by the shared fit script.
const fit = new Script(read("dist/previews/_fit.js"));
for (const name of ["lucian-141", "lucian-161", "lucian-167", "radiant-aurora-curtain"]) {
  let css = "";
  fit.runInNewContext({
    URLSearchParams,
    location: { pathname: "/previews/" + name + ".html", search: "?fit=1" },
    document: {
      createElement: () => ({}),
      head: { appendChild: (style) => { css = style.textContent; } },
      body: { classList: { contains: () => false } },
    },
  });
  assert.equal(/\.label\s*\{[^}]*display:\s*none/.test(css), name.startsWith("radiant-"), name);
}

// A constant controlled prop paired with an empty callback makes a demo look
// functional but prevents mouse and keyboard input from changing its value.
for (const [mount, locked] of [
  ["switch-solder-bead", /\b(?:checked|ratio)\s*[:=]/],
  ["stepper-ratchet", /\bvalue\s*[:=]/],
  ["slider-range-shear", /\bvalue\s*[:=]/],
  ["specie-clip", /\brefundFrac\s*[:=]/],
  ["tag-input-pull", /\bvalue\s*[:=]/],
  ["tag-input-backspace", /\b(?:value|validate)\s*[:=]/],
]) {
  assert.doesNotMatch(read("nsui-src/mounts/" + mount + ".tsx"), locked, mount);
}

const vite = await createServer({
  configFile: false,
  resolve: { alias: { "@": resolve("src") } },
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
  appType: "custom",
});
const fetch = globalThis.fetch;
try {
  // A translated label must not translate an option value or change the
  // number of evaluations inside a template. Test the actual Vite transform.
  const { previewLocale } = await vite.ssrLoadModule("/scripts/preview-locale.ts");
  const demo = [
    'let counter = 0;',
    'const record = { value: "Save", label: "Save", title: `Page ${++counter}`, id: "No results" };',
    'const summary = `${counter} filter${counter === 1 ? "" : "s"}`;',
    'const DEFAULT_TABS = ["Home"];',
    'const isHome = key => key === "Home";',
    '[record.value, record.label, record.title, summary, counter, record.id, DEFAULT_TABS[0], isHome("Home")]',
  ].join("\n");
  const transformed = previewLocale().transform(demo, "test-src/sample.tsx").code;
  const sample = new Script(transformed.slice(transformed.indexOf("\n") + 1));
  assert.deepEqual([...sample.runInNewContext({ __stageEnglish: true })], ["Save", "Save", "Page 1", "1 filter", 1, "No results", "Home", true]);
  assert.deepEqual([...sample.runInNewContext({ __stageEnglish: false })], ["Save", "保存", "第 1 页", "1 个筛选条件", 1, "No results", "首页", true]);
  const live = [
    'const input = "React", n = 2, setLive = text => text;',
    'const kind = n === 1 ? "row" : "rows";',
    '[kind, setLive(`Added ${input}`), setLive(`${n} ${n === 1 ? "row" : "rows"} loaded`)]',
  ].join("\n");
  const messages = previewLocale().transform(live, "test-src/announcer.tsx").code;
  const speech = new Script(messages.slice(messages.indexOf("\n") + 1));
  assert.deepEqual([...speech.runInNewContext({ __stageEnglish: true })], ["rows", "Added React", "2 rows loaded"]);
  assert.deepEqual([...speech.runInNewContext({ __stageEnglish: false })], ["rows", "已添加 React", "已加载 2 行"]);
  const nested = [
    'const key = "Show password", n = 3;',
    'const defaultLabels = { showPassword: "Show password" };',
    'function getLabel() { return `Avg ${n}`; }',
    'const profile = { id: "Show password", label: `${n ? "Increase" : "Decrease"} ${n}` };',
    '[key, profile.id, defaultLabels.showPassword, getLabel(), profile.label]',
  ].join("\n");
  const labels = previewLocale().transform(nested, "test-src/nested.tsx").code;
  const rendered = new Script(labels.slice(labels.indexOf("\n") + 1));
  assert.deepEqual([...rendered.runInNewContext({ __stageEnglish: true })], ["Show password", "Show password", "Show password", "Avg 3", "Increase 3"]);
  assert.deepEqual([...rendered.runInNewContext({ __stageEnglish: false })], ["Show password", "Show password", "显示密码", "均值 3", "增加 3"]);
  const schedule = [
    'const STATUS_WORD = { free: "free", busy: "busy", out: "outside working hours" };',
    'const day = ["free", "busy"];',
    'function cell(i) { const status = day[i] ?? "out"; return [status, STATUS_WORD[status]]; }',
    '[0, 1, 2].flatMap(cell)',
  ].join("\n");
  const slots = previewLocale().transform(schedule, "test-src/schedule-ascii-freebusy.tsx").code;
  const day = new Script(slots.slice(slots.indexOf("\n") + 1));
  assert.deepEqual([...day.runInNewContext({ __stageEnglish: false })], ["free", "空闲", "busy", "忙碌", "out", "非工作时间"]);
  assert.deepEqual([...day.runInNewContext({ __stageEnglish: true })], ["free", "free", "busy", "busy", "out", "outside working hours"]);
  const cell = [
    'let calls = 0;',
    'const c = { getValue() { calls++; return "Paid"; } };',
    'const key = "Paid";',
    '[key, `${c.getValue()}`, calls]',
  ].join("\n");
  const invoice = previewLocale().transform(cell, "test-src/table-demo.tsx").code;
  const status = new Script(invoice.slice(invoice.indexOf("\n") + 1));
  assert.deepEqual([...status.runInNewContext({ __stageEnglish: false })], ["Paid", "已付款", 1]);
  assert.deepEqual([...status.runInNewContext({ __stageEnglish: true })], ["Paid", "Paid", 1]);

  const load = (path) => vite.ssrLoadModule("/src/" + path + ".ts");
  const catalog = await load("data/catalog");
  const { filterItems, hasLiveVisual } = await load("lib/search");
  const { previewUrl } = await load("lib/preview-url");
  const { itemTitle, itemDescription, categoryLabel, licenseFullLabel, filterDisplayTags, authorName, sourceRepository, setLang } = await load("lib/i18n");
  const { loadItemSource } = await load("data/load-source");

  const initial = catalog.getCatalogItems();
  assert.deepEqual(json("src/data/generated/meta-initial.json").rows, full.rows.slice(0, initial.length));
  assert.ok(initial.length <= 24, "Keep the HTTP bootstrap small");
  const search = (items, text) => filterItems(items, text, "", "", "");
  const firstResults = search(initial, "button");
  let calls = 0;
  globalThis.fetch = async (url) => {
    assert.equal(url, "./catalog.json");
    calls++;
    return { ok: calls > 1, json: async () => full };
  };
  await Promise.all([catalog.ensureFullCatalog(), catalog.ensureFullCatalog()]);
  assert.equal(calls, 1);
  assert.equal(catalog.isFullCatalogLoaded(), false);
  assert.equal(catalog.getCatalogItems(), initial, "First page survives a failed fetch");
  const items = await catalog.ensureFullCatalog();
  assert.equal(calls, 2);
  assert.equal(items.length, original.size);
  assert.equal(new Set(items.map(i => i.id)).size, items.length);
  initial.forEach((item, i) => assert.equal(items[i], item));
  assert.ok(search(items, "button").length > firstResults.length);
  assert.equal(search(items, " Button "), search(items, "button"));
  assert.equal(filterItems(items, "", "", "", "", "live").length, full.stats.liveCount);
  assert.equal(filterItems(items, "", "", "", "", "code").length, full.stats.codeCount);
  assert.equal(search(items, "玻璃").some(x => x.id === "lucian-001"), true);
  assert.equal(search(items, "glass button").some(x => x.id === "lucian-001"), true);
  for (const source of catalog.sourceOptions) {
    assert.equal(filterItems(items, "", "", source.id, "").length, source.count);
  }
  for (const source of json("src/data/sources.json")) {
    const repo = sourceRepository(source.repo, "en");
    if (repo.href) assert.match(repo.href, /^https:\/\/[^（）\s]+$/, source.id);
    assert.equal(sourceNotes[source.id]?.length, 3, source.id);
    assert.doesNotMatch([
      source.name, source.url, authorName(source.author, "en"), repo.href, repo.note,
      licenseFullLabel(source.license, "en"), ...sourceNotes[source.id],
    ].join(" "), cjk, source.id);
  }
  for (const cat of catalog.categories) {
    assert.equal(filterItems(items, "", cat, "", "").length, full.stats.categoryCounts[cat]);
  }

  // Render the actual bundled demos, including nested controls and their
  // accessible names. Animation and input transitions require a browser.
  const demos = items.filter(item => item.preview === "react");
  const groups = new Map();
  for (const { reactPreview: id } of demos) {
    const group = id.split("-")[0];
    if (!groups.has(group)) {
      const module = await vite.ssrLoadModule("/src/previews/" + group + ".tsx");
      groups.set(group, module[group + "Previews"]);
    }
    const Demo = groups.get(group)[id];
    assert.equal(typeof Demo, "function", id);
    for (const lang of ["en", "zh"]) {
      setLang(lang);
      const html = renderToStaticMarkup(createElement(Demo));
      const labels = [...html.matchAll(/ (?:aria-label|aria-valuetext|placeholder|alt|title)="([^"]+)"/g)].map(match => match[1]);
      const visible = html.replace(/<style\b[^>]*>[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ");
      const text = [visible, ...labels].join(" ");
      assert.doesNotMatch(text, lang === "en" ? cjk : /[A-Za-z]{3,}/, id + " " + lang);
      if (id === "crucible-quota") assert.match(text, lang === "zh" ? /系统.*工具.*消息.*剩余/ : /System.*Tools.*Messages.*Free/);
      if (id === "crucible-sluice") assert.ok(labels.includes(lang === "zh" ? "发送消息" : "Send message"));
      if (id === "mekai-xp-bar") assert.match(text, lang === "zh" ? /升至 2 级/ : /to level 2/i);
    }
  }

  let localized = 0;
  for (const item of items) {
    const { id } = item;
    const raw = original.get(id);
    assert.ok(raw, id);
    assert.equal(catalog.itemById(id), item);
    assert.match(itemTitle(item, "zh").primary, /\p{Script=Han}/u, id);
    assert.doesNotMatch(item.nameZh, /[a-z]{3,}\p{Script=Han}|\p{Script=Han}[a-z]{3,}/u, id);
    assert.match(itemDescription(item, "zh"), /\p{Script=Han}/u, id);
    if (item.sourceId === "lucian") {
      assert.doesNotMatch(itemDescription(item, "zh"), /可在预览中操作并查看 HTML 源码/, id);
    }
    assert.ok(item.name && item.descriptionEn?.trim(), "Missing English copy for " + id);
    const payload = json("dist/payloads/" + id + ".json");
    const english = [
      itemTitle(item, "en").primary, itemDescription(item, "en"), categoryLabel(item.category, "en"),
      ...filterDisplayTags(item.tags, "en"), licenseFullLabel(item.license, "en"), authorName(item.author, "en"),
      payload.noticeEn ?? payload.notice, payload.promptEn ?? payload.prompt, payload.hintEn,
    ];
    assert.doesNotMatch(english.join("\n"), cjk, id);
    // Check that the raw copy option and offline build have not lost upstream content.
    assert.deepEqual(payload.files, raw.files ?? [], id);
    assert.equal(payload.prompt, raw.prompt || "", id);
    assert.equal(payload.notice, raw.notice || "", id);
    assert.equal(payload.originalUrl, raw.originalUrl || "", id);
    assert.equal(item.fileCount, payload.files.length, id);
    assert.ok(read("dist/assets/payloads/" + id + ".js").endsWith("=" + JSON.stringify(payload) + ";\n"), id);
    // The language-picker demo contains translations for the languages a visitor can choose.
    if (id !== "lucian-267") {
      for (const file of payload.examples?.en ?? payload.files) assert.doesNotMatch(file.content, cjk, id);
      assert.doesNotMatch(payload.promptZh ?? payload.prompt, /\p{Script=Hangul}/u, id);
    }
    if (item.kind === "link") assert.ok(!hasLiveVisual(item) && !item.fileCount, id);
    if (!hasLiveVisual(item) || item.preview === "react") continue;
    if (item.sourceId === "radiant") {
      const path = "dist" + new URL(previewUrl(item, "en", true), "http://localhost/").pathname;
      const card = read(path);
      assert.match(card, /__cardClock/, path);
      for (const [, js] of card.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Script(js, { filename: path });
      assert.doesNotMatch(read("dist/" + item.iframeSrc), /__cardClock/, "Keep standalone demos native");
    }
    for (const lang of ["zh", "en"]) {
      const url = new URL(previewUrl(item, lang), "http://localhost/");
      const path = "dist" + url.pathname;
      assert.ok(existsSync(path), path);
      assert.equal(url.searchParams.get("lang"), lang);
      if (item.stagePage) assert.equal(url.searchParams.get("name"), item.stageSlug);
      if (!path.includes("/localized/")) continue;
      const html = read(path);
      assert.ok(html.includes('lang="' + (lang === "en" ? "en" : "zh-CN") + '"'), path);
      if (lang === "zh" && item.sourceId === "cuekit") {
        assert.match(html, /启动|文字 <input|发送反馈|掉进兔子洞/, path);
      }
      if (id !== "lucian-267") assert.doesNotMatch(html, lang === "en" ? cjk : /\p{Script=Hangul}/u, path);
      for (const [, js] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Script(js, { filename: path });
      localized++;
    }
  }

  calls = 0;
  globalThis.fetch = async url => {
    calls++;
    return { ok: calls > 1, json: async () => json("dist/" + url) };
  };
  const id = initial[0].id;
  await Promise.all([loadItemSource(id), loadItemSource(id)]);
  assert.equal(calls, 1, "Coalesce in-flight payload requests");
  assert.equal((await loadItemSource(id)).files.length, initial[0].fileCount);
  await loadItemSource(id);
  await loadItemSource("../invalid");
  assert.equal(calls, 2, "Retry failures, cache successes and reject invalid IDs");
  console.log(`Verified ${items.length} entries, ${full.stats.liveCount} preview routes, ${demos.length} React demos in both languages, ${localized} localized pages and all source payloads.`);
} finally {
  globalThis.fetch = fetch;
  await vite.close();
}
