/** Modal SweetAlert2 + CodeMirror + descarga ZIP del sketch. */
(function () {
  const PKGS = () => window.SKETCH_PACKAGES || {};
  const TABS = [
    { id: "html", label: "HTML", mode: "htmlmixed" },
    { id: "css", label: "CSS", mode: "css" },
    { id: "js", label: "JS", mode: "javascript" },
  ];

  let editors = {};
  let activeTab = "js";

  function destroyEditors() {
    Object.values(editors).forEach((cm) => cm && cm.toTextArea && cm.toTextArea());
    editors = {};
  }

  function showPane(tab) {
    document.querySelectorAll(".swal-cm-pane").forEach((pane) => {
      const on = pane.dataset.pane === tab;
      pane.classList.toggle("active", on);
      pane.style.display = on ? "block" : "none";
    });
  }

  function mountEditor(tab, code) {
    const ta = document.getElementById(`cm-ta-${tab}`);
    if (!ta || !window.CodeMirror) return;
    editors[tab] = CodeMirror.fromTextArea(ta, {
      mode: TABS.find((t) => t.id === tab).mode,
      theme: "vscode-dark",
      lineNumbers: true,
      lineWrapping: true,
      tabSize: 2,
      readOnly: true,
    });
    editors[tab].setValue(code);
    editors[tab].setSize("100%", 340);
  }

  function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll(".swal-cm-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tab);
    });
    showPane(tab);
    const cm = editors[tab];
    if (cm) requestAnimationFrame(() => cm.refresh());
  }

  async function downloadZip(pkg) {
    if (!window.JSZip) return;
    const zip = new JSZip();
    const folder = zip.folder(pkg.zipName);
    folder.file("index.html", pkg.html);
    folder.file("style.css", pkg.css);
    folder.file("sketch.js", pkg.js);
    const blob = await zip.generateAsync({ type: "blob" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${pkg.zipName}.zip`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  window.openSketchCodeModal = function (demoId, title) {
    const pkg = PKGS()[demoId];
    if (!pkg || !window.Swal) return;

    activeTab = "js";
    const tabBtns = TABS.map(
      (t) => `<button type="button" class="swal-cm-tab${t.id === "js" ? " active" : ""}" data-tab="${t.id}">${t.label}</button>`
    ).join("");
    const areas = TABS.map(
      (t) => `<div class="swal-cm-pane${t.id === "js" ? " active" : ""}" data-pane="${t.id}" style="display:${t.id === "js" ? "block" : "none"}"><textarea id="cm-ta-${t.id}" class="cm-ta"></textarea></div>`
    ).join("");

    Swal.fire({
      title: title || "Código del sketch",
      html: `<p class="swal-cm-hint">HTML · CSS · sketch.js (p5.js) — listo para ejecutar en local</p>
        <div class="swal-cm-tabs">${tabBtns}</div>
        <div class="swal-cm-host">${areas}</div>`,
      width: 920,
      background: "#1e1e1e",
      color: "#d4d4d4",
      showConfirmButton: false,
      showCloseButton: true,
      showDenyButton: true,
      denyButtonText: "Descargar ZIP",
      customClass: {
        popup: "swal-geom-popup",
        denyButton: "swal-geom-deny",
        closeButton: "swal-geom-close",
      },
      didOpen: () => {
        TABS.forEach((t) => mountEditor(t.id, pkg[t.id]));
        showPane(activeTab);
        document.querySelectorAll(".swal-cm-tab").forEach((btn) => {
          btn.addEventListener("click", () => switchTab(btn.dataset.tab));
        });
      },
      willClose: destroyEditors,
    }).then((res) => {
      if (res.isDenied) downloadZip(pkg);
    });
  };
})();
