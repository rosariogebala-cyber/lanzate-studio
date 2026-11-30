var crypto = require("crypto");
var store = require("../lib/stats-store");

function same(a, b) {
  var left = Buffer.from(String(a));
  var right = Buffer.from(String(b));
  if (left.length !== right.length) return false;
  return crypto.timingSafeEqual(left, right);
}

var ORIGINS = {
  "https://rosariogebala-cyber.github.io": 1,
  "https://lanzate-studio-panel.vercel.app": 1
};

function cors(req, res) {
  var origin = req.headers.origin || "";
  if (!ORIGINS[origin]) return;
  res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Headers", "x-panel-key");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
}

module.exports = function (req, res) {
  cors(req, res);
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }
  if (req.method !== "GET") {
    res.statusCode = 405;
    res.end();
    return;
  }
  var key = req.headers["x-panel-key"] || "";
  var expected = process.env.PANEL_PASSWORD || "";
  if (!expected || !same(key, expected)) {
    res.statusCode = 401;
    res.setHeader("Content-Type", "application/json");
    res.end('{"error":"clave"}');
    return;
  }
  if (!store.ready()) {
    res.statusCode = 503;
    res.setHeader("Content-Type", "application/json");
    res.end('{"error":"registro"}');
    return;
  }
  store.summary().then(function (data) {
    res.setHeader("Content-Type", "application/json");
    res.setHeader("Cache-Control", "no-store");
    res.end(JSON.stringify(data));
  }).catch(function () {
    res.statusCode = 502;
    res.setHeader("Content-Type", "application/json");
    res.end('{"error":"registro"}');
  });
};
