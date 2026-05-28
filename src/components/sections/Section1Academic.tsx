import { academicStats, academicGapText, comparisonStats } from '../../data'

export default function Section1Academic() {
  return (
    <div className="section-card reveal reveal-delay-1">
      <div className="section-eyebrow">Section 1</div>
      <h2 className="section-heading">Academic Evaluation</h2>
      <span className="rating-tag s1-pulse-tag" style={{ background: 'var(--teal-light)', color: 'var(--teal)', fontWeight: 600 }}>
        ✦ Highly Competitive
      </span>

      {/* Stat cards */}
      <div className="stat-grid">
        {academicStats.map((stat) => (
          <div className="stat-card" key={stat.label}>
            <div className="stat-label">{stat.label}</div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-note">{stat.note}</div>
            <hr className="divider" style={{ margin: '10px 0 8px' }} />
            <p className="stat-desc">{stat.description}</p>
          </div>
        ))}
      </div>

      {/* Gap text */}
      <p className="body-text-muted" style={{ marginTop: 4 }}>
        {academicGapText}
      </p>

      <hr className="divider" style={{ margin: '18px 0' }} />

      {/* Comparison section */}
      <div className="comparison-block">
        <div className="comparison-header">
          <span className="comparison-title">Comparison with Plano West averages</span>
          <span className="comparison-sub">Admitted students at competitive Texas public high schools</span>
        </div>

        <div className="stat-grid" style={{ marginTop: 12 }}>
          {comparisonStats.map((c) => (
            <div className="stat-card stat-card--comparison" key={c.label}>
              <div className="stat-label">{c.label}</div>

              <div className="cmp-row">
                <div className="cmp-col">
                  <div className="cmp-sublabel">Jennifer</div>
                  <div className="cmp-val cmp-val--hers">{c.studentVal}</div>
                </div>
                <div className="cmp-divider-v" />
                <div className="cmp-col">
                  <div className="cmp-sublabel">School avg.</div>
                  <div className="cmp-val">{c.avgVal}</div>
                </div>
              </div>

              <span className={`cmp-tag ${c.tagClass}`}>{c.tag}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .stat-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          margin-bottom: 14px;
        }
        .stat-card {
          background: var(--bg-inset);
          border: 1px solid var(--border-soft);
          border-radius: var(--radius-md);
          padding: 14px;
        }
        .stat-card--comparison {
          background: #FAFAF8;
        }
        .s1-pulse-tag {
          animation: pulseGlow 2.6s ease infinite;
          box-shadow: 0 0 0 0 rgba(8, 145, 178, 0.4);
        }
        .stat-label {
          font-family: var(--font-body);
          font-size: 12px;
          color: var(--muted);
          margin-bottom: 6px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .stat-value {
          font-family: var(--font-mono);
          font-size: 26px;
          font-weight: 600;
          color: var(--ink);
          line-height: 1;
          margin-bottom: 4px;
        }
        .stat-note {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--muted);
        }
        .stat-desc {
          font-family: var(--font-body);
          font-size: 13.5px;
          color: var(--muted);
          line-height: 1.65;
        }
        .comparison-block {
          background: var(--bg-inset);
          border: 1px solid var(--border-soft);
          border-radius: var(--radius-md);
          padding: 16px;
        }
        .comparison-header {
          display: flex;
          flex-direction: column;
          gap: 2px;
          margin-bottom: 4px;
        }
        .comparison-title {
          font-family: var(--font-display);
          font-size: 14px;
          font-weight: 500;
          color: var(--ink);
        }
        .comparison-sub {
          font-family: var(--font-body);
          font-size: 11px;
          color: var(--muted);
        }
        .cmp-row {
          display: flex;
          gap: 10px;
          align-items: center;
          margin: 10px 0 8px;
        }
        .cmp-col {
          flex: 1;
        }
        .cmp-sublabel {
          font-family: var(--font-body);
          font-size: 10px;
          color: var(--muted-light);
          margin-bottom: 2px;
        }
        .cmp-val {
          font-family: var(--font-mono);
          font-size: 14px;
          font-weight: 500;
          color: var(--muted);
        }
        .cmp-val--hers {
          color: var(--ink);
          font-weight: 600;
        }
        .cmp-divider-v {
          width: 1px;
          height: 30px;
          background: var(--border);
        }
        .cmp-tag {
          display: inline-flex;
          align-items: center;
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 700;
          padding: 5px 14px;
          border-radius: var(--radius-full);
          letter-spacing: 0.04em;
          box-shadow: 0 2px 10px rgba(0,0,0,0.12);
          animation: pulseGoldGlow 2.8s ease infinite;
        }
        .cmp-exceptional {
          background: var(--gold-light) !important;
          color: var(--gold) !important;
          box-shadow: 0 0 12px rgba(217,119,6,0.3) !important;
        }
        .cmp-above {
          background: var(--green-light) !important;
          color: var(--green) !important;
          box-shadow: 0 0 12px rgba(5,150,105,0.25) !important;
        }
        .cmp-around {
          background: var(--teal-light) !important;
          color: var(--teal) !important;
          box-shadow: 0 0 10px rgba(8,145,178,0.2) !important;
        }
        .cmp-below {
          background: var(--amber-light) !important;
          color: var(--amber) !important;
        }
        .cmp-well-below {
          background: var(--red-light) !important;
          color: var(--red) !important;
        }
      `}</style>
    </div>
  )
}
