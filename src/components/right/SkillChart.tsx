import { useEffect, useRef, useState } from 'react'
import { sections } from '../../data'

const SIZE = 320
const CENTER = SIZE / 2
const MAX_R = 100
const N = 7

function heptagonPoints(radius: number, offsetAngle = -Math.PI / 2): [number, number][] {
  return Array.from({ length: N }, (_, i) => {
    const angle = offsetAngle + (i * 2 * Math.PI) / N
    return [CENTER + radius * Math.cos(angle), CENTER + radius * Math.sin(angle)]
  })
}

function pointsToPath(pts: [number, number][]): string {
  return pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`).join(' ') + ' Z'
}

function interpolatedPath(points: [number, number][], t: number): string {
  return pointsToPath(points.map(([x, y]) => [
    CENTER + (x - CENTER) * t,
    CENTER + (y - CENTER) * t,
  ]))
}

// Full wedge from center spanning between two adjacent axis midpoints
function slicePath(i: number, outerPts: [number, number][]): string {
  const prev = outerPts[(i - 1 + N) % N]
  const curr = outerPts[i]
  // Midpoints on the outer ring edges adjacent to this axis
  const halfPrev: [number, number] = [(CENTER + prev[0]) / 2, (CENTER + prev[1]) / 2]
  const halfNext: [number, number] = [(CENTER + curr[0]) / 2, (CENTER + curr[1]) / 2]
  return (
    `M${CENTER},${CENTER} ` +
    `L${halfPrev[0].toFixed(1)},${halfPrev[1].toFixed(1)} ` +
    `L${prev[0].toFixed(1)},${prev[1].toFixed(1)} ` +
    `L${curr[0].toFixed(1)},${curr[1].toFixed(1)} ` +
    `L${halfNext[0].toFixed(1)},${halfNext[1].toFixed(1)} Z`
  )
}

export default function SkillChart() {
  const [progress, setProgress] = useState(0)
  const [hovered, setHovered] = useState<number | null>(null)
  const rafRef = useRef<number>()

  useEffect(() => {
    const start = performance.now()
    const duration = 900
    const animate = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      setProgress(1 - Math.pow(1 - t, 3))
      if (t < 1) rafRef.current = requestAnimationFrame(animate)
    }
    rafRef.current = requestAnimationFrame(animate)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [])

  const gridLevels = [0.2, 0.4, 0.6, 0.8, 1.0]

  const skillPoints: [number, number][] = sections.map((s, i) => {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / N
    const r = MAX_R * (s.rating / 5)
    return [CENTER + r * Math.cos(angle), CENTER + r * Math.sin(angle)]
  })

  const outerPoints = heptagonPoints(MAX_R)
  const labelPositions = heptagonPoints(MAX_R + 30)

  return (
    <div className="skill-chart-wrap">
      <svg
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        style={{ overflow: 'visible' }}
      >
        {/* ── All decorative elements: pointerEvents none ── */}

        {/* Hover glow fill */}
        {hovered !== null && (
          <path
            d={slicePath(hovered, outerPoints)}
            fill={`${sections[hovered].color}22`}
            stroke={sections[hovered].color}
            strokeWidth="1"
            strokeOpacity="0.35"
            style={{ pointerEvents: 'none' }}
          />
        )}

        {/* Grid heptagons */}
        {gridLevels.map((lvl, i) => (
          <path key={i} d={pointsToPath(heptagonPoints(MAX_R * lvl))}
            fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1"
            style={{ pointerEvents: 'none' }} />
        ))}

        {/* Axis lines */}
        {outerPoints.map(([x, y], i) => (
          <line key={i} x1={CENTER} y1={CENTER} x2={x} y2={y}
            stroke="rgba(255,255,255,0.07)" strokeWidth="1"
            style={{ pointerEvents: 'none' }} />
        ))}

        {/* Skill fill polygon */}
        <path
          d={interpolatedPath(skillPoints, progress)}
          fill="rgba(217, 119, 6, 0.18)" stroke="var(--gold)"
          strokeWidth="1.5" strokeLinejoin="round"
          style={{ pointerEvents: 'none' }}
        />

        {/* Vertex dots */}
        {skillPoints.map(([x, y], i) => {
          const isHov = hovered === i
          return (
            <circle key={i}
              cx={CENTER + (x - CENTER) * progress}
              cy={CENTER + (y - CENTER) * progress}
              r={isHov ? 5.5 : 4}
              fill={sections[i].color}
              stroke={isHov ? '#fff' : 'rgba(255,255,255,0.3)'}
              strokeWidth={isHov ? 1.5 : 1}
              style={{ pointerEvents: 'none' }}
            />
          )
        })}

        {/* Labels + chips — no pointer events */}
        {labelPositions.map(([x, y], i) => {
          const s = sections[i]
          const dx = x - CENTER
          const dy = y - CENTER
          const anchor = dx > 6 ? 'start' : dx < -6 ? 'end' : 'middle'
          const isHov = hovered === i
          const chipW = 42, chipH = 19, chipR = 9
          const chipX = anchor === 'start' ? x : anchor === 'end' ? x - chipW : x - chipW / 2
          const nameY = dy < 0 ? y - 5 : y + 5
          const chipY = dy < 0 ? nameY - 27 : nameY + 16
          return (
            <g key={i} style={{ pointerEvents: 'none' }}>
              <text x={x} y={nameY} textAnchor={anchor}
                dominantBaseline={dy < 0 ? 'auto' : 'hanging'}
                fill={isHov ? '#fff' : 'rgba(255,255,255,0.75)'}
                fontSize={isHov ? '11.5' : '10.5'}
                fontFamily="'Outfit', sans-serif"
                fontWeight={isHov ? '600' : '500'}>
                {s.shortName}
              </text>
              <rect x={chipX} y={chipY} width={chipW} height={chipH} rx={chipR}
                fill={isHov ? s.color : `${s.color}33`} />
              <text x={chipX + chipW / 2} y={chipY + chipH / 2}
                textAnchor="middle" dominantBaseline="central"
                fill={isHov ? '#fff' : s.color}
                fontSize="10" fontFamily="'Azeret Mono', monospace" fontWeight="700">
                {s.rating.toFixed(1)}/5
              </text>
            </g>
          )
        })}

        {/* ── Hit areas: rendered LAST so they sit on top of everything ── */}
        {sections.map((s, i) => (
          <path
            key={`hit-${i}`}
            d={slicePath(i, outerPoints)}
            fill="transparent"
            style={{ cursor: 'pointer' }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => {
              const el = document.getElementById(`section-${s.id}`)
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}
          />
        ))}
      </svg>

      {/* Fixed-height hint — always reserves space so nothing shifts */}
      <div className="chart-hover-hint">
        {hovered !== null ? `↗ Go to ${sections[hovered].title}` : ''}
      </div>

      <style>{`
        .skill-chart-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          margin: 0 auto;
        }
        .chart-hover-hint {
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--gold);
          letter-spacing: 0.05em;
          opacity: 0.85;
          height: 18px;
          line-height: 18px;
          text-align: center;
          white-space: nowrap;
        }
      `}</style>
    </div>
  )
}
