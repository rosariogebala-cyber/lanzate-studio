(function () {
  "use strict";
  var S = window.SITE || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  /* LinkedIn, Instagram y portfolio */
  $$("[data-li-link]").forEach(function (a) {
    if (S.linkedin) { a.href = S.linkedin; a.target = "_blank"; a.rel = "noopener noreferrer"; }
    else { a.setAttribute("aria-disabled", "true"); a.tabIndex = -1; a.addEventListener("click", function (e) { e.preventDefault(); }); }
  });
  $$("[data-ig-link]").forEach(function (a) {
    if (S.instagram) { a.href = S.instagram; a.target = "_blank"; a.rel = "noopener noreferrer"; }
    else { a.href = "instagram/index.html"; }
  });
  var pl = $("[data-portfolio-link]");
  if (pl && S.portfolioUrl) { pl.href = S.portfolioUrl; pl.hidden = false; }

  /* ---------- Vista previa de emails ---------- */
  var tabs = $("[data-mail-tabs]"), frame = $("[data-mail-frame]"), client = $("[data-mail-client]");
  var device = "desktop", dark = false, cur = 0;
  var fit = function () {
    try {
      var doc = frame.contentDocument; if (!doc || !doc.body) return;
      frame.style.height = "0px";
      frame.style.height = doc.documentElement.scrollHeight + "px";
    } catch (e) {}
  };
  var applyDark = function () {
    try { frame.contentDocument.documentElement.classList.toggle("dark", dark); } catch (e) {}
    client.classList.toggle("is-dark", dark);
  };
  var load = function (i) {
    var m = (S.emails || [])[i]; if (!m) return;
    cur = i;
    $$(".display-tab", tabs).forEach(function (t, j) { t.setAttribute("aria-selected", String(j === i)); t.tabIndex = j === i ? 0 : -1; });
    var panel = $("#mail-preview");
    if (panel) panel.setAttribute("aria-labelledby", "mail-tab-" + i);
    frame.title = "Vista previa: " + m.marca + ", " + m.tipo;
    $("[data-mail-from]").textContent = m.marca;
    $("[data-mail-av]").textContent = m.marca.charAt(0);
    $("[data-mail-subject]").textContent = m.asunto;
    $("[data-mail-pre]").textContent = m.preheader;
    client.classList.add("is-loading");
    frame.src = "emails/" + m.slug + ".html";
  };
  if (tabs && frame) {
    tabs.innerHTML = (S.emails || []).map(function (m, i) {
      return '<button type="button" class="display-tab" role="tab" id="mail-tab-' + i + '" aria-controls="mail-preview" aria-selected="' + (i === 0 ? "true" : "false") + '" tabindex="' + (i === 0 ? "0" : "-1") + '" data-i="' + i + '">' + esc(m.marca) + ' <small>· ' + esc(m.tipo) + '</small></button>';
    }).join("");
    tabs.addEventListener("click", function (e) { var t = e.target.closest(".display-tab"); if (t) load(+t.dataset.i); });
    tabs.addEventListener("keydown", function (e) {
      var list = $$("[role=tab]", tabs);
      var i = list.indexOf(document.activeElement);
      if (i < 0) return;
      var next = e.key === "ArrowRight" || e.key === "ArrowDown" ? list[(i + 1) % list.length]
        : e.key === "ArrowLeft" || e.key === "ArrowUp" ? list[(i - 1 + list.length) % list.length]
        : e.key === "Home" ? list[0] : e.key === "End" ? list[list.length - 1] : null;
      if (!next) return;
      e.preventDefault();
      next.click();
      next.focus();
    });
    frame.addEventListener("load", function () {
      applyDark(); fit();
      setTimeout(fit, 200); setTimeout(fit, 800);
      client.classList.remove("is-loading");
    });
    $("[data-mail-device]").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      device = b.dataset.device;
      $$("button", this).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      client.classList.toggle("is-mobile", device === "mobile");
      setTimeout(fit, 60); setTimeout(fit, 450);
    });
    window.addEventListener("resize", fit);
    var io = "IntersectionObserver" in window ? new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { load(0); io.disconnect(); }
    }, { rootMargin: "400px" }) : null;
    if (io) io.observe(client); else load(0);
  }

  /* ---------- Comparador diseño / código ---------- */
  var box = $("[data-compare-box]");
  if (box) {
    var range = $("[data-compare-range]"), design = $("[data-compare-design]"), handle = $("[data-compare-handle]"), code = $(".compare-code", box);
    var setPos = function (v) {
      design.style.clipPath = "inset(0 " + (100 - v) + "% 0 0)";
      handle.style.left = v + "%";
    };
    var scaleCode = function () {
      var w = box.clientWidth, s = w / 1280;
      code.style.transform = "scale(" + s + ")";
      box.style.height = (820 * s) + "px";
    };
    range.addEventListener("input", function () { setPos(+range.value); });
    window.addEventListener("resize", scaleCode);
    scaleCode(); setPos(50);
    /* pequeña animación de entrada para que se entienda que se puede arrastrar */
    var hinted = false;
    var hio = "IntersectionObserver" in window ? new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting || hinted) return; hinted = true; hio.disconnect();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      var t0 = performance.now();
      (function step(t) {
        var p = Math.min(1, (t - t0) / 1600), v = 50 + Math.sin(p * Math.PI * 2) * 22 * (1 - p);
        range.value = v; setPos(v);
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    }, { threshold: .5 }) : null;
    if (hio) hio.observe(box);
  }

  /* ---------- Landing en vivo por dispositivo ---------- */
  var stage = $("[data-live-stage]"), lf = $("[data-live-frame]");
  if (stage && lf) {
    var lw = 1280;
    var scaleLive = function () {
      var pad = lw < 500 ? 16 : 28;
      var avail = Math.max(160, stage.clientWidth - pad * 2), s = Math.min(1, avail / lw), h = lw >= 1000 ? 720 : 760;
      lf.style.width = lw + "px"; lf.style.height = h + "px"; lf.style.top = pad + "px";
      lf.style.transform = "scale(" + s + ")";
      stage.style.height = (h * s + pad * 2) + "px";
    };
    $("[data-live-device]").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      lw = +b.dataset.w;
      $$("button", this).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      stage.classList.toggle("is-phone", lw < 500);
      stage.classList.toggle("is-tablet", lw >= 500 && lw < 1000);
      scaleLive();
    });
    window.addEventListener("resize", scaleLive);
    scaleLive();
  }
})();
