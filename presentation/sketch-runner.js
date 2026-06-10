/** Ejecuta sketches p5 locales — gallery 25 fps; pausa con noLoop fuera del viewport. */
(function () {
  function sketchSize() {
    return "Math.max(320, window.innerWidth), Math.max(200, window.innerHeight)";
  }

  function injectResponsiveCanvas(js) {
    return js.replace(
      /createCanvas\(\s*480\s*,\s*280\s*\)/g,
      `createCanvas(${sketchSize()})`
    );
  }

  function wrapSketchForPerf(js, perfMode) {
    let out = injectResponsiveCanvas(js);
    if (window.GeometryPerf?.isGalleryMode(perfMode)) {
      const patched = out.replace(
        /function setup\(\)\s*\{([\s\S]*?)\n\}\s*\n\nfunction draw/,
        "function setup() {$1\n  frameRate(25);\n}\n\nfunction draw"
      );
      if (patched !== out) out = patched;
    }
    return out;
  }

  function resizeBridge() {
    return `
window.addEventListener("resize", function() {
  if (typeof resizeCanvas === "function") {
    resizeCanvas(Math.max(1, window.innerWidth), Math.max(1, window.innerHeight));
  }
});`;
  }

  function visibilityBridge(demoId) {
    return `
(function() {
  var pending = null;
  function apply(cmd) {
    if (cmd === "pause" && typeof noLoop === "function") { noLoop(); pending = null; return true; }
    if (cmd === "resume" && typeof loop === "function") { loop(); pending = null; return true; }
    pending = cmd;
    return false;
  }
  window.addEventListener("message", function(e) {
    if (!e.data || e.data.sketch !== "${demoId}") return;
    apply(e.data.cmd);
  });
  var t = setInterval(function() {
    if (pending && apply(pending)) clearInterval(t);
    if (typeof loop === "function" && !pending) clearInterval(t);
  }, 40);
})();`;
  }

  function buildSrcdoc(pkg, demoId, perfMode) {
    const js = wrapSketchForPerf(pkg.js, perfMode);
    return `<!DOCTYPE html>
<html lang="es"><head>
<meta charset="UTF-8">
<style>${pkg.css}
html,body{margin:0;padding:0;overflow:hidden;width:100%;height:100%;background:#0a0e14}
canvas{display:block;margin:0;padding:0}
</style>
<script src="https://cdn.jsdelivr.net/npm/p5@1.9.4/lib/p5.min.js"><\/script>
</head><body>
<script>${js}<\/script>
<script>${resizeBridge()}<\/script>
<script>${visibilityBridge(demoId)}<\/script>
</body></html>`;
  }

  window.SketchRunner = {
    wrapSketchForPerf,

    mount(host, demoId, perfMode) {
      const pkg = window.SKETCH_PACKAGES?.[demoId];
      if (!host || !pkg) return { cleanup() {}, iframe: null };

      const iframe = document.createElement("iframe");
      iframe.className = "sketch-iframe";
      iframe.title = "Sketch p5.js";
      iframe.setAttribute("sandbox", "allow-scripts allow-same-origin");
      const blob = new Blob([buildSrcdoc(pkg, demoId, perfMode)], { type: "text/html" });
      const blobUrl = URL.createObjectURL(blob);
      iframe.src = blobUrl;
      host.appendChild(iframe);

      return {
        iframe,
        cleanup() {
          URL.revokeObjectURL(blobUrl);
          iframe.remove();
        },
      };
    },

    setPaused(iframe, demoId, paused) {
      if (!iframe?.contentWindow) return;
      iframe.contentWindow.postMessage(
        { sketch: demoId, cmd: paused ? "pause" : "resume" },
        "*"
      );
    },
  };
})();
