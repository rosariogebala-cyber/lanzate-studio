/* Cuenta una visita única por día y cada pedido de cotización. No bloquea el clic. */
(function () {
  var S = window.SITE || {};
  if (!S.statsUrl) return;
  var idKey = "lz-studio-id";
  var dayKey = "lz-studio-day";
  var id = "";
  try { id = localStorage.getItem(idKey) || ""; } catch (e) { return; }
  if (!/^[a-z0-9]{8,80}$/i.test(id)) {
    id = Math.random().toString(36).slice(2) + Date.now().toString(36);
    try { localStorage.setItem(idKey, id); } catch (e) { return; }
  }
  function send(tipo, canal) {
    var body = JSON.stringify({ id: id, tipo: tipo, canal: canal || "" });
    try {
      if (navigator.sendBeacon) navigator.sendBeacon(S.statsUrl, new Blob([body], { type: "text/plain;charset=UTF-8" }));
      else fetch(S.statsUrl, { method: "POST", body: body, mode: "no-cors", keepalive: true });
    } catch (e) {}
  }
  var hoy = new Date().toISOString().slice(0, 10);
  try {
    if (localStorage.getItem(dayKey) !== hoy) {
      send("visita");
      localStorage.setItem(dayKey, hoy);
    }
  } catch (e) {}
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-wa-brief], [data-mail-brief], [data-wa-link], [data-mail-link], [data-wa-portfolio]");
    if (!a) return;
    var canal = a.hasAttribute("data-wa-brief") ? "whatsapp-brief"
      : a.hasAttribute("data-mail-brief") ? "mail-brief"
      : a.hasAttribute("data-wa-portfolio") ? "acceso"
      : a.hasAttribute("data-mail-link") ? "mail"
      : "whatsapp";
    send("pedido", canal);
  });
})();
