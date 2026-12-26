/* Fit read-only card demos to the available viewport. Studio keeps its native scroll. */
(function () {
  const params = new URLSearchParams(location.search);
  const lang = params.get("lang") === "en" ? "en" : "zh";
  if (params.has("lang")) document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  const name = location.pathname.split("/").pop();
  if (name === "radiant-navier-stokes.html" && params.get("lang") === "zh") {
    document.querySelector("canvas")?.setAttribute("aria-label", "湍流射流。移动指针或拖动即可搅动流体。");
  }
  if (name.startsWith("radiant-") && params.get("label")) {
    const title = params.get("label");
    document.title = title;
    const label = document.querySelector(".label");
    if (label) label.textContent = title;
  }
  // Keep previously shared links to the original static preview files working.
  if (params.has("lang") && /^(lucian-|foundry-|cue-)/.test(name) && !location.pathname.includes("/previews/localized/")) {
    location.replace("./localized/" + lang + "/" + name + location.search + location.hash);
    return;
  }
  const fit = params.get("fit") === "1";
  const style = document.createElement("style");
  style.textContent = fit
    ? "html,body{box-sizing:border-box;margin:0;width:100%;height:100%;overflow:hidden!important;scrollbar-width:none}html::-webkit-scrollbar,body::-webkit-scrollbar{display:none}body{padding:0!important}"
    : "html{color-scheme:dark}html,body{scrollbar-width:thin;scrollbar-color:#383942 transparent}";
  // Only Radiant's decorative caption duplicates the card title. Other
  // previews use .label for real controls, chart axes and table cells.
  if (fit && name.startsWith("radiant-")) style.textContent += ".label{display:none!important}";
  document.head.appendChild(style);

  const lucian = document.body.classList.contains("ux");
  const foundry = name.startsWith("foundry-");
  // Full-viewport canvases already track resize. Zooming their parents causes
  // GPU reallocations and crops the right/bottom edges.
  if (!lucian && !(fit && foundry)) return;

  const body = document.body;
  const example = lucian ? body.querySelector(".ux") : body.querySelector("[data-f44]");
  if (!example) return;
  const fullScene = example.matches('[data-f44="sticky-header"],[data-f44="image-parallax"]');
  if (fit) {
    style.textContent += "body{display:grid!important;place-items:center;place-content:center;gap:8px}.hint{margin:0}";
    if (fullScene) style.textContent += "body>*:not([data-f44]){display:none!important}.hdr{position:static!important}";
  }

  let frame = 0;
  function apply() {
    frame = 0;
    const width = window.innerWidth;
    const height = window.innerHeight;
    body.style.zoom = "1";
    if (lucian) {
      // scrollHeight alone misses overflow above a centered, oversized child.
      const rect = example.getBoundingClientRect();
      const w = Math.max(rect.width, example.offsetWidth);
      const h = Math.max(rect.height, example.offsetHeight);
      const scale = Math.min(1, (width - (fit ? 16 : 32)) / (w || 1), fit ? (height - 24) / (h || 1) : 1);
      const zoom = Math.max(0.25, scale);
      body.style.zoom = String(zoom);
      if (!fit) body.style.minHeight = Math.floor(height / zoom) + "px";
      return;
    }
    const rect = example.getBoundingClientRect();
    const scale = Math.min(1, (width - 20) / Math.max(rect.width, example.scrollWidth, 1),
      (height - 20) / Math.max(rect.height, body.scrollHeight > height ? body.scrollHeight : 1, 1));
    body.style.zoom = String(Math.max(0.35, scale));
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(apply);
  }
  apply();
  window.addEventListener("resize", schedule);
  document.fonts?.ready.then(schedule);
  if (fit && example.dataset.f44 === "clip-reveal") {
    // The original observer's bottom margin can prevent reveals on short cards.
    requestAnimationFrame(() => {
      example.style.clipPath = "inset(0)";
      if (example.firstElementChild) example.firstElementChild.style.transform = "none";
    });
  }
})();
