// The same implicit surface as the C++ plugin. Completing the square gives
// (x² − 2.5)² + (y² − 2.5)² + (z² − 2.5)² = 3 × 2.5² − 11.8.
// Solve along each axis and keep the most face-on sampling grid at each point.
export function surface() {
  const points: number[] = []
  const slope = (v: number) => v * (v * v - 2.5)
  for (let u = -19; u <= 19; u++) {
    const x = u / 8
    for (let v = -19; v <= 19; v++) {
      const y = v / 8
      const d = 6.95 - (x * x - 2.5) ** 2 - (y * y - 2.5) ** 2
      if (d < 0) continue
      for (const root of [2.5 + Math.sqrt(d), 2.5 - Math.sqrt(d)]) {
        if (root <= 0) continue
        for (const z of [Math.sqrt(root), -Math.sqrt(root)]) {
          const nx = slope(x),
            ny = slope(y),
            nz = slope(z)
          if (Math.abs(nz) < Math.max(Math.abs(nx), Math.abs(ny))) continue
          const n = Math.hypot(nx, ny, nz)
          points.push(
            x,
            y,
            z,
            nx / n,
            ny / n,
            nz / n,
            y,
            z,
            x,
            ny / n,
            nz / n,
            nx / n,
            z,
            x,
            y,
            nz / n,
            nx / n,
            ny / n
          )
        }
      }
    }
  }
  return new Float32Array(points)
}

export const rest = { yaw: -0.57, pitch: 0.42 }

export const plane = 440
export function projectSurface(
  points: Float32Array,
  a: number,
  b: number,
  plot: (x: number, y: number, radius: number, opacity: number) => void
) {
  const size = plane
  const c = Math.cos(a),
    s = Math.sin(a),
    p = Math.cos(b),
    q = Math.sin(b)
  for (let i = 0; i < points.length; i += 6) {
    const x = points[i],
      y = points[i + 1],
      z = points[i + 2]
    const depth = z * c - x * s
    const nz = points[i + 5] * c - points[i + 3] * s
    const facing = points[i + 4] * q + nz * p
    if (facing < -0.14) continue
    const px = ((x * c + z * s) * size) / 7.65 + size / 2
    const py = ((y * p - depth * q) * size) / 7.65 + size / 2
    const light =
      (points[i + 3] * c + points[i + 5] * s) * 0.45 +
      (points[i + 4] * p - nz * q) * 0.72
    const r = 2.8 + 1.65 * light
    const opacity = Math.min(
      1,
      0.63 + (y * q + depth * p) * 0.09 + light * 0.17
    )

    plot(px, py, r, opacity)
  }
}
