import { useId, useState } from 'react'
import { normalPdf, withinK } from '../lib/normal'

const W = 560, H = 240, PAD = 24, XMAX = 5, YMAX = normalPdf(0, 0, 0.6) * 1.1

/** Live demonstration: changing σ reshapes the curve, but ±1σ always holds the same area. */
export function NormalDemo() {
  const [sigma, setSigma] = useState(1)
  const id = useId()
  const sx = (x: number) => PAD + ((x + XMAX) / (2 * XMAX)) * (W - 2 * PAD)
  const sy = (y: number) => H - PAD - (y / YMAX) * (H - 2 * PAD)
  const pts = (a: number, b: number, n = 120) =>
    Array.from({ length: n + 1 }, (_, i) => { const x = a + ((b - a) * i) / n; return [sx(x), sy(normalPdf(x, 0, sigma))] as const })
  const line = pts(-XMAX, XMAX).map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('')
  const band = pts(-sigma, sigma, 60)
  const area = `M${sx(-sigma)} ${sy(0)}` + band.map(([x, y]) => `L${x.toFixed(1)} ${y.toFixed(1)}`).join('') + `L${sx(sigma)} ${sy(0)}Z`

  return (
    <figure className="demo">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Normal curve with mean 0 and standard deviation ${sigma.toFixed(2)}, with the area within one standard deviation shaded`}>
        <line x1={PAD} x2={W - PAD} y1={sy(0)} y2={sy(0)} className="ax" />
        {[-4, -2, 0, 2, 4].map(t => <g key={t}><line x1={sx(t)} x2={sx(t)} y1={sy(0)} y2={sy(0) + 5} className="ax" /><text x={sx(t)} y={sy(0) + 19} textAnchor="middle" className="tick">{t}</text></g>)}
        <path d={area} className="band" />
        <path d={line} className="curve" />
        <line x1={sx(-sigma)} x2={sx(-sigma)} y1={sy(0)} y2={sy(normalPdf(sigma, 0, sigma))} className="guide" />
        <line x1={sx(sigma)} x2={sx(sigma)} y1={sy(0)} y2={sy(normalPdf(sigma, 0, sigma))} className="guide" />
        <text x={sx(0)} y={sy(0) - 8} textAnchor="middle" className="anno">μ ± σ</text>
      </svg>
      <figcaption>
        <label htmlFor={id}>Standard deviation σ = <b>{sigma.toFixed(2)}</b></label>
        <input id={id} type="range" min="0.6" max="2" step="0.05" value={sigma} onChange={e => setSigma(+e.target.value)} />
        <p>The shaded band always holds <b>{(withinK(1) * 100).toFixed(2)}%</b> of the probability. A larger σ only stretches it.</p>
      </figcaption>
    </figure>
  )
}
