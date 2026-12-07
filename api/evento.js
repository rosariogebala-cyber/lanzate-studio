var crypto = require("crypto");
var store = require("../lib/stats-store");

var TIPOS = { visita: 1, pedido: 1 };

function hashId(id) {
  return crypto.createHash("sha256").update((process.env.STATS_SALT || "lz") + ":" + id).digest("hex").slice(0, 16);
}

function clientIp(req) {
  var real = String(req.headers["x-real-ip"] || "").trim();
  if (real) return real;
  return String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
}

module.exports = function (req, res) {
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Origin", "https://rosariogebala-cyber.github.io");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.statusCode = 204;
    res.end();
    return;
  }
  if (req.method !== "POST") {
    res.statusCode = 405;
    res.end();
    return;
  }
  readBody(req).then(function (body) {
    var id = String(body.id || "");
    var tipo = String(body.tipo || "");
    var canal = String(body.canal || "");
    var ip = clientIp(req);
    var quien = ip || id;
    if (!store.ready() || !TIPOS[tipo] || !quien || (!ip && !/^[a-z0-9]{8,80}$/i.test(id))) {
      res.statusCode = 204;
      res.end();
      return;
    }
    store.add(tipo, hashId(quien), canal).then(function () {
      res.statusCode = 204;
      res.end();
    }).catch(function () {
      res.statusCode = 204;
      res.end();
    });
  });
};

function readBody(req) {
  if (req.body && typeof req.body === "object") return Promise.resolve(req.body);
  if (typeof req.body === "string") {
    try { return Promise.resolve(JSON.parse(req.body || "{}")); } catch (e) { return Promise.resolve({}); }
  }
  return new Promise(function (resolve) {
    var chunks = [];
    req.on("data", function (c) { chunks.push(c); });
    req.on("end", function () {
      try { resolve(JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}")); }
      catch (e) { resolve({}); }
    });
    req.on("error", function () { resolve({}); });
  });
}
