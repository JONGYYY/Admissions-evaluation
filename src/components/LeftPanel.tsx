import NavCircles from './nav/NavCircles'
import Section1Academic from './sections/Section1Academic'
import Section2Extracurricular from './sections/Section2Extracurricular'
import Section3Career from './sections/Section3Career'
import Section4Awards from './sections/Section4Awards'
import Section5Narrative from './sections/Section5Narrative'
import Section6Strengths from './sections/Section6Strengths'
import Section7RedFlags from './sections/Section7RedFlags'

interface Props {
  activeSection: number
  setActiveSection: (n: number) => void
}

export default function LeftPanel({ activeSection, setActiveSection }: Props) {
  return (
    <div className="left-col dot-grid">
      <div className="left-inner">
      {/* Header */}
      <div className="left-header reveal">
        <div className="left-eyebrow">Admissions Evaluation</div>
        <h1 className="left-title">College admissions officer review</h1>
        <p className="left-subtitle">
          Simulated admissions committee evaluation — candid, evidence-based, multi-dimensional
        </p>
      </div>

      {/* Navigation + Content side by side */}
      <div className="left-body">
        <NavCircles activeSection={activeSection} setActiveSection={setActiveSection} />

        <div className="sections-content">
          <div id="section-1"><Section1Academic /></div>
          <div id="section-2"><Section2Extracurricular /></div>
          <div id="section-3"><Section3Career /></div>
          <div id="section-4"><Section4Awards /></div>
          <div id="section-5"><Section5Narrative /></div>
          <div id="section-6"><Section6Strengths /></div>
          <div id="section-7"><Section7RedFlags /></div>
        </div>
      </div>
      </div>

      <style>{`
        .left-inner {
          max-width: 100%;
          margin: 0;
        }
        .left-header {
          margin-bottom: 2.25rem;
          padding-bottom: 1.75rem;
          border-bottom: 1px solid var(--border);
        }
        .left-eyebrow {
          font-family: var(--font-mono);
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.13em;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 8px;
        }
        .left-title {
          font-family: var(--font-display);
          font-size: 32px;
          font-weight: 500;
          color: var(--ink);
          line-height: 1.2;
          margin-bottom: 8px;
        }
        .left-subtitle {
          font-family: var(--font-body);
          font-size: 14.5px;
          color: var(--muted);
          line-height: 1.5;
        }
        .left-body {
          display: flex;
          gap: 0;
          align-items: flex-start;
        }
        .sections-content {
          flex: 1;
          min-width: 0;
        }
      `}</style>
    </div>
  )
}
