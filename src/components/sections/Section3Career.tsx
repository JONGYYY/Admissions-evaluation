import { careerContent } from '../../data'

const subsections = [
  {
    key: 'doingWell' as const,
    label: 'What the student is doing well',
    icon: '✦',
    color: 'var(--green)',
    bg: 'var(--green-light)',
  },
  {
    key: 'differentiated' as const,
    label: 'How the student is differentiated',
    icon: '◆',
    color: 'var(--teal)',
    bg: 'var(--teal-light)',
  },
  {
    key: 'narrativeMeaning' as const,
    label: 'Narrative & trajectory meaning',
    icon: '▲',
    color: 'var(--violet)',
    bg: 'var(--violet-light)',
  },
]

export default function Section3Career() {
  return (
    <div className="section-card reveal reveal-delay-3">
      <div className="section-eyebrow">Section 3</div>
      <h2 className="section-heading">Career Readiness</h2>

      <span
        className="rating-tag career-pulse-tag"
        style={{ background: 'var(--green-light)', color: 'var(--green)' }}
      >
        Well-Developed
      </span>

      <div className="career-subsections">
        {subsections.map(({ key, label, icon, color, bg }) => (
          <div className="career-sub" key={key}>
            <div className="career-sub-header" style={{ borderLeftColor: color }}>
              <span className="career-sub-icon" style={{ color }}>{icon}</span>
              <span className="career-sub-label">{label}</span>
            </div>
            <div className="career-sub-body" style={{ background: bg + '55' }}>
              {careerContent[key].map((point, i) => (
                <div className="career-point" key={i}>
                  <span className="career-point-dot" style={{ background: color }} />
                  <p className="body-text">{point}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .career-pulse-tag {
          animation: pulseGlow 2.8s ease infinite;
        }
        .career-subsections {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .career-sub {
          border-radius: var(--radius-md);
          overflow: hidden;
          border: 1px solid var(--border-soft);
        }
        .career-sub-header {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 11px 16px;
          border-left: 3px solid;
          background: var(--bg-card);
        }
        .career-sub-icon {
          font-size: 13px;
          line-height: 1;
        }
        .career-sub-label {
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          color: var(--ink);
        }
        .career-sub-body {
          padding: 14px 16px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .career-point {
          display: flex;
          gap: 12px;
          align-items: flex-start;
        }
        .career-point-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          flex-shrink: 0;
          margin-top: 8px;
        }
      `}</style>
    </div>
  )
}
