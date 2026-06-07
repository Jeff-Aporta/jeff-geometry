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


/**
 * @fileoverview Círculo para hitboxes y colisión círculo–rectángulo.
 */
class Circle {
  /** @param {number} x centro @param {number} y centro @param {number} diameter */
  constructor(x, y, diameter) {
    this.x = x;
    this.y = y;
    this.d = diameter;
  }

  get r() { return this.d / 2; }
  set r(value) { this.d = value * 2; }
  get diameter() { return this.d; }

  /** @returns {Vec2} */
  get center() {
    return new Vec2(this.x, this.y);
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

  /** @param {number} diameter */
  resize(diameter) {
    this.d = diameter;
    return this;
  }

  setDiameter(diameter) {
    return this.resize(diameter);
  }

  /** Círculo → AABB circunscrito (cuadrado tight). @returns {Rectangle} */
  toRect() {
    return new Rectangle(this.x - this.r, this.y - this.r, this.d, this.d);
  }

  /** Alias del sketch circle2rectangle. */
  circle2rectangle() {
    return this.toRect();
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
    const dx = x - this.x;
    const dy = y - this.y;
    return dx * dx + dy * dy <= this.r * this.r;
  }

  /** Alias semántico. */
  collidePoint(x, y) {
    return this.containsPoint(x, y);
  }

  /**
   * Colisión círculo–AABB: punto más cercano en el rect al centro del círculo.
   * @param {Rectangle} rect
   */
  intersectsRect(rect) {
    const closestX = Math.max(rect.left, Math.min(this.x, rect.right));
    const closestY = Math.max(rect.top, Math.min(this.y, rect.bottom));
    const dx = this.x - closestX;
    const dy = this.y - closestY;
    return dx * dx + dy * dy <= this.r * this.r;
  }

  /** Alias del sketch Circle-Rectangle-collide. */
  collideRect(rect) {
    return this.intersectsRect(rect);
  }

  clone() {
    return new Circle(this.x, this.y, this.d);
  }
}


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
  return { Vec2, Circle, Rectangle };
});
