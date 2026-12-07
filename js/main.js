(function () {
  "use strict";
  var S = window.SITE || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var byId = {};
  (S.playables || []).forEach(function (p) { byId[p.slug] = p; });

  /* Contacto */
  var wa = function (msg) { return "https://wa.me/" + (S.whatsapp || "") + "?text=" + encodeURIComponent(msg); };
  var mail = function (subject, body) { return "mailto:" + (S.email || "") + "?subject=" + encodeURIComponent(subject) + (body ? "&body=" + encodeURIComponent(body) : ""); };
  var M = S.marca || "Lanzate";
  var BRIEF = S.brief || ("Hola! Quiero cotizar con " + M + ".\n\nMarca:\nQué necesito (email / landing / ads):\nPlataforma (Salesforce Marketing Cloud, HubSpot, Braze, Google Studio, otra):\nCantidad de piezas e idiomas:\nFecha de entrega:");
  $$("[data-wa-link]").forEach(function (a) { a.href = wa("Hola! Quiero consultar por " + M + "."); a.target = "_blank"; a.rel = "noopener noreferrer"; });
  $$("[data-wa-portfolio]").forEach(function (a) { a.href = wa("Hola! Me interesa " + M + ". ¿Me pasan acceso al portfolio de trabajos para marcas?\n\nNombre:\nEmpresa / agencia:"); a.target = "_blank"; a.rel = "noopener noreferrer"; });
  $$("[data-wa-brief]").forEach(function (a) { a.href = wa(BRIEF); a.target = "_blank"; a.rel = "noopener noreferrer"; });
  $$("[data-mail-link]").forEach(function (a) { a.href = mail("Consulta " + M); });
  $$("[data-mail-brief]").forEach(function (a) { a.href = mail("Brief para " + M, BRIEF); });
  $$("[data-mail-text]").forEach(function (el) { el.textContent = S.email || ""; });
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Header y menú */
  var header = $("[data-header]");
  if (!header) return;
  var waFloat = $(".wa-float");
  var onScroll = function () {
    var y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 40);
    if (waFloat) waFloat.classList.toggle("is-visible", y > window.innerHeight * 0.8);
  };
  var scrollQueued = false;
  window.addEventListener("scroll", function () {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(function () { scrollQueued = false; onScroll(); });
  }, { passive: true });
  onScroll();
  var nav = $("[data-nav]"), toggle = $("[data-nav-toggle]");
  var navMq = window.matchMedia("(max-width: 1080px)");
  var syncNav = function () {
    if (!nav) return;
    if (navMq.matches && !nav.classList.contains("is-open")) nav.setAttribute("inert", "");
    else nav.removeAttribute("inert");
  };
  var setNav = function (open) {
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    toggle.innerHTML = open ? '<i class="bi bi-x-lg" aria-hidden="true"></i>' : '<i class="bi bi-list" aria-hidden="true"></i>';
    syncNav();
    if (open) {
      var first = nav.querySelector("a");
      if (first) first.focus();
    }
  };
  syncNav();
  if (navMq.addEventListener) navMq.addEventListener("change", syncNav);
  if (toggle) toggle.addEventListener("click", function () { setNav(!nav.classList.contains("is-open")); });
  if (nav) $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setNav(false); }); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { setNav(false); toggle.focus(); }
  });

  /* Playables */
  var grid = $("[data-playables]");
  var filtersEl = $("[data-playable-filters]");
  var cardHTML = function (p) {
    return '<button type="button" class="pl-card reveal" data-play="' + esc(p.slug) + '" data-cat="' + esc(p.cat || "") + '" aria-label="Jugar el playable de ' + esc(p.marca) + '">' +
      '<span class="pl-shot"><img src="img/playables/' + esc(p.slug) + '.webp" alt="" width="540" height="960" loading="lazy" decoding="async"></span>' +
      '<span class="pl-info"><strong>' + esc(p.marca) + '</strong>' +
      '<span class="pl-meta"><span class="tag">' + esc(p.mecanica) + '</span></span></span></button>';
  };
  if (grid) {
    var np = (S.playables || []).length; if (np < 5) grid.classList.add("playables-few"); else if (np === 6) grid.classList.add("playables-six");
    grid.innerHTML = (S.playables || []).map(cardHTML).join("");
    if (filtersEl) {
      var cats = [];
      (S.playables || []).forEach(function (p) { if (p.cat && cats.indexOf(p.cat) < 0) cats.push(p.cat); });
      var count = function (c) { return (S.playables || []).filter(function (p) { return !c || p.cat === c; }).length; };
      filtersEl.innerHTML = [""].concat(cats).map(function (c) {
        return '<button type="button" class="pl-filter" data-cat="' + esc(c) + '" aria-pressed="' + (c ? "false" : "true") + '">' + (c ? esc(c) : "Todos") + ' <span>' + count(c) + '</span></button>';
      }).join("");
      filtersEl.addEventListener("click", function (e) {
        var b = e.target.closest(".pl-filter"); if (!b) return;
        var c = b.dataset.cat;
        $$(".pl-filter", filtersEl).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        var i = 0;
        $$(".pl-card", grid).forEach(function (card) {
          var show = !c || card.dataset.cat === c;
          card.hidden = !show;
          if (show) { card.classList.remove("is-filtered"); void card.offsetWidth; card.style.setProperty("--d", (i++ % 12) * 40 + "ms"); card.classList.add("is-filtered"); }
        });
      });
    }
  }


  var dlg = $("[data-player]");
  var frame = $("[data-player-frame]");
  var loading = $("[data-player-loading]");
  var screen = $(".player-screen");
  var current = null;
  var playerOpener = null;
  var fit = function () {
    if (!screen) return;
    var w = screen.clientWidth, h = screen.clientHeight;
    var s = Math.min(w / 360, h / 640);
    frame.style.width = (w / s) + "px";
    frame.style.height = (h / s) + "px";
    frame.style.transform = "scale(" + s + ")";
  };
  var srcFor = function (slug) { var p = byId[slug]; return (p && p.src) || "ads/playables/" + slug + "/index.html"; };
  var openPlayer = function (slug) {
    var p = byId[slug];
    if (!p || !dlg) return;
    current = slug;
    playerOpener = document.activeElement;
    $("[data-player-tag]").textContent = p.mecanica;
    $("[data-player-title]").textContent = p.marca + " · " + p.titulo;
    frame.title = "Playable de " + p.marca + ": " + p.titulo;
    $("[data-player-open]").href = srcFor(slug);
    loading.classList.remove("is-hidden");
    frame.src = srcFor(slug);
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    document.body.classList.add("player-open");
    requestAnimationFrame(fit);
  };
  var closePlayer = function () {
    frame.src = "about:blank";
    frame.title = "Playable";
    current = null;
    document.body.classList.remove("player-open");
    if (dlg.open && typeof dlg.close === "function") dlg.close(); else dlg.removeAttribute("open");
    if (playerOpener && typeof playerOpener.focus === "function") playerOpener.focus();
    playerOpener = null;
  };
  if (frame) {
    frame.addEventListener("load", function () { if (current) setTimeout(function () { loading.classList.add("is-hidden"); }, 250); });
    window.addEventListener("resize", function () { if (current) fit(); });
    $("[data-player-close]").addEventListener("click", closePlayer);
    $("[data-player-restart]").addEventListener("click", function () { if (current) { loading.classList.remove("is-hidden"); frame.src = srcFor(current) + "?r=" + Date.now(); } });
    dlg.addEventListener("close", function () { if (current) closePlayer(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.classList.contains("player-inner")) closePlayer(); });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-play]");
    if (b) { e.preventDefault(); openPlayer(b.getAttribute("data-play")); }
  });

  /* Display: modos (animados / estáticos / email), pestañas por campaña y versiones */
  var tabs = $("[data-display-tabs]");
  var vers = $("[data-display-versions]");
  var stage = $("[data-display-stage]");
  var modesEl = $("[data-display-modes]");
  var replay = $("[data-display-replay]");
  var MODES = [
    { id: "anim", label: "Animados", list: S.display || [] },
    { id: "static", label: "Estáticos", list: S.statics || [] },
    { id: "email", label: "Email y CRM", list: S.emails || [] }
  ].filter(function (m) { return m.list.length; });
  var mode = MODES[0], cur = null;
  var innerW = function () {
    var cs = getComputedStyle(stage);
    var pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    var view = (window.visualViewport && window.visualViewport.width) || document.documentElement.clientWidth;
    return Math.max(120, Math.min(stage.clientWidth - pad, view - 40 - pad));
  };
  var scaleBanners = function () {
    var maxW = innerW();
    $$(".banner-box", stage).forEach(function (box) {
      var w = +box.dataset.w, h = +box.dataset.h;
      var s = Math.min(1, maxW / w);
      if (!isFinite(s) || s <= 0) s = 1;
      box.style.width = Math.round(w * s) + "px";
      box.style.height = Math.round(h * s) + "px";
      var el = box.firstElementChild;
      if (!el) return;
      el.style.width = "100%";
      el.style.height = "100%";
      el.style.transform = "none";
      el.removeAttribute("width");
      el.removeAttribute("height");
    });
  };
  var frameBox = function (src, w, h, title, scroll) {
    return '<div class="banner-box" data-w="' + w + '" data-h="' + h + '"><iframe src="' + esc(src) + '" title="' + esc(title) + '" loading="lazy"' + (scroll ? ' class="is-scroll"' : "") + '></iframe></div>';
  };
  var renderItems = function (c) {
    if (mode.id === "static") {
      stage.innerHTML = c.items.map(function (it) {
        var wh = it.size.split("x");
        return '<figure class="banner"><div class="banner-box is-img" data-w="' + wh[0] + '" data-h="' + wh[1] + '"><img src="' + esc(it.src) + '" alt="' + esc(c.marca + " " + it.label + " " + it.size) + '" width="' + wh[0] + '" height="' + wh[1] + '" loading="lazy"></div><small>' + esc(it.label) + " · " + esc(it.size) + '</small></figure>';
      }).join("");
    } else {
      stage.innerHTML = c.items.map(function (it) {
        if (it.type === "html") return '<figure class="banner">' + frameBox(it.src, it.w, it.h, c.marca + " " + it.label, true) + '<small>' + esc(it.label) + '</small></figure>';
        return '<figure class="banner banner-mail"><img src="' + esc(it.src) + '" alt="' + esc(c.marca + " " + it.label) + '" loading="lazy"><small>' + esc(it.label) + '</small></figure>';
      }).join("");
    }
    scaleBanners();
  };
  var renderVersion = function (ci, vi) {
    var c = mode.list[ci]; if (!c) return;
    cur = [ci, vi];
    if (!c.versiones) { renderItems(c); return; }
    var v = c.versiones[vi]; if (!v) return;
    $$(".display-ver", vers).forEach(function (b, j) { b.setAttribute("aria-pressed", String(j === vi)); });
    var order = v.sizes.slice().sort(function (a, b) { return (+b.split("x")[1]) - (+a.split("x")[1]); });
    stage.innerHTML = order.map(function (s) {
      var wh = s.split("x");
      var src = v.url ? v.url.replace("{s}", s) : "ads/display/" + v.slug + "/" + s + "/index.html";
      return '<figure class="banner">' + frameBox(src, wh[0], wh[1], c.marca + " " + v.nombre + " " + s) + '<small>' + esc(s) + '</small></figure>';
    }).join("");
    scaleBanners();
  };
  var renderCampaign = function (ci) {
    var c = mode.list[ci]; if (!c) return;
    $$(".display-tab", tabs).forEach(function (t, j) { t.setAttribute("aria-selected", String(j === ci)); t.tabIndex = j === ci ? 0 : -1; });
    stage.setAttribute("aria-labelledby", "display-tab-" + ci);
    vers.innerHTML = '<span class="display-info">' + (c.cliente ? esc(c.cliente) + " · " : "") + esc(c.anio || "") + '</span>' +
      (c.versiones && c.versiones.length > 1 ? c.versiones.map(function (v, j) { return '<button type="button" class="display-ver" data-v="' + j + '">' + esc(v.nombre) + '</button>'; }).join("") : "");
    if (replay) replay.parentNode.hidden = mode.id !== "anim";
    renderVersion(ci, 0);
  };
  var renderMode = function (mi) {
    mode = MODES[mi];
    if (modesEl) $$(".display-mode", modesEl).forEach(function (b, j) { b.setAttribute("aria-pressed", String(j === mi)); });
    tabs.innerHTML = mode.list.map(function (c, i) {
      return '<button type="button" class="display-tab" role="tab" id="display-tab-' + i + '" aria-controls="display-stage" aria-selected="' + (i === 0 ? "true" : "false") + '" tabindex="' + (i === 0 ? "0" : "-1") + '" data-i="' + i + '">' + esc(c.marca) + '</button>';
    }).join("");
    renderCampaign(0);
  };
  if (tabs && stage && MODES.length) {
    if (modesEl && MODES.length > 1) {
      modesEl.innerHTML = MODES.map(function (m, i) { return '<button type="button" class="display-mode" data-m="' + i + '">' + esc(m.label) + '</button>'; }).join("");
      modesEl.addEventListener("click", function (e) { var b = e.target.closest(".display-mode"); if (b) renderMode(+b.dataset.m); });
    }
    tabs.addEventListener("click", function (e) { var t = e.target.closest(".display-tab"); if (t) renderCampaign(+t.dataset.i); });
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
    vers.addEventListener("click", function (e) { var b = e.target.closest(".display-ver"); if (b && cur) renderVersion(cur[0], +b.dataset.v); });
    if (replay) replay.addEventListener("click", function () { if (cur) renderVersion(cur[0], cur[1]); });
    window.addEventListener("resize", scaleBanners);
    if (window.visualViewport) window.visualViewport.addEventListener("resize", scaleBanners);
    var dio = "IntersectionObserver" in window ? new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { renderMode(0); dio.disconnect(); }
    }, { rootMargin: "300px" }) : null;
    if (dio) dio.observe(stage); else renderMode(0);
  }

  /* Planes */
  var plans = $("[data-plans]");
  if (plans) {
    plans.innerHTML = (S.planes || []).map(function (p) {
      var price = p.desde ? '<strong>USD ' + Number(p.desde).toLocaleString("es-AR") + '</strong><span>desde · ' + esc(p.unidad) + '</span>' : '<strong>A cotizar</strong><span>' + esc(p.unidad) + '</span>';
      return '<article class="plan reveal' + (p.destacado ? " is-featured" : "") + '">' +
        (p.destacado ? '<span class="plan-badge"><i class="bi bi-star-fill"></i> El favorito de las marcas</span>' : "") +
        '<div class="plan-head"><h3>' + esc(p.nombre) + '</h3>' + (p.destacado ? '<span class="plan-chip">Playable</span>' : "") + '</div>' +
        '<p class="plan-for">' + esc(p.para) + '</p>' +
        '<div class="plan-price">' + price + '</div>' +
        '<a class="btn ' + (p.destacado ? "btn-primary" : "btn-dark") + ' btn-block" href="' + wa("Hola! Quiero cotizar el plan " + p.nombre + " de " + M + ".\n\n" + BRIEF.split("\n\n")[1]) + '" target="_blank" rel="noopener noreferrer">Cotizar ' + esc(p.nombre) + ' <i class="bi bi-arrow-right" aria-hidden="true"></i></a>' +
        '<p class="plan-delivery"><i class="bi bi-lightning-charge-fill"></i> ' + esc(p.entrega) + '</p>' +
        '<ul class="plan-list">' + p.incluye.map(function (x) { return '<li><i class="bi bi-check-lg" aria-hidden="true"></i>' + esc(x) + '</li>'; }).join("") + '</ul></article>';
    }).join("");
  }

  /* Aparición al scrollear */
  var reveals = $$(".reveal");
  reveals.forEach(function (el) {
    var k = el.parentElement;
    var i = Array.prototype.indexOf.call(k.children, el);
    el.style.setProperty("--i", i % 4);
  });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }
})();
