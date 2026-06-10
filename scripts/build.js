/**
 * Build de Jeff Geometry:
 *   clases separadas (src/*)  →  barrel (src/index.js)
 *   →  bundle concatenado (dist/jeff-geometry.js)
 *   →  minificado consolidado (dist/jeff-geometry.min.js)  ← este es el que se publica en CDN
 * Sin dependencias externas (minificador conservador propio).
 */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");

// orden de dependencia: Vec2 primero (Rectangle/Circle lo usan), index (barrel) al final
const parts = ["Vec2.js", "Rectangle.js", "Circle.js", "Segment.js", "index.js"];
const bundle = parts
  .map((f) => fs.readFileSync(path.join(root, "src", f), "utf8"))
  .join("\n\n");

fs.mkdirSync(path.join(root, "dist"), { recursive: true });
fs.writeFileSync(path.join(root, "dist", "jeff-geometry.js"), bundle);

// --- minificador conservador (seguro para este código: clases, sin regex/templates) ---
function minify(src) {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, "")                  // comentarios de bloque /* */ y /** */
    .replace(/(^|[^:"'])\/\/[^\n]*/g, "$1")            // comentarios de línea // (no toca http://)
    .replace(/\s+/g, " ")                                // colapsa espacios/saltos a uno
    .replace(/\s*([{}()\[\];,:?=<>!+\-*/%&|])\s*/g, "$1") // quita espacios junto a puntuación/operadores
    .trim();
}
const min = minify(bundle);
fs.writeFileSync(path.join(root, "dist", "jeff-geometry.min.js"), min);

const kb = (s) => (s.length / 1024).toFixed(1) + " KB";
console.log("OK dist/jeff-geometry.js     ", kb(bundle));
console.log("OK dist/jeff-geometry.min.js ", kb(min), `(${Math.round((1 - min.length / bundle.length) * 100)}% menos)`);
