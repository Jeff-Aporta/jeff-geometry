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
