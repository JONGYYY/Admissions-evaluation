import { useEffect, useRef } from 'react'
import { sections } from '../../data'

interface Props {
  activeSection: number
  setActiveSection: (n: number) => void
}

export default function NavCircles({ activeSection, setActiveSection }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)

  // Observe which section is in view and update active state
  useEffect(() => {
    const observers: IntersectionObserver[] = []
    sections.forEach((s) => {
      const el = document.getElementById(`section-${s.id}`)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(s.id)
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [setActiveSection])

  const scrollTo = (id: number) => {
    const el = document.getElementById(`section-${id}`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setActiveSection(id)
  }

  return (
    <div className="nav-rail" ref={containerRef}>
      {sections.map((s, i) => {
        const isActive = activeSection === s.id
        return (
          <div className="nav-item" key={s.id}>
            {/* Connecting line above (not for first) */}
            {i > 0 && (
              <div
                className="nav-line"
                style={{ background: activeSection >= s.id ? s.color : 'var(--border)' }}
              />
            )}

            {/* Circle button */}
            <button
              className={`nav-circle ${isActive ? 'nav-circle--active' : ''}`}
              onClick={() => scrollTo(s.id)}
              title={s.title}
              style={{
                '--c': s.color,
                borderColor: isActive ? s.color : 'var(--border)',
                background: isActive ? s.color : 'var(--bg-card)',
                boxShadow: isActive ? `0 0 0 4px ${s.color}22` : 'none',
              } as React.CSSProperties}
            >
              <span
                className="nav-circle-num"
                style={{ color: isActive ? '#fff' : s.color }}
              >
                {s.id}
              </span>
            </button>

            {/* Label below circle */}
            <div className="nav-label-wrap">
              <div
                className="nav-label-title"
                style={{ color: isActive ? s.color : 'var(--muted)' }}
              >
                {s.shortName}
              </div>
              <div
                className="nav-label-rating"
                style={{ color: isActive ? s.color : 'var(--muted-light)' }}
              >
                {s.rating.toFixed(1)}/5
              </div>
            </div>
          </div>
        )
      })}

      <style>{`
        .nav-rail {
          width: 90px;
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding-top: 2px;
          padding-right: 12px;
          position: sticky;
          top: 0;
          height: fit-content;
        }
        .nav-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
        }
        .nav-line {
          width: 2px;
          height: 32px;
          border-radius: 2px;
          transition: background 0.3s ease;
        }
        .nav-circle {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          border: 2px solid;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.25s ease;
          flex-shrink: 0;
          outline: none;
        }
        .nav-circle:hover {
          transform: scale(1.08);
        }
        .nav-circle-num {
          font-family: var(--font-mono);
          font-size: 15px;
          font-weight: 600;
          line-height: 1;
          transition: color 0.25s ease;
        }
        .nav-label-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-top: 6px;
          margin-bottom: 2px;
          gap: 2px;
        }
        .nav-label-title {
          font-family: var(--font-body);
          font-size: 11px;
          font-weight: 500;
          text-align: center;
          line-height: 1.2;
          transition: color 0.25s ease;
          max-width: 76px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .nav-label-rating {
          font-family: var(--font-mono);
          font-size: 10px;
          font-weight: 400;
          transition: color 0.25s ease;
        }
      `}</style>
    </div>
  )
}
