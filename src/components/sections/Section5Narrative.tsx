import { useState } from 'react'
import { narrativeSpike, committeeDescription, fitMetrics } from '../../data'
import AnimatedGradientBorder from '../AnimatedGradientBorder'

// ── Custom SVG Star icon ──────────────────────────────────────────
function GoldStar({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size} height={size}
      viewBox="0 0 24 24"
      fill="#D97706"
      xmlns="http://www.w3.org/2000/svg"
      style={{ filter: 'drop-shadow(0 0 5px rgba(217,119,6,0.75))', flexShrink: 0 }}
    >
      <path d="M12 2l2.9 6.26L22 9.27l-5 5.14 1.18 7.09L12 18.4l-6.18 3.1L7 14.41 2 9.27l7.1-1.01L12 2z" />
    </svg>
  )
}

// ── Animated gradient border spike card ──────────────────────────
function SpikeCard() {
  return (
    <AnimatedGradientBorder
      borderRadius={16}
      animationSpeed={5}
      style={{ flex: '0 0 auto', width: 280, alignSelf: 'stretch' }}
      innerStyle={{ padding: '22px 20px 24px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
    >
      <div className="spike-card-inner">
        <div className="spike-card-label">
          <svg width="11" height="11" viewBox="0 0 10 10" fill="#D97706" style={{ marginRight: 6 }}>
            <polygon points="5,0 6.5,3.5 10,4 7.5,6.5 8,10 5,8.5 2,10 2.5,6.5 0,4 3.5,3.5" />
          </svg>
          Identified Spike
        </div>
        <div className="spike-card-text">{narrativeSpike}</div>
      </div>
    </AnimatedGradientBorder>
  )
}

// ── Committee description ────────────────────────────────────────
function CommitteeBox() {
  return (
    <div className="committee-box">
      <div className="committee-label">Committee Description</div>
      <ul className="committee-bullets">
        {committeeDescription.map((sentence, i) => (
          <li key={i} className="committee-bullet">
            <span className="committee-bullet-marker">{i === 0 ? '①' : '②'}</span>
            <span className="committee-sentence">{sentence}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

// ── Fit metrics selector ────────────────────────────────────────
function FitMetricsSelector() {
  const [selected, setSelected] = useState(0)
  const metric = fitMetrics[selected]

  return (
    <div className="fit-section">
      {/* Selector boxes */}
      <div className="fit-selector-row">
        {fitMetrics.map((m, i) => (
          <button
            key={i}
            className={`fit-selector-box ${i === selected ? 'fit-selector-box--active' : ''}`}
            style={
              i === selected
                ? { background: m.color, borderColor: m.color }
                : { borderColor: `${m.color}44` }
            }
            onClick={() => setSelected(i)}
          >
            <div
              className="fit-selector-pct"
              style={{ color: i === selected ? '#fff' : m.color }}
            >
              {m.value}%
            </div>
            <div
              className="fit-selector-name"
              style={{ color: i === selected ? 'rgba(255,255,255,0.85)' : 'var(--muted)' }}
            >
              {m.shortName}
            </div>
          </button>
        ))}
      </div>

      {/* Detail view */}
      <div className="fit-detail" key={selected}>
        <div className="fit-detail-header">
          <span className="fit-detail-name">{metric.name}</span>
          <span className={`fit-detail-tag ${metric.tagClass}`}>{metric.tag}</span>
        </div>

        {/* Progress track */}
        <div className="fit-track-wrap">
          <div className="fit-track-labels">
            <span>0%</span>
            <span>Avg. applicant ({metric.avgApplicant}%)</span>
            <span>100%</span>
          </div>
          <div className="fit-track">
            {/* Single seamless bar: dim up to avg, vivid beyond */}
            <div
              className="fit-bar-seamless"
              style={{
                background: `linear-gradient(to right,
                  ${metric.color}55 0%,
                  ${metric.color}55 ${metric.avgApplicant}%,
                  ${metric.color} ${metric.avgApplicant}%,
                  ${metric.color} ${metric.value}%,
                  rgba(0,0,0,0.07) ${metric.value}%,
                  rgba(0,0,0,0.07) 100%
                )`,
                boxShadow: metric.value > metric.avgApplicant
                  ? `inset 0 0 0 0 transparent, 0 0 14px ${metric.color}55`
                  : 'none',
                animation: 'barFill 0.8s ease both',
              }}
            />
            {/* Avg. applicant — custom SVG star */}
            <div className="fit-avg-marker" style={{ left: `${metric.avgApplicant}%` }}>
              <GoldStar size={28} />
              <div className="fit-avg-tooltip">Avg. applicant: {metric.avgApplicant}%</div>
            </div>
            {/* User endpoint dot */}
            <div
              className="fit-user-marker"
              style={{ left: `${metric.value}%`, background: metric.color, boxShadow: `0 0 8px ${metric.color}` }}
            />
          </div>
        </div>

        {/* Description */}
        <p className="fit-description">{metric.description}</p>
      </div>
    </div>
  )
}

export default function Section5Narrative() {
  return (
    <div className="section-card reveal reveal-delay-5">
      <div className="section-eyebrow">Section 5</div>
      <h2 className="section-heading">Application Narrative &amp; Fit</h2>
      <span className="rating-tag s5-pulse-tag" style={{ background: 'var(--gold-light)', color: 'var(--gold)', fontWeight: 700 }}>
        ✦ Highly Distinctive
      </span>

      {/* Spike card + Committee row */}
      <div className="narrative-top-row">
        <SpikeCard />
        <CommitteeBox />
      </div>

      <hr className="divider" style={{ margin: '20px 0' }} />

      <div className="fit-section-label">Fit Metrics — Click a category to explore</div>
      <FitMetricsSelector />

      <style>{`
        /* Spike card */
        .spike-card-inner {
          display: flex;
          flex-direction: column;
          gap: 10px;
          min-height: 140px;
          justify-content: center;
        }
        .spike-card-label {
          font-family: var(--font-mono);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--gold);
          display: flex;
          align-items: center;
          margin-bottom: 4px;
        }
        .spike-card-text {
          font-family: var(--font-display);
          font-style: italic;
          font-size: 17px;
          font-weight: 400;
          color: var(--ink);
          line-height: 1.6;
          text-shadow: 0 0 30px rgba(217,119,6,0.12);
        }

        /* Committee */
        .committee-box {
          flex: 1;
          background: var(--bg-inset);
          border: 1px solid var(--border-soft);
          border-radius: var(--radius-md);
          padding: 14px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .committee-label {
          font-family: var(--font-mono);
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--muted);
        }
        .committee-bullets {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .committee-bullet {
          display: flex;
          gap: 10px;
          align-items: flex-start;
        }
        .committee-bullet-marker {
          font-family: var(--font-mono);
          font-size: 14px;
          color: var(--gold);
          flex-shrink: 0;
          line-height: 1.5;
        }
        .committee-sentence {
          font-family: var(--font-body);
          font-size: 14px;
          color: var(--ink);
          line-height: 1.7;
        }

        /* Narrative top row */
        .narrative-top-row {
          display: flex;
          gap: 16px;
          align-items: stretch;
          margin-bottom: 4px;
        }

        /* Fit metrics */
        .fit-section-label {
          font-family: var(--font-mono);
          font-size: 9px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 12px;
        }
        .fit-section {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .fit-selector-row {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        .fit-selector-box {
          flex: 1;
          min-width: 80px;
          border: 1.5px solid;
          border-radius: var(--radius-md);
          padding: 10px 8px;
          cursor: pointer;
          background: var(--bg-card);
          text-align: center;
          transition: all 0.2s ease;
          outline: none;
        }
        .fit-selector-box:hover {
          transform: translateY(-1px);
          box-shadow: var(--shadow-sm);
        }
        .fit-selector-pct {
          font-family: var(--font-mono);
          font-size: 18px;
          font-weight: 700;
          line-height: 1;
          margin-bottom: 4px;
        }
        .fit-selector-name {
          font-family: var(--font-body);
          font-size: 11px;
          font-weight: 500;
        }

        /* Detail */
        .fit-detail {
          background: var(--bg-inset);
          border: 1px solid var(--border-soft);
          border-radius: var(--radius-md);
          padding: 16px;
          animation: fadeIn 0.3s ease;
        }
        .fit-detail-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 14px;
        }
        .fit-detail-name {
          font-family: var(--font-display);
          font-size: 15px;
          font-weight: 500;
          color: var(--ink);
        }
        .fit-detail-tag {
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 700;
          padding: 5px 13px;
          border-radius: var(--radius-full);
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .s5-pulse-tag {
          animation: pulseGoldGlow 2.5s ease infinite;
        }

        /* Progress track */
        .fit-track-wrap {
          margin-bottom: 16px;
        }
        .fit-track-labels {
          display: flex;
          justify-content: space-between;
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--muted);
          margin-bottom: 6px;
        }
        .fit-track {
          height: 14px;
          background: rgba(0,0,0,0.06);
          border-radius: var(--radius-full);
          position: relative;
          overflow: visible;
        }
        .fit-bar-seamless {
          height: 100%;
          border-radius: var(--radius-full);
          position: absolute;
          top: 0; left: 0; right: 0;
          transition: background 0.4s ease, box-shadow 0.4s ease;
        }
        .fit-avg-marker {
          position: absolute;
          top: -8px;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          z-index: 3;
          cursor: default;
        }
        /* placeholder — star is now SVG */
        .fit-avg-star {
          font-size: 26px;
          color: #D97706;
          line-height: 1;
          filter: drop-shadow(0 0 6px rgba(217,119,6,0.7));
          animation: starPop 0.5s ease both 0.2s;
          animation: starPop 0.5s ease both 0.3s;
          filter: drop-shadow(0 0 2px rgba(0,0,0,0.2));
        }
        .fit-avg-tooltip {
          position: absolute;
          top: 20px;
          background: var(--ink);
          color: #fff;
          font-family: var(--font-mono);
          font-size: 9px;
          padding: 3px 7px;
          border-radius: 4px;
          white-space: nowrap;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.2s;
        }
        .fit-avg-marker:hover .fit-avg-tooltip { opacity: 1; }
        .fit-user-marker {
          position: absolute;
          top: -3px;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          border: 2px solid #fff;
          transform: translateX(-50%);
          box-shadow: var(--shadow-sm);
          z-index: 4;
          animation: starPop 0.4s ease both;
        }
        .fit-description {
          font-family: var(--font-body);
          font-size: 14px;
          color: var(--muted);
          line-height: 1.7;
        }
      `}</style>
    </div>
  )
}
