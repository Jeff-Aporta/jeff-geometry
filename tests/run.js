const { Vec2, Circle, Rectangle } = require("../dist/jeff-geometry.js");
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

console.log(`OK ${n} tests`);
