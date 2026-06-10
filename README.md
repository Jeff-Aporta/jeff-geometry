# Jeff Geometry

Librería JavaScript pura para **Vec2**, **Rectangle**, **Circle** y **Segment** — hitboxes y colisiones 2D sin p5.js.

Usada en [Flappy Bird (Jeff Aporta)](https://jeff-aporta.github.io/flappy-bird/) y documentada en el tutorial de geometría del canal.

## CDN (jsDelivr)

```html
<script src="https://cdn.jsdelivr.net/gh/Jeff-Aporta/jeff-geometry@1.0.0/dist/jeff-geometry.js"></script>
<script>
  const { Circle, Rectangle, Vec2 } = JeffGeometry;
  const bird = new Circle(100, 200, 48);
  const pipe = new Rectangle(300, 0, 60, 400);
  console.log(bird.intersectsRect(pipe));
</script>
```

## API

### Vec2
`from`, `clone`, `add`, `addXY`, `dist`, `distSq`

### Rectangle
`move`, `moveTo`, `resize`, `vertices`, `containsPoint`, `intersects`, `intersectsSegment`, `union`

### Circle
`move`, `moveTo`, `resize`, `containsPoint`, `toRect`, `intersectsRect`, `intersectsSegment`

### Segment
`fromPoints`, `closestPointTo`, `intersectsSegment`, `intersectionPoint`, `intersectsCircle`, `intersectsRect`

Todas las pruebas de colisión son **O(1)**; el coste constante varía — ver `projects/tutoriales/geometry-cap01/complejidad-intersecciones.md`.

## Publicar (GitHub + jsDelivr)

```bash
cd repos/jeff-geometry
git remote add origin https://github.com/Jeff-Aporta/jeff-geometry.git
git push -u origin master
git tag v1.0.0 && git push origin v1.0.0
```

En GitHub: **Settings → Pages → GitHub Actions** (workflow despliega la raíz del repo).

Landing: https://jeff-aporta.github.io/jeff-geometry/

## Landing (SPA)

Un solo `index.html` en la raíz — React + MUI + Babel (sin `crossorigin` en scripts).

Navegación con query param **`s`**:
- `?` o `?s=home` — todo el catálogo
- `?s=rectangle` / `?s=circle` — sección
- `?s=rectangle-intersect` — método concreto (deep link)

## Desarrollo

```bash
npm run build
npm test
```

## Licencia

MIT — Jeffrey Agudelo / Jeff Aporta Programación
