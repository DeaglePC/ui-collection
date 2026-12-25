/* Card previews pass ?fit=1. Fit cleanly without scrollbars or clipped/blank scroll-reveal traps. */
(function () {
  var sp = new URLSearchParams(location.search);
  var fit = sp.get("fit") === "1";
  var isEn = sp.get("lang") === "en";
  if (isEn) {
    document.documentElement.lang = "en";
    var EN_HINTS = {
      "进入画面后数字会翻滚到位。": "Numbers roll into place on view.",
      "把指针放在标题上试试。": "Hover over the title to scramble.",
      "向下滚动页面看视差效果。": "Scroll to preview parallax motion.",
    };
    var translateHints = function () {
      var nodes = document.querySelectorAll("p, .hint");
      for (var i = 0; i < nodes.length; i++) {
        var t = (nodes[i].textContent || "").trim();
        if (EN_HINTS[t]) nodes[i].textContent = EN_HINTS[t];
      }
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", translateHints);
    else translateHints();
  }
  var css = document.createElement("style");
  css.textContent = fit
    ? "html{color-scheme:dark;background:#060709}html,body{margin:0;width:100%;height:100%;overflow:hidden!important;scrollbar-width:none!important;-ms-overflow-style:none!important}body{box-sizing:border-box;padding:10px 14px!important;place-content:center}html::-webkit-scrollbar,body::-webkit-scrollbar{width:0!important;height:0!important;display:none!important}"
    : "html{color-scheme:dark}html,body{scrollbar-width:thin;scrollbar-color:#2a2d36 transparent}html::-webkit-scrollbar,body::-webkit-scrollbar{width:8px;height:8px}html::-webkit-scrollbar-thumb,body::-webkit-scrollbar-thumb{background:#2a2d36;border-radius:99px}html::-webkit-scrollbar-track,body::-webkit-scrollbar-track{background:transparent}";
  document.documentElement.appendChild(css);
  if (!fit) return;

  var MIN_ZOOM = 0.55;

  function focusNode() {
    return (
      document.querySelector("[data-f44], canvas, .scene, .hero, .btn-3d") ||
      document.body.firstElementChild
    );
  }

  function apply() {
    var doc = document.documentElement;
    var body = document.body;
    if (!body) return;
    body.style.zoom = "1";
    doc.style.overflow = "visible";
    body.style.overflow = "visible";
    var vw = window.innerWidth || 1;
    var vh = window.innerHeight || 1;
    var sw = Math.max(body.scrollWidth, doc.scrollWidth, 1);
    var sh = Math.max(body.scrollHeight, doc.scrollHeight, 1);
    var scale = Math.min(1, vw / sw, vh / sh);
    doc.style.overflow = "hidden";
    body.style.overflow = "hidden";
    if (scale >= MIN_ZOOM) {
      body.style.zoom = String(scale);
      doc.scrollTop = 0;
      body.scrollTop = 0;
      return;
    }
    body.style.zoom = String(MIN_ZOOM);
    var node = focusNode();
    if (!node) return;
    var top = 0;
    var el = node;
    while (el && el !== body) {
      top += el.offsetTop || 0;
      el = el.offsetParent;
    }
    var target = Math.max(0, top - Math.max(0, vh / MIN_ZOOM - (node.offsetHeight || 0)) / 2);
    doc.scrollTop = target;
    body.scrollTop = target;
  }

  function ensureRevealed() {
    // Foundry44 clip-reveal / line-reveal use -15% bottom rootMargin which can stall in short card iframes
    var clip = document.querySelector('[data-f44="clip-reveal"]');
    if (clip && clip.style.clipPath && clip.style.clipPath.indexOf("100%") !== -1) {
      clip.style.transition = "clip-path 800ms cubic-bezier(0.23, 1, 0.32, 1)";
      clip.style.clipPath = "inset(0 0 0 0)";
      var media = clip.firstElementChild;
      if (media && media.style) {
        media.style.transition = "transform 800ms cubic-bezier(0.23, 1, 0.32, 1)";
        media.style.transform = "none";
      }
    }
  }

  function kick() {
    apply();
    requestAnimationFrame(apply);
    setTimeout(ensureRevealed, 220);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", kick);
  else kick();
  window.addEventListener("load", kick);
  window.addEventListener("resize", apply);
})();
