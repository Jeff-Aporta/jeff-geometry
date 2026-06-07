/** Demos canvas nativas — usan JeffGeometry del bundle. */
(function () {
  const { Circle, Rectangle, Vec2 } = window.JeffGeometry;

  function clear(ctx, w, h) {
    ctx.fillStyle = "#0a0e14";
    ctx.fillRect(0, 0, w, h);
  }

  function drawRect(ctx, r, color = "#4ade80", fill = "rgba(74,222,128,0.15)") {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.fillStyle = fill;
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.strokeRect(r.x, r.y, r.w, r.h);
  }

  function drawCircle(ctx, c, color = "#38bdf8", fill = "rgba(56,189,248,0.2)") {
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  function drawPoint(ctx, p, hit, label) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
    ctx.fillStyle = hit ? "#facc15" : "#94a3b8";
    ctx.fill();
    if (label) {
      ctx.fillStyle = "#e8eef7";
      ctx.font = "14px Inter, sans-serif";
      ctx.fillText(label, p.x + 10, p.y - 8);
    }
  }

  const DEMOS = {
    "rect-move": (ctx, w, h, t) => {
      const r = new Rectangle(80, 80, 120, 70);
      r.move(Math.sin(t * 0.03) * 2, Math.cos(t * 0.02) * 1.5);
      clear(ctx, w, h);
      drawRect(ctx, r);
    },
    "rect-resize": (ctx, w, h, t) => {
      const base = new Rectangle(100, 100, 80, 50);
      const pulse = 1 + 0.35 * Math.sin(t * 0.04);
      base.resize(80 * pulse, 50 * pulse);
      clear(ctx, w, h);
      drawRect(ctx, base);
    },
    "rect-vertices": (ctx, w, h) => {
      const r = new Rectangle(120, 90, 200, 120);
      clear(ctx, w, h);
      drawRect(ctx, r);
      r.vertices.forEach((v, i) => drawPoint(ctx, v, true, `V${i}`));
    },
    "rect-point": (ctx, w, h, t) => {
      const r = new Rectangle(100, 80, 220, 140);
      const p = new Vec2(180 + Math.sin(t * 0.05) * 120, 150 + Math.cos(t * 0.04) * 60);
      clear(ctx, w, h);
      drawRect(ctx, r);
      drawPoint(ctx, p, r.containsPoint(p), r.containsPoint(p) ? "dentro" : "fuera");
    },
    "rect-intersect": (ctx, w, h, t) => {
      const a = new Rectangle(90, 100, 160, 100);
      const b = new Rectangle(180 + Math.sin(t * 0.03) * 40, 120, 140, 90);
      const hit = a.intersects(b);
      clear(ctx, w, h);
      drawRect(ctx, a, "#4ade80");
      drawRect(ctx, b, hit ? "#facc15" : "#f87171", hit ? "rgba(250,204,21,0.2)" : "rgba(248,113,113,0.15)");
    },
    "rect-union": (ctx, w, h, t) => {
      const a = new Rectangle(70, 110, 130, 80);
      const b = new Rectangle(160 + Math.sin(t * 0.03) * 30, 90, 120, 100);
      const u = a.union(b);
      clear(ctx, w, h);
      drawRect(ctx, a, "#4ade80", "rgba(74,222,128,0.12)");
      drawRect(ctx, b, "#38bdf8", "rgba(56,189,248,0.12)");
      drawRect(ctx, u, "#facc15", "rgba(250,204,21,0.08)");
    },
    "circle-move": (ctx, w, h, t) => {
      const c = new Circle(200, 150, 90);
      c.move(Math.sin(t * 0.04) * 2.5, Math.cos(t * 0.03) * 2);
      clear(ctx, w, h);
      drawCircle(ctx, c);
    },
    "circle-resize": (ctx, w, h, t) => {
      const c = new Circle(220, 160, 60 + 40 * Math.sin(t * 0.05));
      clear(ctx, w, h);
      drawCircle(ctx, c);
    },
    "circle-point": (ctx, w, h, t) => {
      const c = new Circle(210, 150, 100);
      const p = new Vec2(210 + Math.cos(t * 0.04) * 130, 150 + Math.sin(t * 0.04) * 90);
      clear(ctx, w, h);
      drawCircle(ctx, c);
      drawPoint(ctx, p, c.containsPoint(p));
    },
    "circle-toRect": (ctx, w, h) => {
      const c = new Circle(220, 155, 110);
      const box = c.toRect();
      clear(ctx, w, h);
      drawCircle(ctx, c);
      drawRect(ctx, box, "#facc15", "rgba(250,204,21,0.06)");
    },
    "circle-rect": (ctx, w, h, t) => {
      const c = new Circle(200 + Math.sin(t * 0.035) * 50, 160, 70);
      const r = new Rectangle(260, 100, 100, 160);
      const hit = c.intersectsRect(r);
      clear(ctx, w, h);
      drawCircle(ctx, c, hit ? "#facc15" : "#38bdf8");
      drawRect(ctx, r, hit ? "#facc15" : "#4ade80");
    },
  };

  window.GeometryDemos = {
    run(id, canvas, frame) {
      const fn = DEMOS[id];
      if (!fn) return;
      const ctx = canvas.getContext("2d");
      fn(ctx, canvas.width, canvas.height, frame);
    },
    ids: Object.keys(DEMOS),
  };
})();
