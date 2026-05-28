import { useState } from 'react'
import SkillChart from './right/SkillChart'
import { overallRating, overallLabel, overallSub, overallAssessmentPoints, topActionItems } from '../data'

type Tab = 'assessment' | 'actions'

function OverallRatingBox() {
  const pct = (overallRating.score / overallRating.max) * 100

  return (
    <div className="rating-box">
      {/* Circular ring */}
      <div className="rating-ring-wrap">
        <svg width="88" height="88" viewBox="0 0 88 88">
          <circle cx="44" cy="44" r="36" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="5" />
          <circle
            cx="44" cy="44" r="36"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 36}`}
            strokeDashoffset={`${2 * Math.PI * 36 * (1 - pct / 100)}`}
            transform="rotate(-90 44 44)"
            style={{ transition: 'stroke-dashoffset 1s ease' }}
          />
        </svg>
        <div className="rating-ring-inner">
          <span className="rating-score">{overallRating.score}</span>
          <span className="rating-max">/{overallRating.max}</span>
        </div>
      </div>

      <div className="rating-text-block">
        <div className="rating-label">{overallLabel}</div>
        <div className="rating-sub">{overallSub}</div>
      </div>
    </div>
  )
}

function AssessmentToggle() {
  const [tab, setTab] = useState<Tab>('assessment')

  return (
    <div className="toggle-box">
      <div className="toggle-tabs">
        <button
          className={`toggle-tab ${tab === 'assessment' ? 'toggle-tab--active' : ''}`}
          onClick={() => setTab('assessment')}
        >
          Overall Assessment
        </button>
        <button
          className={`toggle-tab ${tab === 'actions' ? 'toggle-tab--active' : ''}`}
          onClick={() => setTab('actions')}
        >
          Action Items
        </button>
      </div>

      <div className="toggle-content" key={tab}>
        {tab === 'assessment' ? (
          <div className="assessment-list">
            {overallAssessmentPoints.map((p) => (
              <div className="assessment-item" key={p.num}>
                <div className="assessment-num">{p.num}</div>
                <div>
                  <div className="assessment-item-title">{p.title}</div>
                  <p className="assessment-item-text">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="actions-list">
            {topActionItems.map((a) => (
              <div className="action-item" key={a.num}>
                <div className="action-num">{a.num}</div>
                <div>
                  <div className="action-item-title">{a.title}</div>
                  <p className="action-item-text">{a.text}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function RightPanel() {
  return (
    <div className="right-col">
      <div className="right-inner">
        {/* Header */}
        <div className="right-header reveal">
          <div className="right-eyebrow">Overall Evaluation</div>
          <div className="right-name-row">
            <span className="right-name">Jennifer Liu</span>
            <span className="right-class-badge">Class of 2023</span>
          </div>
          <div className="right-meta">
            Plano West Senior High, Texas · GPA 3.95 / 4.61W · SAT 1590 · Rank 6 / 1390
          </div>
        </div>

        {/* Skill chart */}
        <div className="right-chart-section reveal reveal-delay-1">
          <div className="right-section-label">Skill Radar</div>
          <SkillChart />
        </div>

        {/* Overall rating */}
        <div className="reveal reveal-delay-2">
          <OverallRatingBox />
        </div>

        {/* Assessment toggle */}
        <div className="reveal reveal-delay-3">
          <AssessmentToggle />
        </div>
      </div>

      <style>{`
        .right-inner {
          padding: 1.75rem 1.5rem 2.5rem;
          display: flex;
          flex-direction: column;
          gap: 20px;
          overflow-y: auto;
          height: 100%;
          scrollbar-width: none;
        }
        .right-inner::-webkit-scrollbar { display: none; }

        /* Header */
        .right-header { }
        .right-eyebrow {
          font-family: var(--font-mono);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 8px;
        }
        .right-name-row {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 6px;
          flex-wrap: wrap;
        }
        .right-name {
          font-family: var(--font-display);
          font-size: 24px;
          font-weight: 500;
          color: #fff;
          line-height: 1.2;
        }
        .right-class-badge {
          font-family: var(--font-mono);
          font-size: 11px;
          font-weight: 500;
          background: rgba(217,119,6,0.2);
          color: var(--gold);
          border: 1px solid rgba(217,119,6,0.3);
          padding: 3px 10px;
          border-radius: var(--radius-full);
        }
        .right-meta {
          font-family: var(--font-body);
          font-size: 12px;
          color: rgba(255,255,255,0.52);
          line-height: 1.6;
        }

        /* Chart section */
        .right-chart-section {
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: var(--radius-lg);
          background: rgba(255,255,255,0.03);
          padding: 18px 12px 12px;
        }
        .right-section-label {
          font-family: var(--font-mono);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.25);
          text-align: center;
          margin-bottom: 10px;
        }

        /* Rating box */
        .rating-box {
          background: rgba(217,119,6,0.07);
          border: 1px solid rgba(217,119,6,0.18);
          border-radius: var(--radius-lg);
          padding: 18px 20px;
          display: flex;
          align-items: center;
          gap: 18px;
        }
        .rating-ring-wrap {
          position: relative;
          width: 88px;
          height: 88px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .rating-ring-wrap svg {
          position: absolute;
          top: 0; left: 0;
        }
        .rating-ring-inner {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: baseline;
          gap: 1px;
        }
        .rating-score {
          font-family: var(--font-display);
          font-size: 26px;
          font-weight: 500;
          color: #fff;
          line-height: 1;
        }
        .rating-max {
          font-family: var(--font-mono);
          font-size: 12px;
          color: rgba(255,255,255,0.35);
        }
        .rating-text-block { flex: 1; }
        .rating-label {
          font-family: var(--font-display);
          font-size: 17px;
          font-weight: 500;
          color: #fff;
          margin-bottom: 5px;
        }
        .rating-sub {
          font-family: var(--font-body);
          font-size: 12px;
          color: rgba(255,255,255,0.62);
          line-height: 1.6;
        }

        /* Toggle */
        .toggle-box {
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: rgba(255,255,255,0.03);
        }
        .toggle-tabs {
          display: flex;
          border-bottom: 1px solid rgba(255,255,255,0.07);
        }
        .toggle-tab {
          flex: 1;
          padding: 13px 10px;
          font-family: var(--font-mono);
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
          background: none;
          border: none;
          cursor: pointer;
          border-bottom: 2px solid transparent;
          margin-bottom: -1px;
          transition: all 0.2s ease;
          outline: none;
        }
        .toggle-tab:hover { color: rgba(255,255,255,0.7); }
        .toggle-tab--active {
          color: var(--gold);
          border-bottom-color: var(--gold);
        }
        .toggle-content {
          padding: 18px;
          animation: fadeIn 0.25s ease;
          max-height: 420px;
          overflow-y: auto;
          scrollbar-width: thin;
          scrollbar-color: rgba(255,255,255,0.1) transparent;
        }

        /* Assessment list */
        .assessment-list, .actions-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .assessment-item, .action-item {
          display: flex;
          gap: 12px;
          align-items: flex-start;
        }
        .assessment-num, .action-num {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: rgba(217,119,6,0.15);
          border: 1px solid rgba(217,119,6,0.3);
          color: var(--gold);
          font-family: var(--font-mono);
          font-size: 9px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 1px;
        }
        .assessment-item-title, .action-item-title {
          font-family: var(--font-display);
          font-size: 14px;
          font-weight: 500;
          color: rgba(255,255,255,0.95);
          margin-bottom: 5px;
          line-height: 1.35;
        }
        .assessment-item-text, .action-item-text {
          font-family: var(--font-body);
          font-size: 13px;
          color: rgba(255,255,255,0.68);
          line-height: 1.68;
        }
      `}</style>
    </div>
  )
}
