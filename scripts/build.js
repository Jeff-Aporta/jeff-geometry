/** Concatena src → dist/jeff-geometry.js (UMD) */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const parts = ["Vec2.js", "Rectangle.js", "Circle.js", "index.js"];
const out = parts.map((f) => fs.readFileSync(path.join(root, "src", f), "utf8")).join("\n\n");
fs.mkdirSync(path.join(root, "dist"), { recursive: true });
fs.writeFileSync(path.join(root, "dist", "jeff-geometry.js"), out);
console.log("OK dist/jeff-geometry.js", (out.length / 1024).toFixed(1), "KB");
