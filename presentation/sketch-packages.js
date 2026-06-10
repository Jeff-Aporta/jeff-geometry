/** Paquetes descargables + código p5.js (solo sketch.js en vista previa). */
window.SKETCH_PACKAGES = {
  "rect-move": {
    zipName: "rectangle-move",
    html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Rectangle — move</title>
  <link rel="stylesheet" href="style.css">
  <script src="https://cdn.jsdelivr.net/npm/p5@1.9.4/lib/p5.min.js"></script>
</head>
<body>
  <script src="sketch.js"></script>
</body>
</html>`,
    css: `html, body { margin: 0; padding: 0; background: #0a0e14; }
canvas { display: block; margin: 0 auto; border-radius: 12px; }`,
    js: `let box;

function setup() {
  createCanvas(480, 280);
  box = new Rectangle(120, 90, 140, 80);
}

function draw() {
  background(10, 14, 20);
  box.moveTo(mouseX - box.w / 2, mouseY - box.h / 2);
  box.draw();
}

class Rectangle {
  constructor(x, y, w, h) {
    this.x = x; this.y = y; this.w = w; this.h = h;
  }
  moveTo(x, y) { this.x = x; this.y = y; }
  move(dx, dy) { this.x += dx; this.y += dy; }
  draw() {
    fill(74, 222, 128, 40);
    stroke(74, 222, 128);
    strokeWeight(2);
    window.rect(this.x, this.y, this.w, this.h);
  }
}`,
  },

  "rect-resize": {
    zipName: "rectangle-resize",
    html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Rectangle — resize</title>
  <link rel="stylesheet" href="style.css">
  <script src="https://cdn.jsdelivr.net/npm/p5@1.9.4/lib/p5.min.js"></script>
</head>
<body><script src="sketch.js"></script></body>
</html>`,
    css: `html, body { margin: 0; background: #0a0e14; }`,
    js: `let box;

function setup() {
  createCanvas(480, 280);
  box = new Rectangle(100, 100, 80, 50);
}

function draw() {
  background(10, 14, 20);
  box.resize(max(20, mouseX - box.x), max(20, mouseY - box.y));
  box.draw();
}

class Rectangle {
  constructor(x, y, w, h) { this.x = x; this.y = y; this.w = w; this.h = h; }
  resize(w, h) { this.w = w; this.h = h; }
  draw() {
    fill(74, 222, 128, 40);
    stroke(74, 222, 128);
    strokeWeight(2);
    window.rect(this.x, this.y, this.w, this.h);
  }
}`,
  },

  "rect-vertices": {
    zipName: "rectangle-vertices",
    html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Rectangle — vertices</title>
  <link rel="stylesheet" href="style.css">
  <script src="https://cdn.jsdelivr.net/npm/p5@1.9.4/lib/p5.min.js"></script>
</head>
<body><script src="sketch.js"></script></body>
</html>`,
    css: `html, body { margin: 0; background: #0a0e14; }`,
    js: `let r;

function setup() {
  createCanvas(480, 280);
  r = new Rectangle(120, 90, 200, 120);
}

function draw() {
  background(10, 14, 20);
  r.moveTo(mouseX - r.w / 2, mouseY - r.h / 2);
  r.draw();
  r.vertices.forEach((v, i) => {
    fill(250, 204, 21);
    noStroke();
    circle(v.x, v.y, 10);
    fill(232, 238, 247);
    textSize(13);
    text(\`v\${i}=(\${Math.round(v.x)},\${Math.round(v.y)})\`, v.x + 10, v.y - 6);
  });
}

class Rectangle {
  constructor(x, y, w, h) { this.x = x; this.y = y; this.w = w; this.h = h; }
  moveTo(x, y) { this.x = x; this.y = y; }
  get vertices() {
    return [
      createVector(this.x, this.y),
      createVector(this.x + this.w, this.y),
      createVector(this.x, this.y + this.h),
      createVector(this.x + this.w, this.y + this.h),
    ];
  }
  draw() {
    fill(74, 222, 128, 40);
    stroke(74, 222, 128);
    strokeWeight(2);
    window.rect(this.x, this.y, this.w, this.h);
  }
}`,
  },

  "rect-point": {
    zipName: "rectangle-containsPoint",
    html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Rectangle — containsPoint</title>
  <link rel="stylesheet" href="style.css">
  <script src="https://cdn.jsdelivr.net/npm/p5@1.9.4/lib/p5.min.js"></script>
</head>
<body><script src="sketch.js"></script></body>
</html>`,
    css: `html, body { margin: 0; background: #0a0e14; cursor: crosshair; }`,
    js: `let rectangle1;

function setup() {
  createCanvas(480, 280);
  rectangle1 = new Rectangle(100, 80, 220, 140);
}

function draw() {
  background(10, 14, 20);
  const hit = rectangle1.containsPoint(mouseX, mouseY);
  noStroke();
  fill(hit ? 250 : 74, hit ? 204 : 222, hit ? 21 : 128, hit ? 50 : 40);
  rectangle1.draw();
  fill(hit ? 250 : 148, hit ? 204 : 163, hit ? 21 : 184);
  window.circle(mouseX, mouseY, 12);
  fill(232, 238, 247);
  noStroke();
  textSize(13);
  text(hit ? "dentro" : "fuera", mouseX + 14, mouseY - 8);
}

class Rectangle {
  constructor(x, y, w, h) { this.x = x; this.y = y; this.w = w; this.h = h; }
  containsPoint(x, y) {
    return x >= this.x && x <= this.x + this.w && y >= this.y && y <= this.y + this.h;
  }
  draw() { window.rect(this.x, this.y, this.w, this.h); }
}`,
  },

  "rect-intersect": {
    zipName: "rectangle-intersect",
    html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Rectangle — intersect</title>
  <link rel="stylesheet" href="style.css">
  <script src="https://cdn.jsdelivr.net/npm/p5@1.9.4/lib/p5.min.js"></script>
</head>
<body><script src="sketch.js"></script></body>
</html>`,
    css: `html, body { margin: 0; background: #0a0e14; cursor: grab; }`,
    js: `let a, b;

function setup() {
  createCanvas(480, 280);
  a = new Rectangle(90, 100, 160, 100);
  b = new Rectangle(0, 0, 140, 90);
}

function draw() {
  background(10, 14, 20);
  b.moveTo(mouseX - b.w / 2, mouseY - b.h / 2);
  const hit = a.intersects(b);
  noStroke();
  fill(74, 222, 128, 40);
  a.draw();
  fill(hit ? 250 : 248, hit ? 204 : 113, hit ? 21 : 113, 50);
  b.draw();
  fill(hit ? 250 : 232, hit ? 204 : 238, hit ? 21 : 247);
  textSize(13);
  text(hit ? "intersecta" : "sin intersectar", b.x + 8, b.y + 18);
}

class Rectangle {
  constructor(x, y, w, h) { this.x = x; this.y = y; this.w = w; this.h = h; }
  moveTo(x, y) { this.x = x; this.y = y; }
  intersects(o) {
    return this.x < o.x + o.w && o.x < this.x + this.w &&
           this.y < o.y + o.h && o.y < this.y + this.h;
  }
  draw() { window.rect(this.x, this.y, this.w, this.h); }
}`,
  },

  "rect-union": {
    zipName: "rectangle-union",
    html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Rectangle — union</title>
  <link rel="stylesheet" href="style.css">
  <script src="https://cdn.jsdelivr.net/npm/p5@1.9.4/lib/p5.min.js"></script>
</head>
<body><script src="sketch.js"></script></body>
</html>`,
    css: `html, body { margin: 0; background: #0a0e14; cursor: grab; }`,
    js: `let a, b;

function setup() {
  createCanvas(480, 280);
  a = new Rectangle(70, 110, 130, 80);
  b = new Rectangle(160, 90, 120, 100);
}

function draw() {
  background(10, 14, 20);
  b.moveTo(mouseX - b.w / 2, mouseY - b.h / 2);
  const u = a.union(b);
  noStroke();
  fill(74, 222, 128, 30); a.draw();
  fill(56, 189, 248, 30); b.draw();
  stroke(250, 204, 21);
  strokeWeight(2);
  noFill();
  window.rect(u.x, u.y, u.w, u.h);
}

class Rectangle {
  constructor(x, y, w, h) { this.x = x; this.y = y; this.w = w; this.h = h; }
  moveTo(x, y) { this.x = x; this.y = y; }
  union(o) {
    const x = min(this.x, o.x), y = min(this.y, o.y);
    return new Rectangle(x, y, max(this.x + this.w, o.x + o.w) - x, max(this.y + this.h, o.y + o.h) - y);
  }
  draw() { window.rect(this.x, this.y, this.w, this.h); }
}`,
  },

  "circle-move": {
    zipName: "circle-move",
    html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Circle — move</title>
  <link rel="stylesheet" href="style.css">
  <script src="https://cdn.jsdelivr.net/npm/p5@1.9.4/lib/p5.min.js"></script>
</head>
<body><script src="sketch.js"></script></body>
</html>`,
    css: `html, body { margin: 0; background: #0a0e14; }`,
    js: `let circulo;

function setup() {
  createCanvas(480, 280);
  circulo = new Circle(200, 150, 90);
}

function draw() {
  background(10, 14, 20);
  circulo.moveTo(mouseX, mouseY);
  circulo.draw();
}

class Circle {
  constructor(x, y, d) { this.x = x; this.y = y; this.d = d; }
  moveTo(x, y) { this.x = x; this.y = y; }
  draw() {
    fill(56, 189, 248, 50);
    stroke(56, 189, 248);
    strokeWeight(2);
    circle(this.x, this.y, this.d);
  }
}`,
  },

  "circle-resize": {
    zipName: "circle-resize",
    html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Circle — resize</title>
  <link rel="stylesheet" href="style.css">
  <script src="https://cdn.jsdelivr.net/npm/p5@1.9.4/lib/p5.min.js"></script>
</head>
<body><script src="sketch.js"></script></body>
</html>`,
    css: `html, body { margin: 0; background: #0a0e14; }`,
    js: `let circulo;

function setup() {
  createCanvas(480, 280);
  circulo = new Circle(220, 160, 80);
}

function draw() {
  background(10, 14, 20);
  circulo.resize(max(20, dist(mouseX, mouseY, circulo.x, circulo.y) * 2));
  stroke(250, 204, 21);
  strokeWeight(2);
  window.line(circulo.x, circulo.y, mouseX, mouseY);
  circulo.draw();
  fill(250, 204, 21);
  noStroke();
  window.circle(circulo.x, circulo.y, 8);
  fill(232, 238, 247);
  textSize(13);
  text(\`r=\${Math.round(circulo.d / 2)}\`, circulo.x + 12, circulo.y - 10);
}

class Circle {
  constructor(x, y, d) { this.x = x; this.y = y; this.d = d; }
  resize(d) { this.d = d; }
  draw() {
    fill(56, 189, 248, 50);
    stroke(56, 189, 248);
    strokeWeight(2);
    window.circle(this.x, this.y, this.d);
  }
}`,
  },

  "circle-point": {
    zipName: "circle-containsPoint",
    html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Circle — containsPoint</title>
  <link rel="stylesheet" href="style.css">
  <script src="https://cdn.jsdelivr.net/npm/p5@1.9.4/lib/p5.min.js"></script>
</head>
<body><script src="sketch.js"></script></body>
</html>`,
    css: `html, body { margin: 0; background: #0a0e14; cursor: crosshair; }`,
    js: `let circulo;

function setup() {
  createCanvas(480, 280);
  circulo = new Circle(210, 150, 100);
}

function draw() {
  background(10, 14, 20);
  const hit = circulo.containsPoint(mouseX, mouseY);
  noStroke();
  fill(hit ? 250 : 56, hit ? 204 : 189, hit ? 21 : 248, hit ? 50 : 50);
  circulo.draw();
  fill(hit ? 250 : 148, hit ? 204 : 163, hit ? 21 : 184);
  window.circle(mouseX, mouseY, 12);
  fill(232, 238, 247);
  textSize(13);
  text(hit ? "dentro" : "fuera", mouseX + 14, mouseY - 8);
}

class Circle {
  constructor(x, y, d) { this.x = x; this.y = y; this.d = d; }
  get r() { return this.d / 2; }
  containsPoint(x, y) {
    return dist(x, y, this.x, this.y) <= this.r;
  }
  draw() { circle(this.x, this.y, this.d); }
}`,
  },

  "circle-toRect": {
    zipName: "circle-toRect",
    html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Circle — toRect</title>
  <link rel="stylesheet" href="style.css">
  <script src="https://cdn.jsdelivr.net/npm/p5@1.9.4/lib/p5.min.js"></script>
</head>
<body><script src="sketch.js"></script></body>
</html>`,
    css: `html, body { margin: 0; background: #0a0e14; cursor: grab; }`,
    js: `let circulo;

function setup() {
  createCanvas(480, 280);
  circulo = new Circle(220, 155, 110);
}

function draw() {
  background(10, 14, 20);
  circulo.moveTo(mouseX, mouseY);
  const box = circulo.toRect();
  fill(56, 189, 248, 50);
  stroke(56, 189, 248);
  circulo.draw();
  noFill();
  stroke(250, 204, 21);
  window.rect(box.x, box.y, box.w, box.h);
}

class Circle {
  constructor(x, y, d) { this.x = x; this.y = y; this.d = d; }
  get r() { return this.d / 2; }
  moveTo(x, y) { this.x = x; this.y = y; }
  toRect() {
    return { x: this.x - this.r, y: this.y - this.r, w: this.d, h: this.d };
  }
  draw() { circle(this.x, this.y, this.d); }
}`,
  },

  "circle-rect": {
    zipName: "circle-intersectsRect",
    html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Circle — intersectsRect</title>
  <link rel="stylesheet" href="style.css">
  <script src="https://cdn.jsdelivr.net/npm/p5@1.9.4/lib/p5.min.js"></script>
</head>
<body><script src="sketch.js"></script></body>
</html>`,
    css: `html, body { margin: 0; background: #0a0e14; cursor: grab; }`,
    js: `let ball, box;

function setup() {
  createCanvas(480, 280);
  ball = new Circle(200, 160, 70);
  box = new Rectangle(260, 100, 100, 160);
}

function draw() {
  background(10, 14, 20);
  ball.moveTo(mouseX, mouseY);
  const hit = ball.intersectsRect(box);
  noStroke();
  fill(hit ? 250 : 56, hit ? 204 : 189, hit ? 21 : 248, 50);
  ball.draw();
  fill(hit ? 250 : 74, hit ? 204 : 222, hit ? 21 : 128, 40);
  box.draw();
}

class Circle {
  constructor(x, y, d) { this.x = x; this.y = y; this.d = d; }
  get r() { return this.d / 2; }
  moveTo(x, y) { this.x = x; this.y = y; }
  intersectsRect(r) {
    const cx = constrain(this.x, r.x, r.x + r.w);
    const cy = constrain(this.y, r.y, r.y + r.h);
    return dist(this.x, this.y, cx, cy) <= this.r;
  }
  draw() { window.circle(this.x, this.y, this.d); }
}

class Rectangle {
  constructor(x, y, w, h) { this.x = x; this.y = y; this.w = w; this.h = h; }
  draw() { window.rect(this.x, this.y, this.w, this.h); }
}`,
  },

  "segment-segment": {
    zipName: "segment-intersectsSegment",
    html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Segment — intersectsSegment</title>
  <link rel="stylesheet" href="style.css">
  <script src="https://cdn.jsdelivr.net/npm/p5@1.9.4/lib/p5.min.js"></script>
</head>
<body><script src="sketch.js"></script></body>
</html>`,
    css: `html, body { margin: 0; background: #0a0e14; cursor: crosshair; }`,
    js: `let segA, segB;

function setup() {
  createCanvas(480, 280);
  segA = new Segment(70, 90, 410, 190);
  segB = new Segment(120, 220, 360, 60);
}

function draw() {
  background(10, 14, 20);
  segB.x2 = mouseX;
  segB.y2 = mouseY;

  const hit = segA.intersectsSegment(segB);

  strokeWeight(3);
  stroke(hit ? 250 : 192, hit ? 204 : 132, hit ? 21 : 252);
  line(segA.x1, segA.y1, segA.x2, segA.y2);
  line(segB.x1, segB.y1, segB.x2, segB.y2);

  noStroke();
  fill(192, 132, 252);
  circle(segA.x1, segA.y1, 10);
  circle(segA.x2, segA.y2, 10);
  fill(248, 113, 113);
  circle(segB.x1, segB.y1, 10);
  circle(segB.x2, segB.y2, 10);

  const ax = segA.x1, ay = segA.y1, bx = segA.x2, by = segA.y2;
  const cx = segB.x1, cy = segB.y1, dx = segB.x2, dy = segB.y2;
  const d1 = Segment.cross(cx, cy, dx, dy, ax, ay);
  const d2 = Segment.cross(cx, cy, dx, dy, bx, by);
  const d3 = Segment.cross(ax, ay, bx, by, cx, cy);
  const d4 = Segment.cross(ax, ay, bx, by, dx, dy);
  const sign = (v) => (v > 0 ? "+" : v < 0 ? "−" : "0");

  fill(232, 238, 247);
  textSize(12);
  text(\`orient(C,D,A)=\${sign(d1)}  orient(C,D,B)=\${sign(d2)}\`, 14, 18);
  text(\`orient(A,B,C)=\${sign(d3)}  orient(A,B,D)=\${sign(d4)}\`, 14, 34);
  textSize(13);
  fill(hit ? 250 : 148, hit ? 204 : 163, hit ? 21 : 184);
  text(hit ? "intersecta (signos opuestos)" : "sin cruce", 14, 54);
}

class Segment {
  constructor(x1, y1, x2, y2) {
    this.x1 = x1; this.y1 = y1; this.x2 = x2; this.y2 = y2;
  }
  intersectsSegment(other) {
    const ax = this.x1, ay = this.y1, bx = this.x2, by = this.y2;
    const cx = other.x1, cy = other.y1, dx = other.x2, dy = other.y2;
    const d1 = Segment.cross(cx, cy, dx, dy, ax, ay);
    const d2 = Segment.cross(cx, cy, dx, dy, bx, by);
    const d3 = Segment.cross(ax, ay, bx, by, cx, cy);
    const d4 = Segment.cross(ax, ay, bx, by, dx, dy);
    if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) &&
        ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) return true;
    if (d1 === 0 && Segment.onSeg(cx, cy, dx, dy, ax, ay)) return true;
    if (d2 === 0 && Segment.onSeg(cx, cy, dx, dy, bx, by)) return true;
    if (d3 === 0 && Segment.onSeg(ax, ay, bx, by, cx, cy)) return true;
    if (d4 === 0 && Segment.onSeg(ax, ay, bx, by, dx, dy)) return true;
    return false;
  }
  static cross(ax, ay, bx, by, cx, cy) {
    return (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
  }
  static onSeg(ax, ay, bx, by, cx, cy) {
    return Math.min(ax, bx) <= cx && cx <= Math.max(ax, bx) &&
           Math.min(ay, by) <= cy && cy <= Math.max(ay, by);
  }
}`,
  },

  "segment-intersectionPoint": {
    zipName: "segment-intersectionPoint",
    html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Segment — intersectionPoint</title>
  <link rel="stylesheet" href="style.css">
  <script src="https://cdn.jsdelivr.net/npm/p5@1.9.4/lib/p5.min.js"></script>
</head>
<body><script src="sketch.js"></script></body>
</html>`,
    css: `html, body { margin: 0; background: #0a0e14; cursor: crosshair; }`,
    js: `let segAB, segCD;

function setup() {
  createCanvas(480, 280);
  segAB = new Segment(60, 200, 420, 80);
  segCD = new Segment(100, 240, 380, 40);
}

function draw() {
  background(10, 14, 20);
  segCD.x2 = mouseX;
  segCD.y2 = mouseY;

  const result = segAB.intersectionParams(segCD);

  drawSegment(segAB, "A", "B", color(192, 132, 252));
  drawSegment(segCD, "C", "D", color(248, 113, 113));

  if (result && result.valid) {
    const { t, u, x, y } = result;
    const px = segAB.x1 + t * (segAB.x2 - segAB.x1);
    const py = segAB.y1 + t * (segAB.y2 - segAB.y1);

    stroke(250, 204, 21, 90);
    strokeWeight(2);
    drawingContext.setLineDash([6, 4]);
    line(segAB.x1, segAB.y1, px, py);
    line(segCD.x1, segCD.y1, px, py);
    drawingContext.setLineDash([]);

    noStroke();
    fill(250, 204, 21, 35);
    circle(segAB.x1, segAB.y1, dist(segAB.x1, segAB.y1, px, py) * 2);
    fill(250, 204, 21);
    stroke(250, 204, 21);
    strokeWeight(2);
    circle(px, py, 18);
    noStroke();
    fill(10, 14, 20);
    textSize(11);
    textAlign(CENTER, CENTER);
    text("P", px, py);
    textAlign(LEFT, BASELINE);

    fill(232, 238, 247);
    textSize(12);
    text(\`t = \${t.toFixed(3)}  →  P = A + t(B−A)\`, 14, 18);
    text(\`u = \${u.toFixed(3)}  (sobre CD)\`, 14, 34);
    text(\`P = (\${Math.round(x)}, \${Math.round(y)})\`, 14, 50);
  } else {
    fill(148, 163, 184);
    textSize(12);
    if (!result) text("denom = 0 — segmentos paralelos", 14, 18);
    else if (result.t < 0 || result.t > 1) text(\`t = \${result.t.toFixed(3)} ∉ [0,1] — corte fuera de AB\`, 14, 18);
    else text(\`u = \${result.u.toFixed(3)} ∉ [0,1] — corte fuera de CD\`, 14, 18);
  }
}

function drawSegment(seg, la, lb, col) {
  stroke(col);
  strokeWeight(3);
  line(seg.x1, seg.y1, seg.x2, seg.y2);
  noStroke();
  fill(col);
  circle(seg.x1, seg.y1, 10);
  circle(seg.x2, seg.y2, 10);
  fill(232, 238, 247);
  textSize(13);
  text(la, seg.x1 - 14, seg.y1 - 8);
  text(lb, seg.x2 + 6, seg.y2 - 8);
}

class Segment {
  constructor(x1, y1, x2, y2) {
    this.x1 = x1; this.y1 = y1; this.x2 = x2; this.y2 = y2;
  }
  intersectionParams(other) {
    const x1 = this.x1, y1 = this.y1, x2 = this.x2, y2 = this.y2;
    const x3 = other.x1, y3 = other.y1, x4 = other.x2, y4 = other.y2;
    const denom = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
    if (denom === 0) return null;
    const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / denom;
    const u = -((x1 - x2) * (y1 - y3) - (y1 - y2) * (x1 - x3)) / denom;
    const x = x1 + t * (x2 - x1);
    const y = y1 + t * (y2 - y1);
    const valid = t >= 0 && t <= 1 && u >= 0 && u <= 1;
    return { t, u, x, y, valid };
  }
}`,
  },

  "segment-circle": {
    zipName: "segment-intersectsCircle",
    html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Segment — intersectsCircle</title>
  <link rel="stylesheet" href="style.css">
  <script src="https://cdn.jsdelivr.net/npm/p5@1.9.4/lib/p5.min.js"></script>
</head>
<body><script src="sketch.js"></script></body>
</html>`,
    css: `html, body { margin: 0; background: #0a0e14; cursor: crosshair; }`,
    js: `let seg, circ;

function setup() {
  createCanvas(480, 280);
  seg = new Segment(50, 140, 430, 140);
  circ = new Circle(280, 140, 90);
}

function draw() {
  background(10, 14, 20);
  seg.x2 = mouseX;
  seg.y2 = mouseY;

  const hit = seg.intersectsCircle(circ);
  const q = seg.closestPointTo(circ.x, circ.y);

  strokeWeight(3);
  stroke(hit ? 250 : 192, hit ? 204 : 132, hit ? 21 : 252);
  line(seg.x1, seg.y1, seg.x2, seg.y2);

  noStroke();
  fill(192, 132, 252);
  circle(seg.x1, seg.y1, 10);
  circle(seg.x2, seg.y2, 10);

  fill(hit ? 250 : 56, hit ? 204 : 189, hit ? 21 : 248, hit ? 55 : 45);
  stroke(hit ? 250 : 56, hit ? 204 : 189, hit ? 21 : 248);
  strokeWeight(2);
  circ.draw();

  stroke(148, 163, 184, 120);
  strokeWeight(1);
  line(circ.x, circ.y, q.x, q.y);
  fill(250, 204, 21);
  noStroke();
  circle(q.x, q.y, 12);

  fill(232, 238, 247);
  textSize(13);
  text(hit ? "toca el círculo" : "sin tocar", 14, 22);
}

class Segment {
  constructor(x1, y1, x2, y2) {
    this.x1 = x1; this.y1 = y1; this.x2 = x2; this.y2 = y2;
  }
  get dx() { return this.x2 - this.x1; }
  get dy() { return this.y2 - this.y1; }
  get lengthSq() { return this.dx * this.dx + this.dy * this.dy; }
  closestPointTo(x, y) {
    const len2 = this.lengthSq;
    let t = 0;
    if (len2 > 0) {
      t = ((x - this.x1) * this.dx + (y - this.y1) * this.dy) / len2;
      t = constrain(t, 0, 1);
    }
    return { x: this.x1 + t * this.dx, y: this.y1 + t * this.dy };
  }
  intersectsCircle(c) {
    const q = this.closestPointTo(c.x, c.y);
    const dx = c.x - q.x, dy = c.y - q.y;
    return dx * dx + dy * dy <= c.r * c.r;
  }
}

class Circle {
  constructor(x, y, d) { this.x = x; this.y = y; this.d = d; }
  get r() { return this.d / 2; }
  draw() { window.circle(this.x, this.y, this.d); }
}`,
  },

  "segment-rectangle": {
    zipName: "segment-intersectsRect",
    html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Segment — intersectsRect</title>
  <link rel="stylesheet" href="style.css">
  <script src="https://cdn.jsdelivr.net/npm/p5@1.9.4/lib/p5.min.js"></script>
</head>
<body><script src="sketch.js"></script></body>
</html>`,
    css: `html, body { margin: 0; background: #0a0e14; cursor: crosshair; }`,
    js: `let seg, box;

function setup() {
  createCanvas(480, 280);
  seg = new Segment(40, 200, 440, 80);
  box = new Rectangle(170, 85, 180, 110);
}

function draw() {
  background(10, 14, 20);
  seg.x2 = mouseX;
  seg.y2 = mouseY;

  const hit = seg.intersectsRect(box);

  noStroke();
  fill(hit ? 250 : 74, hit ? 204 : 222, hit ? 21 : 128, hit ? 45 : 30);
  box.draw();

  strokeWeight(3);
  stroke(hit ? 250 : 192, hit ? 204 : 132, hit ? 21 : 252);
  line(seg.x1, seg.y1, seg.x2, seg.y2);

  noStroke();
  fill(192, 132, 252);
  circle(seg.x1, seg.y1, 10);
  circle(seg.x2, seg.y2, 10);

  fill(232, 238, 247);
  textSize(13);
  text(hit ? "cruza el rect" : "sin cruce", 14, 22);
}

class Segment {
  constructor(x1, y1, x2, y2) {
    this.x1 = x1; this.y1 = y1; this.x2 = x2; this.y2 = y2;
  }
  get dx() { return this.x2 - this.x1; }
  get dy() { return this.y2 - this.y1; }
  intersectsRect(r) {
    let t0 = 0, t1 = 1;
    const dx = this.dx, dy = this.dy;
    const p = [-dx, dx, -dy, dy];
    const q = [this.x1 - r.x, r.x + r.w - this.x1, this.y1 - r.y, r.y + r.h - this.y1];
    for (let i = 0; i < 4; i++) {
      if (p[i] === 0) {
        if (q[i] < 0) return false;
      } else {
        const t = q[i] / p[i];
        if (p[i] < 0) {
          if (t > t1) return false;
          if (t > t0) t0 = t;
        } else {
          if (t < t0) return false;
          if (t < t1) t1 = t;
        }
      }
    }
    return true;
  }
}

class Rectangle {
  constructor(x, y, w, h) { this.x = x; this.y = y; this.w = w; this.h = h; }
  draw() { window.rect(this.x, this.y, this.w, this.h); }
}`,
  },
};
