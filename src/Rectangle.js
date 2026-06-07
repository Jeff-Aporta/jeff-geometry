/**
 * @fileoverview Rectángulo alineado a ejes (AABB) para hitboxes y colisiones.
 */
class Rectangle {
  /** @param {number} [x] @param {number} [y] @param {number} [w] @param {number} [h] */
  constructor(x = 0, y = 0, w = 0, h = 0) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
  }

  get left() { return this.x; }
  get right() { return this.x + this.w; }
  get top() { return this.y; }
  get bottom() { return this.y + this.h; }
  get centerX() { return this.x + this.w / 2; }
  get centerY() { return this.y + this.h / 2; }
  get area() { return this.w * this.h; }

  /** @returns {Vec2} */
  get center() {
    return new Vec2(this.centerX, this.centerY);
  }

  /** @returns {Vec2[]} esquinas en orden: sup-izq, sup-der, inf-izq, inf-der */
  get vertices() {
    return [
      new Vec2(this.left, this.top),
      new Vec2(this.right, this.top),
      new Vec2(this.left, this.bottom),
      new Vec2(this.right, this.bottom),
    ];
  }

  /** @param {number} dx @param {number} dy */
  move(dx, dy) {
    this.x += dx;
    this.y += dy;
    return this;
  }

  moveTo(x, y) {
    this.x = x;
    this.y = y;
    return this;
  }

  /** @param {number} w @param {number} h */
  resize(w, h) {
    this.w = w;
    this.h = h;
    return this;
  }

  setSize(w, h) {
    return this.resize(w, h);
  }

  /**
   * @param {number | Vec2 | { x: number, y: number }} x
   * @param {number} [y]
   */
  containsPoint(x, y) {
    if (typeof x === "object" && x !== null) {
      y = x.y;
      x = x.x;
    }
    return x >= this.left && x <= this.right && y >= this.top && y <= this.bottom;
  }

  /** Alias semántico para juegos. @param {Rectangle} other */
  collideRect(other) {
    return this.intersects(other);
  }

  /** Intersección AABB (solapamiento de áreas). @param {Rectangle} other */
  intersects(other) {
    return (
      this.left < other.right &&
      other.left < this.right &&
      this.top < other.bottom &&
      other.top < this.bottom
    );
  }

  /** Caja envolvente mínima que contiene ambos rectángulos. @param {Rectangle} other */
  union(other) {
    const left = Math.min(this.left, other.left);
    const top = Math.min(this.top, other.top);
    const right = Math.max(this.right, other.right);
    const bottom = Math.max(this.bottom, other.bottom);
    return new Rectangle(left, top, right - left, bottom - top);
  }

  clone() {
    return new Rectangle(this.x, this.y, this.w, this.h);
  }
}
