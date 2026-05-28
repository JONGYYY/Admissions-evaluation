import { redFlags } from '../../data'

export default function Section7RedFlags() {
  return (
    <div className="section-card reveal reveal-delay-7" style={{ background: '#FFFBF5' }}>
      <div className="section-eyebrow">Section 7</div>
      <h2 className="section-heading" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span className="flag-warning-icon">⚠</span>
        Red Flags &amp; Areas to Address
      </h2>

      <div className="flags-list">
        {redFlags.map((flag, i) => (
          <div
            className="flag-card"
            key={i}
            style={{ borderLeftColor: flag.severityColor }}
          >
            <div className="flag-card-header">
              <div className="flag-severity-dot" style={{ background: flag.severityColor }} />
              <h3 className="flag-title">{flag.title}</h3>
              <span
                className="flag-severity-tag"
                style={{ background: flag.severityColor + '22', color: flag.severityColor }}
              >
                {flag.severity}
              </span>
            </div>

            <ul className="flag-bullets">
              {flag.notes.map((note, j) => (
                <li key={j} className="flag-bullet">
                  <span className="flag-bullet-icon" style={{ color: flag.severityColor }}>›</span>
                  <span className="flag-note-text">{note}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <style>{`
        .flag-warning-icon {
          font-size: 16px;
          color: var(--amber);
        }
        .flags-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .flag-card {
          background: var(--bg-card);
          border: 1px solid var(--border-soft);
          border-left: 3px solid;
          border-radius: var(--radius-md);
          padding: 12px 14px;
          transition: box-shadow 0.2s ease;
        }
        .flag-card:hover {
          box-shadow: var(--shadow-sm);
        }
        .flag-card-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 10px;
        }
        .flag-severity-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .flag-card {
          background: var(--bg-card);
          border: 1px solid var(--border-soft);
          border-left: 3px solid;
          border-radius: var(--radius-md);
          padding: 16px 18px;
          transition: box-shadow 0.2s ease;
        }
        .flag-title {
          font-family: var(--font-display);
          font-size: 16px;
          font-weight: 500;
          color: var(--ink);
          flex: 1;
          line-height: 1.35;
        }
        .flag-severity-tag {
          font-family: var(--font-mono);
          font-size: 11px;
          font-weight: 600;
          padding: 3px 10px;
          border-radius: var(--radius-full);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          flex-shrink: 0;
        }
        .flag-bullets {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 7px;
          padding-left: 4px;
        }
        .flag-bullet {
          display: flex;
          gap: 10px;
          align-items: flex-start;
        }
        .flag-bullet-icon {
          font-size: 16px;
          flex-shrink: 0;
          line-height: 1.5;
          font-weight: 600;
        }
        .flag-note-text {
          font-family: var(--font-body);
          font-size: 14px;
          color: var(--muted);
          line-height: 1.68;
        }
      `}</style>
    </div>
  )
}
