import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../css/styles.css", import.meta.url), "utf8");
const main = readFileSync(new URL("../js/main.js", import.meta.url), "utf8");
const studio = readFileSync(new URL("../js/studio.js", import.meta.url), "utf8");

function lin(c) {
  const x = c / 255;
  return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
}
function lum(hex) {
  const n = parseInt(hex.slice(1), 16);
  return 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
}
function contrast(a, b) {
  const hi = Math.max(lum(a), lum(b));
  const lo = Math.min(lum(a), lum(b));
  return (hi + 0.05) / (lo + 0.05);
}

test("un solo h1 y titulo con meta description", () => {
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.match(html, /<html lang="es-AR">/);
  assert.match(html, /<title>[^<]{10,}<\/title>/);
  assert.match(html, /name="description" content="[^"]{50,}"/);
  assert.match(html, /href="#contenido"/);
});

test("scripts al final con defer y fuentes con display=swap", () => {
  assert.match(html, /display=swap/);
  assert.equal((html.match(/<script defer src="js\//g) || []).length, 3);
});

test("movimiento reducido y teclado de menu, pestanas y dialogo", () => {
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(main, /Cerrar menú/);
  assert.match(main, /ArrowRight/);
  assert.match(main, /aria-labelledby="player-title"|player-title/);
  assert.match(html, /aria-labelledby="player-title"/);
  assert.match(html, /aria-controls="nav-principal"/);
  assert.match(studio, /prefers-reduced-motion/);
  assert.match(studio, /noopener noreferrer/);
  assert.match(main, /loading="lazy"/);
});

test("contraste AA de los textos de cuerpo sobre papel y tinta", () => {
  assert.ok(contrast("#5d627c", "#f7f6f2") >= 4.5, "muted sobre papel");
  assert.ok(contrast("#0e1130", "#d5f660") >= 4.5, "tinta sobre lima");
  assert.ok(contrast("#ffffff", "#5a3df2") >= 4.5, "blanco sobre violeta");
  assert.ok(contrast("#b9bcd6", "#0e1130") >= 4.5, "texto claro sobre tinta");
});
