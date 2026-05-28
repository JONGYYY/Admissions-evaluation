import { activities, extracurricularSummary } from '../../data'

function StarRating({ count, max = 5, color }: { count: number; max?: number; color: string }) {
  return (
    <div className="star-row" title={`Impact: ${count}/${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <svg
          key={i}
          width="18"
          height="18"
          viewBox="0 0 12 12"
          fill={i < count ? color : 'none'}
          stroke={i < count ? color : '#D1D5DB'}
          strokeWidth="1.2"
          style={i < count ? { filter: `drop-shadow(0 0 3px ${color}88)` } : {}}
        >
          <polygon points="6,1 7.5,4.5 11,5 8.5,7.5 9,11 6,9.5 3,11 3.5,7.5 1,5 4.5,4.5" />
        </svg>
      ))}
    </div>
  )
}

const tierBorderColors: Record<string, string> = {
  'tier-gold':   'var(--gold)',
  'tier-violet': 'var(--violet)',
  'tier-blue':   'var(--blue)',
  'tier-green':  'var(--green)',
  'tier-grey':   '#9CA3AF',
}

const tierStarColors: Record<string, string> = {
  'tier-gold':   'var(--gold)',
  'tier-violet': 'var(--violet)',
  'tier-blue':   'var(--blue)',
  'tier-green':  'var(--green)',
  'tier-grey':   '#9CA3AF',
}

export default function Section2Extracurricular() {
  return (
    <div className="section-card reveal reveal-delay-2">
      <div className="section-eyebrow">Section 2</div>
      <h2 className="section-heading">Extracurricular Evaluation</h2>
      <span className="rating-tag s2-pulse-tag" style={{ background: 'var(--gold-light)', color: 'var(--gold)', fontWeight: 700 }}>
        ✦ Exceptional
      </span>

      <div className="activity-list">
        {activities.map((act, i) => {
          const borderColor = tierBorderColors[act.tierClass]
          const starColor = tierStarColors[act.tierClass]
          return (
            <div
              className="activity-card"
              key={i}
              style={{ borderLeftColor: borderColor }}
            >
              <div className="activity-card-top">
                <div className="activity-meta-row">
                  <span className={`activity-tier-badge ${act.tierClass}`}>
                    {act.tierLabel}
                  </span>
                  <span className="activity-type">{act.type}</span>
                </div>
                <StarRating count={act.impact} color={starColor} />
              </div>

              <div className="activity-name">{act.name}</div>

              <div className="activity-desc-bullets">
                {act.description.split('. ').filter(Boolean).map((sentence, j) => (
                  <div className="activity-desc-bullet" key={j}>
                    <span className="bullet-dot" style={{ background: borderColor }} />
                    <span className="activity-desc-text">{sentence.replace(/\.$/, '')}.</span>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* Overall summary */}
      <div className="overall-summary-box">
        <div className="overall-summary-label">Overall Assessment</div>
        <ul className="overall-bullets">
          {extracurricularSummary.map((point, i) => (
            <li key={i} className="overall-bullet-item">
              <span className="overall-bullet-icon">▸</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 14px;
        }
        .activity-card {
          background: var(--bg-inset);
          border: 1px solid var(--border-soft);
          border-left: 3px solid;
          border-radius: var(--radius-md);
          padding: 12px 14px;
          transition: box-shadow 0.2s ease;
        }
        .activity-card:hover {
          box-shadow: var(--shadow-md);
        }
        .activity-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 6px;
          gap: 8px;
        }
        .activity-meta-row {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }
        .s2-pulse-tag {
          animation: pulseGoldGlow 2.5s ease infinite;
        }
        .activity-tier-badge {
          font-family: var(--font-mono);
          font-size: 11px;
          font-weight: 700;
          padding: 4px 12px;
          border-radius: var(--radius-full);
          text-transform: uppercase;
          letter-spacing: 0.07em;
        }
        .tier-gold.activity-tier-badge {
          background: var(--gold-light);
          color: var(--gold);
          box-shadow: 0 0 14px rgba(217,119,6,0.4);
          animation: pulseGoldGlow 2.5s ease infinite;
        }
        .tier-violet.activity-tier-badge {
          background: var(--violet-light);
          color: var(--violet);
          box-shadow: 0 0 12px rgba(124,58,237,0.35);
          animation: pulseVioletGlow 2.5s ease infinite;
        }
        .activity-type {
          font-family: var(--font-body);
          font-size: 12.5px;
          color: var(--muted);
        }
        .star-row {
          display: flex;
          gap: 3px;
          flex-shrink: 0;
        }
        .activity-name {
          font-family: var(--font-display);
          font-size: 17px;
          font-weight: 500;
          color: var(--ink);
          margin-bottom: 10px;
          line-height: 1.3;
        }
        .activity-desc-bullets {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .activity-desc-bullet {
          display: flex;
          gap: 8px;
          align-items: flex-start;
        }
        .bullet-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          flex-shrink: 0;
          margin-top: 7px;
        }
        .activity-desc-text {
          font-family: var(--font-body);
          font-size: 14px;
          color: var(--muted);
          line-height: 1.65;
        }
        .overall-summary-box {
          background: var(--ink);
          border-radius: var(--radius-md);
          padding: 14px 16px;
          margin-top: 4px;
        }
        .overall-summary-label {
          font-family: var(--font-mono);
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 10px;
        }
        .overall-bullets {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 7px;
        }
        .overall-bullet-item {
          display: flex;
          gap: 10px;
          align-items: flex-start;
          font-family: var(--font-body);
          font-size: 12.5px;
          color: rgba(255,255,255,0.85);
          line-height: 1.6;
        }
        .overall-bullet-icon {
          color: var(--gold);
          font-size: 10px;
          margin-top: 4px;
          flex-shrink: 0;
        }
      `}</style>
    </div>
  )
}
