/** Rendimiento en galería vs. vista dedicada / ZIP descargado. */
(function () {
  const GALLERY_FPS = 25;

  window.GeometryPerf = {
    GALLERY_FPS,
    GALLERY_FRAME_MS: 1000 / GALLERY_FPS,
    /** Galería (home / filtro lib): 25 fps, como GIF. */
    isGalleryMode(perfMode) {
      return perfMode !== "focused";
    },
  };
})();
