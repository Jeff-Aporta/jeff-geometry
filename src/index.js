/**
 * Jeff Geometry — utilidades 2D para juegos y tutoriales.
 * Sin p5.js. UMD para navegador + export para bundlers.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.JeffGeometry = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  return { Vec2, Circle, Rectangle, Segment };
});
