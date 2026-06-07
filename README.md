# Jeff Geometry

Librería JavaScript pura para **Circle**, **Rectangle** y **Vec2** — hitboxes y colisiones 2D sin p5.js.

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

### Rectangle
`move`, `moveTo`, `resize`, `vertices`, `containsPoint`, `intersects`, `collideRect`, `union`

### Circle
`move`, `moveTo`, `resize`, `containsPoint`, `toRect`, `intersectsRect`, `collideRect`

## Publicar (GitHub + jsDelivr)

```bash
cd repos/jeff-geometry
git remote add origin https://github.com/Jeff-Aporta/jeff-geometry.git
git push -u origin master
git tag v1.0.0 && git push origin v1.0.0
```

En GitHub: **Settings → Pages → GitHub Actions** (workflow `.github/workflows/pages.yml` despliega `landing/`).

Landing: https://jeff-aporta.github.io/jeff-geometry/

## Landing + demos

Query params:
- `?lib=rectangle` / `?lib=circle` / `?lib=all`
- `?demo=rectangle-intersect` — enlace directo a un método

## Desarrollo

```bash
npm run build
npm test
```

## Licencia

MIT — Jeffrey Agudelo / Jeff Aporta Programación
