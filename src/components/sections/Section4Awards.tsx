import { awards, awardsSummary, type AwardLevel } from '../../data'

type LevelConfig = {
  label: string
  levelClass: string
  headerBg: string
  headerColor: string
  borderColor: string
  dotColor: string
}

const levelConfigs: Record<AwardLevel, LevelConfig> = {
  national: {
    label: 'National',
    levelClass: 'lvl-national',
    headerBg: 'var(--gold-light)',
    headerColor: 'var(--gold)',
    borderColor: 'var(--gold)',
    dotColor: 'var(--gold)',
  },
  state: {
    label: 'State',
    levelClass: 'lvl-state',
    headerBg: 'var(--violet-light)',
    headerColor: 'var(--violet)',
    borderColor: 'var(--violet)',
    dotColor: 'var(--violet)',
  },
  regional: {
    label: 'Regional',
    levelClass: 'lvl-regional',
    headerBg: 'var(--blue-light)',
    headerColor: 'var(--blue)',
    borderColor: 'var(--blue)',
    dotColor: 'var(--blue)',
  },
  local: {
    label: 'Local',
    levelClass: 'lvl-local',
    headerBg: '#F3F4F6',
    headerColor: '#6B7280',
    borderColor: '#D1D5DB',
    dotColor: '#9CA3AF',
  },
}

const levelOrder: AwardLevel[] = ['national', 'state', 'regional', 'local']

export default function Section4Awards() {
  const byLevel = levelOrder.map((lvl) => ({
    ...levelConfigs[lvl],
    level: lvl,
    items: awards.filter((a) => a.level === lvl),
  }))

  return (
    <div className="section-card reveal reveal-delay-4">
      <div className="section-eyebrow">Section 4</div>
      <h2 className="section-heading">Awards &amp; Recognition</h2>

      <span
        className="rating-tag awards-pulse-tag"
        style={{ background: 'var(--gold-light)', color: 'var(--gold)' }}
      >
        ✦ Nationally Distinguished
      </span>

      <div className="awards-grid">
        {byLevel.map(({ level, label, headerBg, headerColor, borderColor, dotColor, items }) => (
          <div
            className="award-column"
            key={level}
            style={{ borderTopColor: borderColor }}
          >
            <div
              className="award-col-header"
              style={{ background: headerBg, color: headerColor }}
            >
              <span className="award-col-label">{label}</span>
              <span
                className="award-col-count"
                style={{ background: headerColor, color: '#fff' }}
              >
                {items.length}
              </span>
            </div>

            <div className="award-col-items">
              {items.length === 0 ? (
                <div className="award-empty">—</div>
              ) : (
                items.map((award, i) => (
                  <div className="award-item" key={i}>
                    <span className="award-dot" style={{ background: dotColor }} />
                    <span className="award-name">{award.name}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="awards-summary-box">
        <p className="body-text">{awardsSummary}</p>
      </div>

      <style>{`
        .awards-pulse-tag {
          animation: pulseGoldGlow 2.5s ease infinite;
        }
        .awards-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
          margin-bottom: 14px;
        }
        .award-column {
          border: 1px solid var(--border-soft);
          border-top: 3px solid;
          border-radius: var(--radius-md);
          overflow: hidden;
          background: var(--bg-card);
        }
        .award-col-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 14px;
        }
        .award-col-label {
          font-family: var(--font-mono);
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .award-col-count {
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 700;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .award-col-items {
          padding: 10px 14px 14px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .award-item {
          display: flex;
          gap: 10px;
          align-items: flex-start;
        }
        .award-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          flex-shrink: 0;
          margin-top: 7px;
        }
        .award-name {
          font-family: var(--font-body);
          font-size: 14px;
          color: var(--ink);
          line-height: 1.55;
        }
        .award-empty {
          font-family: var(--font-mono);
          font-size: 13px;
          color: var(--muted-light);
          padding: 4px 0;
        }
        .awards-summary-box {
          background: var(--bg-inset);
          border: 1px solid var(--border-soft);
          border-radius: var(--radius-md);
          padding: 14px;
        }
      `}</style>
    </div>
  )
}
