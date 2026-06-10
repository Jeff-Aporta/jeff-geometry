/** Demos canvas nativas — usan JeffGeometry del bundle. */
(function () {
  const { Circle, Rectangle, Vec2 } = window.JeffGeometry;

  const COLORS = {
    bg: "#0a0e14",
    rect: "#4ade80",
    rectFill: "rgba(74,222,128,0.15)",
    circle: "#38bdf8",
    circleFill: "rgba(56,189,248,0.2)",
    hit: "#facc15",
    hitFill: "rgba(250,204,21,0.2)",
    miss: "#f87171",
    missFill: "rgba(248,113,113,0.15)",
    pointIn: "#facc15",
    pointOut: "#94a3b8",
    text: "#e8eef7",
  };

  const MOUSE_DEMOS = new Set([
    "rect-move", "rect-resize", "rect-vertices", "rect-point",
    "rect-intersect", "rect-union",
    "circle-move", "circle-resize", "circle-point",
    "circle-toRect", "circle-rect",
  ]);

  /** Demos con animación temporal (loop aunque no haya ratón). */
  const ANIMATED_DEMOS = new Set([]);

  function clear(ctx, w, h) {
    ctx.fillStyle = COLORS.bg;
    ctx.fillRect(0, 0, w, h);
  }

  function drawRect(ctx, r, color = COLORS.rect, fill = COLORS.rectFill) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.fillStyle = fill;
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.strokeRect(r.x, r.y, r.w, r.h);
  }

  function drawCircle(ctx, c, color = COLORS.circle, fill = COLORS.circleFill) {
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
    ctx.fillStyle = hit ? COLORS.pointIn : COLORS.pointOut;
    ctx.fill();
    if (label) {
      ctx.fillStyle = COLORS.text;
      ctx.font = "13px Inter, sans-serif";
      ctx.fillText(label, p.x + 10, p.y - 8);
    }
  }

  function orbitPoint(cx, cy, t, base, swing, aspect = 1) {
    const angle = t * 0.045;
    const dist = base + swing * Math.sin(t * 0.035);
    return new Vec2(cx + Math.cos(angle) * dist, cy + Math.sin(angle) * dist * aspect);
  }

  function dist(ax, ay, bx, by) {
    return Math.hypot(ax - bx, ay - by);
  }

  const DEMOS = {
    "rect-move": (ctx, w, h, t, m) => {
      const r = new Rectangle(120, 90, 140, 80);
      r.moveTo(m.x - r.w / 2, m.y - r.h / 2);
      clear(ctx, w, h);
      drawRect(ctx, r);
    },
    "rect-resize": (ctx, w, h, t, m) => {
      const r = new Rectangle(100, 100, 80, 50);
      r.resize(Math.max(20, m.x - r.x), Math.max(20, m.y - r.y));
      clear(ctx, w, h);
      drawRect(ctx, r);
    },
    "rect-vertices": (ctx, w, h, t, m) => {
      const r = new Rectangle(120, 90, 200, 120);
      r.moveTo(m.x - r.w / 2, m.y - r.h / 2);
      clear(ctx, w, h);
      drawRect(ctx, r);
      r.vertices.forEach((v, i) => {
        drawPoint(ctx, v, true, `v${i}=(${Math.round(v.x)},${Math.round(v.y)})`);
      });
    },
    "rect-point": (ctx, w, h, t, m) => {
      const r = new Rectangle(100, 80, 220, 140);
      const p = new Vec2(m.x, m.y);
      const hit = r.containsPoint(p);
      clear(ctx, w, h);
      drawRect(ctx, r, COLORS.rect, hit ? COLORS.hitFill : COLORS.rectFill);
      drawPoint(ctx, p, hit, hit ? "dentro" : "fuera");
    },
    "rect-intersect": (ctx, w, h, t, m) => {
      const a = new Rectangle(90, 100, 160, 100);
      const b = new Rectangle(0, 0, 140, 90);
      b.moveTo(m.x - b.w / 2, m.y - b.h / 2);
      const hit = a.intersects(b);
      clear(ctx, w, h);
      drawRect(ctx, a);
      drawRect(ctx, b, hit ? COLORS.hit : COLORS.miss, hit ? COLORS.hitFill : COLORS.missFill);
    },
    "rect-union": (ctx, w, h, t, m) => {
      const a = new Rectangle(70, 110, 130, 80);
      const b = new Rectangle(160, 90, 120, 100);
      b.moveTo(m.x - b.w / 2, m.y - b.h / 2);
      const u = a.union(b);
      clear(ctx, w, h);
      drawRect(ctx, a, COLORS.rect, "rgba(74,222,128,0.12)");
      drawRect(ctx, b, COLORS.circle, "rgba(56,189,248,0.12)");
      drawRect(ctx, u, COLORS.hit, "rgba(250,204,21,0.08)");
    },
    "circle-move": (ctx, w, h, t, m) => {
      const c = new Circle(m.x, m.y, 90);
      clear(ctx, w, h);
      drawCircle(ctx, c);
    },
    "circle-resize": (ctx, w, h, t, m) => {
      const c = new Circle(220, 160, Math.max(20, dist(m.x, m.y, 220, 160) * 2));
      clear(ctx, w, h);
      drawCircle(ctx, c);
    },
    "circle-point": (ctx, w, h, t, m) => {
      const c = new Circle(210, 150, 100);
      const p = new Vec2(m.x, m.y);
      const hit = c.containsPoint(p);
      clear(ctx, w, h);
      drawCircle(ctx, c, COLORS.circle, hit ? COLORS.hitFill : COLORS.circleFill);
      drawPoint(ctx, p, hit, hit ? "dentro" : "fuera");
    },
    "circle-toRect": (ctx, w, h, t, m) => {
      const c = new Circle(m.x, m.y, 110);
      const box = c.toRect();
      clear(ctx, w, h);
      drawCircle(ctx, c);
      drawRect(ctx, box, COLORS.hit, "rgba(250,204,21,0.06)");
    },
    "circle-rect": (ctx, w, h, t, m) => {
      const c = new Circle(m.x, m.y, 70);
      const r = new Rectangle(260, 100, 100, 160);
      const hit = c.intersectsRect(r);
      clear(ctx, w, h);
      drawCircle(ctx, c, hit ? COLORS.hit : COLORS.circle);
      drawRect(ctx, r, hit ? COLORS.hit : COLORS.rect);
    },
  };

  function needsLoop(demoId) {
    return MOUSE_DEMOS.has(demoId) || ANIMATED_DEMOS.has(demoId);
  }

  window.GeometryDemos = {
    run(id, canvas, frame, mouse) {
      const fn = DEMOS[id];
      if (!fn) return;
      const ctx = canvas.getContext("2d");
      const m = mouse || { x: canvas.width / 2, y: canvas.height / 2 };
      fn(ctx, canvas.width, canvas.height, frame, m);
    },
    ids: Object.keys(DEMOS),
    colors: COLORS,
    mouseDemos: MOUSE_DEMOS,
    animatedDemos: ANIMATED_DEMOS,
    needsLoop,
  };
})();
