/* Guarda visitas y pedidos en un JSON privado de GitHub. El token no sale del servidor. */

var https = require("https");

var REPO = process.env.STATS_REPO || "";
var TOKEN = process.env.STATS_TOKEN || "";
var PATH = "stats.json";
var CANALES = ["whatsapp-brief", "mail-brief", "whatsapp", "mail", "acceso"];

function empty() {
  return { dias: {} };
}

function request(method, path, body) {
  return new Promise(function (resolve, reject) {
    var data = body ? JSON.stringify(body) : null;
    var req = https.request({
      hostname: "api.github.com",
      path: path,
      method: method,
      headers: {
        Authorization: "Bearer " + TOKEN,
        Accept: "application/vnd.github+json",
        "User-Agent": "lanzate-studio",
        "Content-Type": "application/json",
        "Content-Length": data ? Buffer.byteLength(data) : 0
      }
    }, function (res) {
      var chunks = [];
      res.on("data", function (c) { chunks.push(c); });
      res.on("end", function () {
        var text = Buffer.concat(chunks).toString("utf8");
        var json = null;
        try { json = text ? JSON.parse(text) : null; } catch (e) { json = null; }
        resolve({ status: res.statusCode, json: json });
      });
    });
    req.on("error", reject);
    if (data) req.write(data);
    req.end();
  });
}

function ready() {
  return Boolean(REPO && TOKEN);
}

function read() {
  return request("GET", "/repos/" + REPO + "/contents/" + PATH).then(function (res) {
    if (res.status === 404) return { sha: null, data: empty() };
    if (res.status !== 200 || !res.json || !res.json.content) {
      throw new Error("No se pudo leer el registro (" + res.status + ")");
    }
    var data = JSON.parse(Buffer.from(res.json.content, "base64").toString("utf8"));
    if (!data.dias) data.dias = {};
    return { sha: res.json.sha, data: data };
  });
}

function write(data, sha) {
  var body = {
    message: "Actualizar estadísticas de Lanzate Studio",
    content: Buffer.from(JSON.stringify(data)).toString("base64")
  };
  if (sha) body.sha = sha;
  return request("PUT", "/repos/" + REPO + "/contents/" + PATH, body).then(function (res) {
    return res.status === 200 || res.status === 201;
  });
}

function trim(data) {
  var keys = Object.keys(data.dias).sort();
  while (keys.length > 90) {
    delete data.dias[keys.shift()];
  }
}

function update(mutator) {
  var attempt = 0;
  function once() {
    return read().then(function (cur) {
      mutator(cur.data);
      trim(cur.data);
      return write(cur.data, cur.sha).then(function (ok) {
        if (ok) return;
        if (attempt++ < 3) return once();
        throw new Error("No se pudo guardar el registro");
      });
    });
  }
  return once();
}

function dayKey(date) {
  return date.toISOString().slice(0, 10);
}

function add(tipo, id, canal) {
  var dia = dayKey(new Date());
  return update(function (data) {
    var row = data.dias[dia] || { visitas: [], pedidos: {} };
    if (tipo === "visita") {
      if (row.visitas.indexOf(id) < 0) row.visitas.push(id);
    } else if (CANALES.indexOf(canal) >= 0) {
      row.pedidos[canal] = (row.pedidos[canal] || 0) + 1;
    }
    data.dias[dia] = row;
  });
}

function inRange(dia, days) {
  var end = new Date();
  var start = new Date(end.getTime() - (days - 1) * 86400000);
  return dia >= dayKey(start) && dia <= dayKey(end);
}

function pedidoTotal(pedidos) {
  return (pedidos["whatsapp-brief"] || 0) + (pedidos["mail-brief"] || 0);
}

function summary() {
  return read().then(function (cur) {
    var dias = cur.data.dias;
    var keys = Object.keys(dias).sort();
    function count(days) {
      var people = {};
      var pedidos = 0;
      var canales = { "whatsapp-brief": 0, "mail-brief": 0, whatsapp: 0, mail: 0, acceso: 0 };
      keys.forEach(function (dia) {
        if (!inRange(dia, days)) return;
        (dias[dia].visitas || []).forEach(function (id) { people[id] = 1; });
        var p = dias[dia].pedidos || {};
        CANALES.forEach(function (c) { canales[c] += p[c] || 0; });
        pedidos += pedidoTotal(p);
      });
      return { unicos: Object.keys(people).length, pedidos: pedidos, canales: canales };
    }
    var serie = [];
    for (var i = 13; i >= 0; i--) {
      var dia = dayKey(new Date(Date.now() - i * 86400000));
      var row = dias[dia] || { visitas: [], pedidos: {} };
      serie.push({
        dia: dia,
        unicos: (row.visitas || []).length,
        pedidos: pedidoTotal(row.pedidos || {})
      });
    }
    return { hoy: count(1), dias7: count(7), dias30: count(30), serie: serie };
  });
}

module.exports = { ready: ready, add: add, summary: summary, CANALES: CANALES };
