/**
 * @fileoverview Punto/vector 2D — sin dependencias de p5 ni canvas.
 */
class Vec2 {
  /** @param {number} [x] @param {number} [y] */
  constructor(x = 0, y = 0) {
    this.x = x;
    this.y = y;
  }

  /** @param {{ x: number, y: number } | Vec2} v */
  static from(v) {
    return new Vec2(v.x, v.y);
  }

  clone() {
    return new Vec2(this.x, this.y);
  }

  /** @param {Vec2 | { x: number, y: number }} v */
  add(v) {
    return new Vec2(this.x + v.x, this.y + v.y);
  }

  /** @param {number} dx @param {number} dy */
  addXY(dx, dy) {
    return new Vec2(this.x + dx, this.y + dy);
  }

  /** @param {Vec2 | { x: number, y: number }} v */
  dist(v) {
    const dx = this.x - v.x;
    const dy = this.y - v.y;
    return Math.hypot(dx, dy);
  }

  distSq(v) {
    const dx = this.x - v.x;
    const dy = this.y - v.y;
    return dx * dx + dy * dy;
  }
}
