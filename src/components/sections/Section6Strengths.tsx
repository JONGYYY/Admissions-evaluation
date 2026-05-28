import { strengths } from '../../data'

export default function Section6Strengths() {
  return (
    <div className="section-card reveal reveal-delay-6">
      <div className="section-eyebrow">Section 6</div>
      <h2 className="section-heading">Top Strengths</h2>

      <div className="strengths-grid">
        {strengths.map((s, i) => (
          <div
            className={`strength-card ${i === 4 ? 'strength-card--full' : ''}`}
            key={i}
            style={{ animationDelay: `${0.08 * i}s` }}
          >
            <div className="strength-card-top">
              <div className="strength-num">{String(i + 1).padStart(2, '0')}</div>
              <h3 className="strength-title">{s.title}</h3>
            </div>
            <ul className="strength-bullets">
              {s.bullets.map((b, j) => (
                <li key={j} className="strength-bullet">
                  <span className="strength-star">✦</span>
                  <span className="strength-bullet-text">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <style>{`
        .strengths-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
        }
        .strength-card {
          background: var(--bg-card);
          border: 1px solid var(--border-soft);
          border-left: 3px solid var(--green);
          border-radius: var(--radius-md);
          padding: 18px;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          animation: fadeUp 0.4s ease both;
        }
        .strength-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }
        .strength-card--full {
          grid-column: 1 / -1;
        }
        .strength-card-top {
          display: flex;
          gap: 10px;
          align-items: flex-start;
          margin-bottom: 12px;
        }
        .strength-num {
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 600;
          color: var(--green);
          margin-top: 3px;
          flex-shrink: 0;
          opacity: 0.75;
        }
        .strength-title {
          font-family: var(--font-display);
          font-size: 16px;
          font-weight: 500;
          color: var(--ink);
          line-height: 1.35;
        }
        .strength-bullets {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 7px;
          padding-left: 4px;
        }
        .strength-bullet {
          display: flex;
          gap: 9px;
          align-items: flex-start;
        }
        .strength-star {
          font-size: 10px;
          color: var(--green);
          flex-shrink: 0;
          margin-top: 5px;
        }
        .strength-bullet-text {
          font-family: var(--font-body);
          font-size: 14px;
          color: var(--muted);
          line-height: 1.65;
        }
      `}</style>
    </div>
  )
}
