const { Vec2, Circle, Rectangle, Segment } = require("../dist/jeff-geometry.js");
let n = 0;
function ok(cond, msg) {
  if (!cond) throw new Error(msg);
  n++;
}

const r = new Rectangle(10, 10, 100, 50);
ok(r.containsPoint(50, 30), "rect contains");
ok(r.intersects(new Rectangle(90, 0, 20, 20)), "rect intersects");
ok(r.union(new Rectangle(0, 0, 10, 10)).left === 0, "union left");

const c = new Circle(50, 50, 40);
ok(c.containsPoint(50, 50), "circle center");
ok(c.intersectsRect(new Rectangle(70, 40, 10, 20)), "circle rect hit");
ok(!c.intersectsRect(new Rectangle(200, 200, 10, 10)), "circle miss");

ok(Vec2.from({ x: 1, y: 2 }).dist(new Vec2(4, 6)) === 5, "vec dist");

// --- Segment ---
const s1 = new Segment(0, 0, 10, 10);
const s2 = new Segment(0, 10, 10, 0);
ok(s1.intersectsSegment(s2), "seg-seg cruzan");
ok(!s1.intersectsSegment(new Segment(20, 0, 30, 10)), "seg-seg no cruzan");
const ip = s1.intersectionPoint(s2);
ok(ip && Math.abs(ip.x - 5) < 1e-9 && Math.abs(ip.y - 5) < 1e-9, "seg-seg punto (5,5)");
ok(s1.intersectionPoint(new Segment(0, 1, 10, 11)) === null, "seg-seg paralelos null");

// punto más cercano
const sp = new Segment(0, 0, 10, 0);
ok(sp.closestPointTo(5, 5).x === 5 && sp.closestPointTo(5, 5).y === 0, "closest medio");
ok(sp.closestPointTo(-3, 4).x === 0, "closest clamp extremo");

// segmento–círculo
ok(sp.intersectsCircle(new Circle(5, 3, 8)), "seg-circle hit");      // r=4 ≥ dist 3
ok(!sp.intersectsCircle(new Circle(5, 10, 8)), "seg-circle miss");   // r=4 < dist 10
ok(new Circle(5, 3, 8).intersectsSegment(sp), "circle-seg recíproco");

// segmento–rect (Liang–Barsky)
const rr = new Rectangle(10, 10, 20, 20); // [10..30]x[10..30]
ok(new Segment(0, 20, 40, 20).intersectsRect(rr), "seg-rect cruza");
ok(new Segment(15, 15, 25, 25).intersectsRect(rr), "seg-rect dentro");
ok(!new Segment(0, 0, 5, 5).intersectsRect(rr), "seg-rect fuera");
ok(rr.intersectsSegment(new Segment(0, 20, 40, 20)), "rect-seg recíproco");

console.log(`OK ${n} tests`);
