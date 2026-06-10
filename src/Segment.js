/**
 * @fileoverview Segmento 2D (dos extremos) e intersecciones segmento–segmento,
 * segmento–círculo y segmento–rectángulo (AABB). Sin dependencias de p5 ni canvas.
 *
 * Algoritmos elegidos por coste (todos O(1)):
 *  - segmento–segmento: test de orientación (signos de producto cruz), SIN división
 *    para el booleano; forma paramétrica con 1 división solo para el punto de corte.
 *  - segmento–círculo: punto más cercano del segmento al centro (proyección + clamp)
 *    y comparación dist² ≤ r² (sin raíz). Misma idea que círculo–rect, generalizada.
 *  - segmento–rectángulo: recorte de Liang–Barsky (slabs), más barato que probar el
 *    segmento contra los 4 lados.
 */
class Segment {
  /** @param {number} [x1] @param {number} [y1] @param {number} [x2] @param {number} [y2] */
  constructor(x1 = 0, y1 = 0, x2 = 0, y2 = 0) {
    this.x1 = x1;
    this.y1 = y1;
    this.x2 = x2;
    this.y2 = y2;
  }

  /** @param {{x:number,y:number}} a @param {{x:number,y:number}} b */
  static fromPoints(a, b) {
    return new Segment(a.x, a.y, b.x, b.y);
  }

  /** @returns {Vec2} extremo inicial */
  get a() { return new Vec2(this.x1, this.y1); }
  /** @returns {Vec2} extremo final */
  get b() { return new Vec2(this.x2, this.y2); }

  get dx() { return this.x2 - this.x1; }
  get dy() { return this.y2 - this.y1; }
  get lengthSq() { return this.dx * this.dx + this.dy * this.dy; }
  get length() { return Math.hypot(this.dx, this.dy); }

  /** @returns {Vec2} punto medio */
  get center() {
    return new Vec2((this.x1 + this.x2) / 2, (this.y1 + this.y2) / 2);
  }

  /** @param {number} dx @param {number} dy */
  move(dx, dy) {
    this.x1 += dx; this.y1 += dy;
    this.x2 += dx; this.y2 += dy;
    return this;
  }

  /**
   * Punto del segmento más cercano a P (proyección escalar con clamp a [0,1]).
   * @param {number | Vec2 | {x:number,y:number}} x
   * @param {number} [y]
   * @returns {Vec2}
   */
  closestPointTo(x, y) {
    if (typeof x === "object" && x !== null) {
      y = x.y;
      x = x.x;
    }
    const len2 = this.lengthSq;
    let t = 0;
    if (len2 > 0) {
      t = ((x - this.x1) * this.dx + (y - this.y1) * this.dy) / len2;
      if (t < 0) t = 0;
      else if (t > 1) t = 1;
    }
    return new Vec2(this.x1 + t * this.dx, this.y1 + t * this.dy);
  }

  /**
   * ¿Cruza este segmento con otro? Test de orientación (4 productos cruz, sin división).
   * Maneja también los casos colineales que se tocan.
   * @param {Segment} other
   * @returns {boolean}
   */
  intersectsSegment(other) {
    const ax = this.x1, ay = this.y1, bx = this.x2, by = this.y2;
    const cx = other.x1, cy = other.y1, dx = other.x2, dy = other.y2;
    const d1 = Segment._cross(cx, cy, dx, dy, ax, ay);
    const d2 = Segment._cross(cx, cy, dx, dy, bx, by);
    const d3 = Segment._cross(ax, ay, bx, by, cx, cy);
    const d4 = Segment._cross(ax, ay, bx, by, dx, dy);
    if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) &&
        ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) {
      return true;
    }
    // colineales / extremos que se tocan
    if (d1 === 0 && Segment._onSeg(cx, cy, dx, dy, ax, ay)) return true;
    if (d2 === 0 && Segment._onSeg(cx, cy, dx, dy, bx, by)) return true;
    if (d3 === 0 && Segment._onSeg(ax, ay, bx, by, cx, cy)) return true;
    if (d4 === 0 && Segment._onSeg(ax, ay, bx, by, dx, dy)) return true;
    return false;
  }

  /**
   * Punto de corte con otro segmento (forma paramétrica, 1 división).
   * @param {Segment} other
   * @returns {Vec2 | null} punto, o null si no se cruzan (o son paralelos)
   */
  intersectionPoint(other) {
    const x1 = this.x1, y1 = this.y1, x2 = this.x2, y2 = this.y2;
    const x3 = other.x1, y3 = other.y1, x4 = other.x2, y4 = other.y2;
    const denom = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
    if (denom === 0) return null; // paralelos o colineales
    const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / denom;
    const u = -((x1 - x2) * (y1 - y3) - (y1 - y2) * (x1 - x3)) / denom;
    if (t < 0 || t > 1 || u < 0 || u > 1) return null;
    return new Vec2(x1 + t * (x2 - x1), y1 + t * (y2 - y1));
  }

  /**
   * ¿Toca este segmento un círculo? Punto más cercano y dist² ≤ r² (sin raíz).
   * @param {Circle} circle
   * @returns {boolean}
   */
  intersectsCircle(circle) {
    const q = this.closestPointTo(circle.x, circle.y);
    const dx = circle.x - q.x;
    const dy = circle.y - q.y;
    return dx * dx + dy * dy <= circle.r * circle.r;
  }

  /**
   * ¿Toca este segmento un rectángulo (AABB)? Recorte de Liang–Barsky.
   * Devuelve true si cruza el borde o si queda dentro de la caja.
   * @param {Rectangle} rect
   * @returns {boolean}
   */
  intersectsRect(rect) {
    let t0 = 0, t1 = 1;
    const dx = this.dx, dy = this.dy;
    const p = [-dx, dx, -dy, dy];
    const q = [this.x1 - rect.left, rect.right - this.x1, this.y1 - rect.top, rect.bottom - this.y1];
    for (let i = 0; i < 4; i++) {
      if (p[i] === 0) {
        if (q[i] < 0) return false; // paralelo a la slab y fuera de ella
      } else {
        const r = q[i] / p[i];
        if (p[i] < 0) {
          if (r > t1) return false;
          if (r > t0) t0 = r;
        } else {
          if (r < t0) return false;
          if (r < t1) t1 = r;
        }
      }
    }
    return true;
  }

  clone() {
    return new Segment(this.x1, this.y1, this.x2, this.y2);
  }

  /** Producto cruz (orientación) de (b-a) × (c-a). >0 izq, <0 der, 0 colineal. */
  static _cross(ax, ay, bx, by, cx, cy) {
    return (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
  }

  /** ¿Está c (colineal con a-b) dentro de la caja del segmento a-b? */
  static _onSeg(ax, ay, bx, by, cx, cy) {
    return Math.min(ax, bx) <= cx && cx <= Math.max(ax, bx) &&
           Math.min(ay, by) <= cy && cy <= Math.max(ay, by);
  }
}
