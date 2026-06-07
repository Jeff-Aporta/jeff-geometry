(function () {
  const catalog = window.GEOMETRY_CATALOG;
  const params = new URLSearchParams(location.search);
  const libFilter = params.get("lib") || "all";
  const demoFilter = params.get("demo") || params.get("fn") || null;

  const els = {
    nav: document.getElementById("nav"),
    main: document.getElementById("main"),
    cdn: document.getElementById("cdn-url"),
    heroSub: document.getElementById("hero-sub"),
  };

  if (els.cdn) els.cdn.textContent = catalog.meta.cdn;

  function renderNav() {
    const links = [
      { label: "Todo", href: "?lib=all", active: libFilter === "all" && !demoFilter },
      { label: "Rectangle", href: "?lib=rectangle", active: libFilter === "rectangle" && !demoFilter },
      { label: "Circle", href: "?lib=circle", active: libFilter === "circle" && !demoFilter },
    ];
    els.nav.innerHTML = links.map((l) =>
      `<a class="nav-pill${l.active ? " active" : ""}" href="${l.href}">${l.label}</a>`
    ).join("");
  }

  function typeset(el) {
    if (window.renderMathInElement) {
      renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\(", right: "\\)", display: false },
        ],
      });
    }
  }

  function startDemo(canvas, demoId) {
    let frame = 0;
    function loop() {
      window.GeometryDemos.run(demoId, canvas, frame++);
      requestAnimationFrame(loop);
    }
    loop();
  }

  function methodCard(section, method) {
    const active = demoFilter === method.id;
    const hidden =
      (libFilter !== "all" && libFilter !== section.id) ||
      (demoFilter && demoFilter !== method.id);
    if (hidden) return "";

    return `
      <article class="method-card${active ? " highlight" : ""}" id="${method.id}">
        <header>
          <span class="method-tag">${section.title}</span>
          <h3>${method.name}</h3>
          <p class="desc">${method.desc}</p>
        </header>
        <div class="math-block">\\(${method.latex}\\)</div>
        <canvas class="demo-canvas" width="480" height="280" data-demo="${method.demo}"></canvas>
        <footer>
          <a class="sketch-link" href="${method.sketch}" target="_blank" rel="noopener">Ver sketch p5.js del canal ↗</a>
          <a class="deep-link" href="?demo=${method.id}">Enlace directo</a>
        </footer>
      </article>`;
  }

  function render() {
    renderNav();
    let html = "";
    for (const section of catalog.sections) {
      if (libFilter !== "all" && libFilter !== section.id) continue;
      if (demoFilter) {
        const m = section.methods.find((x) => x.id === demoFilter);
        if (!m) continue;
        html += `<section class="lib-section solo"><h2>${section.title} · ${m.name}</h2></section>`;
        html += methodCard(section, m);
        continue;
      }
      html += `<section class="lib-section" id="sec-${section.id}">
        <h2>${section.title}</h2>
        <p class="lib-intro">${section.intro}</p>
        <div class="method-grid">${section.methods.map((m) => methodCard(section, m)).join("")}</div>
      </section>`;
    }
    if (!html) {
      html = `<p class="empty">No hay resultados para <code>lib=${libFilter}</code> / <code>demo=${demoFilter}</code>. <a href="?lib=all">Ver todo</a></p>`;
    }
    els.main.innerHTML = html;
    typeset(els.main);
    document.querySelectorAll(".demo-canvas").forEach((c) => startDemo(c, c.dataset.demo));
    if (demoFilter) {
      const el = document.getElementById(demoFilter);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  if (demoFilter && els.heroSub) {
    els.heroSub.textContent = `Demostración: ${demoFilter}`;
  }

  render();
})();
