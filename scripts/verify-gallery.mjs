import assert from "node:assert/strict";

// Run on a fresh Ego Lite page against the local production build. See docs/verification.md.
export async function verifyGallery(page, base = "http://127.0.0.1:4173/") {
  let visit = 0;
  const wait = (fn, arg) => page.waitForFunction(fn, arg, { timeout: 6000 });
  const visible = selector => wait(s => !!document.querySelector(s), selector);
  const viewport = (width, height) => page.cdp("Emulation.setDeviceMetricsOverride", {
    width, height, deviceScaleFactor: 1, mobile: false,
  });
  async function open(route, selector) {
    await page.goto(base + "?gallery-check=" + ++visit + "#/" + route);
    await visible(selector);
    await page.snapshot();
  }
  async function click(selector) {
    await page.snapshot();
    await page.click("loc=css:" + selector);
  }
  async function language(lang) {
    if (await page.evaluate(() => document.documentElement.lang) === lang) return;
    await click("header [data-lang-toggle]");
    await wait(l => document.documentElement.lang === l, lang);
  }
  const theme = async dark => {
    if (await page.evaluate(() => document.querySelector(".tactile-switch").classList.contains("is-dark")) === dark) return;
    await click(".tactile-switch button:" + (dark ? "last-child" : "first-of-type"));
    await visible(".tactile-switch.is-" + (dark ? "dark" : "light"));
  };
  const frameReady = () => wait(() => {
    const iframe = document.querySelector("iframe.is-ready");
    return iframe?.contentDocument?.documentElement.lang === document.documentElement.lang;
  });
  async function nextPage(expected) {
    await page.evaluate(() => {
      const bottom = document.querySelector("#load-more").getBoundingClientRect().top + scrollY;
      window.scrollTo({ top: bottom - innerHeight - 240, behavior: "instant" });
    });
    await wait(n => +document.querySelector("[data-loaded]").dataset.loaded >= n, expected);
    const loaded = await page.evaluate(async () => {
      for (let n = 0; n < 4; n++) await new Promise(resolve => requestAnimationFrame(resolve));
      return +document.querySelector("[data-loaded]").dataset.loaded;
    });
    assert.equal(loaded, expected, "An intersection must append only one page");
  }

  await viewport(1280, 800);
  await open("", "#load-more");
  const original = await page.evaluate(() => ({
    lang: document.documentElement.lang, dark: document.querySelector(".tactile-switch").classList.contains("is-dark"),
  }));
  try {
    for (const [lang, label] of [["zh-CN", "按钮"], ["en", "Buttons"]]) {
      await language(lang);
      for (let length = 48; length <= 144; length += 24) await nextPage(length);
      await page.evaluate(() => window.scrollTo({ top: 10120, behavior: "instant" }));
      await wait(() => +document.querySelector("[data-item-card]").getAttribute("aria-posinset") > 48);
      await click("header .quick-search");
      await visible(".palette-shortcuts");
      await click('.palette-shortcuts button:text-is("' + label + '")');
      await visible('.active-filters + [data-loaded="24"] [aria-posinset="1"]');
      assert.equal(await page.evaluate(() => window.scrollY), 0);
      await nextPage(48);
      await page.evaluate(() => history.back());
      await wait(() => document.querySelector('[data-loaded="144"]') && window.scrollY === 10120);
      await open("", "#load-more");
    }

    await open("?q=lucian-161", "iframe.is-ready");
    await frameReady();
    const cells = await page.evaluate(() => {
      const doc = document.querySelector("iframe").contentDocument;
      const mid = el => el.getBoundingClientRect().top + el.getBoundingClientRect().height / 2;
      return [...doc.querySelectorAll(".cohort .label")].filter(el => el.offsetWidth).map(date =>
        [...doc.querySelectorAll(".cohort button")].filter(cell => Math.abs(mid(cell) - mid(date)) < 3).length);
    });
    assert.deepEqual(cells, [5, 4, 3, 2], "Check the retention table's dates and week columns");

    await theme(false);
    await open("?src=libraries", "[data-item-card=libraries-border-beam] .card-peek");
    await click("[data-item-card=libraries-border-beam] .card-peek");
    await visible(".peek-body [data-preview-live=react] .text-lg");
    const heading = await page.evaluate(() => {
      const style = getComputedStyle(document.querySelector(".peek-body [data-preview-live=react] .text-lg"));
      return [style.fontSize, style.color, style.marginTop];
    });
    assert.deepEqual(heading, ["18px", "rgb(246, 247, 249)", "0px"], "Keep the dark demo independent of the light dialog");

    await open("item/lucian-001", ".studio iframe.is-ready");
    await frameReady();
    await page.cdp("Network.enable");
    const network = offline => page.cdp("Network.emulateNetworkConditions", {
      offline, latency: 0, downloadThroughput: -1, uploadThroughput: -1,
    });
    try {
      await page.cdp("Network.setCacheDisabled", { cacheDisabled: true });
      await network(true);
      await language("zh-CN");
      await visible(".studio .preview-error button");
    } finally {
      await network(false);
      await page.cdp("Network.setCacheDisabled", { cacheDisabled: false });
      await page.cdp("Network.disable");
    }
    await frameReady();

    await open("item/nsui-schedule-ascii-freebusy", ".studio iframe.is-ready");
    for (const lang of ["zh-CN", "en"]) {
      await language(lang);
      await frameReady();
      await wait(() => document.querySelector("iframe").contentDocument?.querySelector("[data-cell-r]"));
      const cells = await page.evaluate(() => {
        const doc = document.querySelector("iframe").contentDocument;
        return [...doc.querySelectorAll("[data-cell-r]")].map(cell => cell.getAttribute("aria-label"));
      });
      assert.equal(cells.length, 54);
      assert.ok(cells.every(label => label && !/undefined|NaN/.test(label)), "Every time slot needs an accessible status");
      assert.ok(cells.some(label => label.includes(lang === "en" ? "outside working hours" : "非工作时间")));
    }

    // The translated captions must leave option IDs and animation states intact.
    for (const [slug, selector, zh, en] of [
      ["liquidglass-tabs", "[data-glass-host]", "本周", "Distance this week"],
      ["spimi-chat-thread", "#root > *", "我可以把组件", "Can I copy a component"],
      ["shadercn-orb-01", ".orb-controls", "正在思考", "thinking"],
    ]) {
      await open("item/" + slug, ".studio iframe.is-ready");
      for (const lang of ["zh-CN", "en"]) {
        await language(lang);
        await frameReady();
        await wait(({ selector, text }) => {
          const doc = document.querySelector("iframe")?.contentDocument;
          return doc?.querySelector(selector) && doc.body.textContent.includes(text);
        }, { selector, text: lang === "en" ? en : zh });
        if (slug === "shadercn-orb-01") {
          await page.evaluate(() => document.querySelector("iframe").contentDocument.querySelectorAll(".orb-btn")[1].click());
          await wait(() => document.querySelector("iframe").contentDocument.querySelectorAll(".orb-btn")[1].getAttribute("aria-pressed") === "true");
        }
      }
    }

    await viewport(390, 844);
    await open("", "#load-more");
    await language("en");
    await click(".filters-trigger");
    await visible(".source-options");
    await page.snapshot();
    await page.focus("loc=css:.source-options button:last-child");
    await page.keyboard.press("Tab");
    await wait(() => !document.querySelector(".filter-menu") && document.activeElement.matches(".card-link"));
    await viewport(320, 568);
    await click("header .quick-search");
    await visible(".search-dialog[open]");
    for (const [width, height] of [[320, 568], [844, 390]]) {
      await viewport(width, height);
      await wait(() => {
        const dialog = document.querySelector(".search-dialog");
        const input = dialog.querySelector("input");
        const ctx = document.createElement("canvas").getContext("2d");
        ctx.font = getComputedStyle(input, "::placeholder").font;
        return dialog.scrollHeight <= dialog.clientHeight + 1 && dialog.getBoundingClientRect().bottom <= innerHeight
          && ctx.measureText(input.placeholder).width <= input.clientWidth;
      });
    }
  } finally {
    await page.cdp("Emulation.clearDeviceMetricsOverride");
    await open("", "header [data-lang-toggle]");
    await language(original.lang);
    await theme(original.dark);
  }
}
