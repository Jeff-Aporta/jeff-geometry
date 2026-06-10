# Jeff Geometry

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Canvas](https://img.shields.io/badge/Canvas-2D-4ade80?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

Librería **JavaScript pura** para **Vec2**, **Rectangle**, **Circle** y **Segment** — hitboxes y colisiones 2D sin p5.js ni motores de física.

**Demo en vivo:** [https://jeff-aporta.github.io/jeff-geometry/](https://jeff-aporta.github.io/jeff-geometry/)

## Tutorial en video

Tutorial completo (~34 min) del canal Jeff Aporta — construimos cada clase desde cero con live coding, animaciones y demos interactivas.

[![Jeff Geometry — Colisiones 2D en JavaScript](https://img.youtube.com/vi/My3emy3Szqs/hqdefault.jpg)](https://www.youtube.com/watch?v=My3emy3Szqs)

**Ver en YouTube:** [https://www.youtube.com/watch?v=My3emy3Szqs](https://www.youtube.com/watch?v=My3emy3Szqs)

> Usada en [Flappy Bird (Jeff Aporta)](https://jeff-aporta.github.io/flappy-bird/) para colisiones círculo–rectángulo en tiempo real.

## Características

- **Cuatro primitivas** listas para juegos 2D: punto/vector, AABB, disco y segmento
- **Colisiones O(1)** — `containsPoint`, `intersects`, `intersectsRect`, `intersectsSegment`, Liang–Barsky
- **Sin dependencias** en runtime — un solo `<script>` desde CDN o copia local
- **Landing interactiva** — catálogo por método, fórmulas KaTeX, demos canvas y descarga ZIP por ejemplo
- **Deep links** — `?s=rectangle-intersect` abre un método concreto

## Inicio rápido (CDN)

```html
<script src="https://cdn.jsdelivr.net/gh/Jeff-Aporta/jeff-geometry@1.0.0/dist/jeff-geometry.js"></script>
<script>
  const { Circle, Rectangle, Vec2, Segment } = JeffGeometry;

  const bird = new Circle(100, 200, 48);
  const pipe = new Rectangle(300, 0, 60, 400);

  console.log(bird.intersectsRect(pipe)); // true | false
  console.log(Vec2.from(3, 4).distSq(Vec2.from(0, 0))); // 25
</script>
```

## API

| Clase | Métodos principales |
|-------|---------------------|
| **Vec2** | `from`, `clone`, `add`, `addXY`, `dist`, `distSq` |
| **Rectangle** | `move`, `moveTo`, `resize`, `vertices`, `containsPoint`, `intersects`, `intersectsSegment`, `union` |
| **Circle** | `move`, `moveTo`, `resize`, `containsPoint`, `toRect`, `intersectsRect`, `intersectsSegment` |
| **Segment** | `fromPoints`, `closestPointTo`, `intersectsSegment`, `intersectionPoint`, `intersectsCircle`, `intersectsRect` |

Todas las pruebas de colisión son **O(1)**; el coste constante varía según el par de formas.

## Estructura del proyecto

```
jeff-geometry/
├── index.html              # Landing SPA (GitHub Pages)
├── presentation/           # React + MUI — catálogo y demos
│   ├── App.jsx
│   ├── catalog.js          # Métodos, LaTeX y metadatos
│   └── sketch-packages.js  # Demos p5 embebidas
├── src/                    # Librería fuente
│   ├── Vec2.js
│   ├── Rectangle.js
│   ├── Circle.js
│   ├── Segment.js
│   └── index.js            # export JeffGeometry
├── dist/                   # Build para CDN (jeff-geometry.js)
├── scripts/build.js
└── tests/run.js
```

## Landing (GitHub Pages)

Un solo `index.html` en la raíz — React + MUI + Babel, sin bundler en producción.

| URL | Vista |
|-----|-------|
| `?` o `?s=home` | Catálogo completo |
| `?s=rectangle` | Sección Rectangle |
| `?s=circle-contains` | Método con demo, fórmula y código |

Cada método incluye: fórmula KaTeX, demo canvas interactiva, enlace al sketch p5.js del canal y modal para copiar código.

## Desarrollo local

```bash
npm install   # opcional — build y tests no requieren deps externas
npm run build # regenera dist/jeff-geometry.js
npm test      # pruebas de colisión
```

Sirve la raíz con cualquier servidor estático (Live Server, `npx serve`, etc.).

## Publicación

```bash
git remote add origin https://github.com/Jeff-Aporta/jeff-geometry.git
git push -u origin master
git tag v1.0.0 && git push origin v1.0.0
```

GitHub Pages se despliega automáticamente con `.github/workflows/pages.yml` al hacer push a `master`.

## Enlaces

| Recurso | URL |
|---------|-----|
| Demo | https://jeff-aporta.github.io/jeff-geometry/ |
| Repositorio | https://github.com/Jeff-Aporta/jeff-geometry |
| CDN jsDelivr | https://cdn.jsdelivr.net/gh/Jeff-Aporta/jeff-geometry@1.0.0/dist/jeff-geometry.js |
| Tutorial YouTube | https://www.youtube.com/watch?v=My3emy3Szqs |
| Flappy Bird | https://jeff-aporta.github.io/flappy-bird/ |
| WhatsApp | https://wa.link/1tmqmt |
| Telegram | https://t.me/jeffAporta |

## Licencia

MIT — Jeffrey Agudelo / [Jeff Aporta Programación](https://www.youtube.com/@JeffAporta)
