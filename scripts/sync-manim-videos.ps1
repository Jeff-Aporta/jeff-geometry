# Copia renders Manim -> repos/jeff-geometry/public/manim/
# Uso (desde la raíz del kit o desde jeff-geometry):
#   .\repos\jeff-geometry\scripts\sync-manim-videos.ps1
#   .\repos\jeff-geometry\scripts\sync-manim-videos.ps1 -Quality h
param(
  [ValidateSet("l", "m", "h")]
  [string]$Quality = "m"
)

$geomRoot = Resolve-Path (Join-Path $PSScriptRoot "..")
$kitRoot = Resolve-Path (Join-Path $geomRoot "..\..")
$manimMedia = Join-Path $kitRoot "tools\manim\examples\media\videos"
$dest = Join-Path $geomRoot "public\manim"
New-Item -ItemType Directory -Force -Path $dest | Out-Null

$qualityDir = switch ($Quality) {
  "l" { "480p15" }
  "h" { "1080p60" }
  default { "720p30" }
}

# carpeta_manim/subcarpeta -> nombre estable en public/manim
$map = [ordered]@{
  "04_point_in_rect"       = @{ Scene = "PointInRect";          Out = "rectangle-collidePoint.mp4" }
  "06_point_in_circle"     = @{ Scene = "PointInCircle";        Out = "circle-collidePoint.mp4" }
  "07_rect_intersect"      = @{ Scene = "RectIntersect";        Out = "rectangle-intersect.mp4" }
  "08_rect_union"          = @{ Scene = "RectUnion";            Out = "rectangle-union.mp4" }
  "09_circle_rect_collision" = @{ Scene = "CircleRectCollision"; Out = "circle-collideRect.mp4" }
  "05_circle_radius"       = @{ Scene = "CircleRadius";         Out = "circle-resize.mp4" }
  "03_rect_aabb"           = @{ Scene = "RectAABB";             Out = "rectangle-vertices.mp4" }
}

$copied = 0
$missing = @()

foreach ($folder in $map.Keys) {
  $info = $map[$folder]
  $src = Join-Path $manimMedia "$folder\$qualityDir\$($info.Scene).mp4"
  $out = Join-Path $dest $info.Out
  if (Test-Path $src) {
    Copy-Item $src $out -Force
    Write-Host "OK  $($info.Out) <- $src"
    $copied++
  } else {
    $missing += $info.Out
    Write-Host "SKIP (no render) $($info.Out) — esperado en $src"
  }
}

Write-Host ""
Write-Host "Copiados: $copied / $($map.Count)"
if ($missing.Count) {
  Write-Host "Pendientes (renderar con tools/manim/render_all.ps1):"
  $missing | ForEach-Object { Write-Host "  - $_" }
}
