'use client'

import AppChrome from './AppChrome'

const rows = [
  { n: "Client 1", ind: "Marketing Agency", last: "—", mood: null as number | null, wins: "—", blocks: "—", focus: "—" },
  { n: "Client 2", ind: "NGO", last: "May 3", mood: 5, wins: "YoY rank improved from #38 to #9 for target keyword.", blocks: "YoY clicks down. AIO influence on SERPs.", focus: "Propose recurring topics and make them consistent." },
  { n: "Client 3", ind: "Speaking", last: "May 3", mood: 5, wins: "Traffic up in the US. Growth in Spain.", blocks: "Plan speaker page in Figma.", focus: "Send structure plan and copy drafts." },
  { n: "Client 4", ind: "B2B SaaS", last: "—", mood: null, wins: "—", blocks: "—", focus: "—" },
]

export default function MockPortfolio() {
  return (
    <AppChrome mode="client" clientIdx={0} activeNav="Visão geral">
      <div className="pm-app-head">
        <div>
          <h3>Portfolio</h3>
          <span className="pm-app-sub">Consolidated view of check-ins, health, initiatives & NSMs.</span>
        </div>
        <div className="pm-h-actions">
          <button className="pm-btn-ghost">↻ Sync all Basecamp</button>
          <button className="pm-btn-ghost is-active">▱ Agency</button>
          <button className="pm-btn-ghost">▢ Client</button>
        </div>
      </div>
      <div className="pm-tabs-row">
        {["Overview", "Check-ins", "Health", "Initiatives", "Tasks", "NSMs"].map((t, i) => (
          <span key={t} className={`pm-tab ${i === 1 ? "is-active" : ""}`}>{t}</span>
        ))}
      </div>
      <div style={{ border: '1px solid var(--line)', borderRadius: 8, overflow: 'hidden' }}>
        <div className="pm-prow pm-prow-h">
          <span>Client</span><span>Last</span><span>Mood (4w)</span><span>Wins</span><span>Blockers</span><span>Next focus</span>
        </div>
        {rows.map((r, i) => (
          <div key={i} className="pm-prow">
            <span className="pm-cell-client">
              <strong>{r.n}</strong>
              <em>{r.ind}</em>
            </span>
            <span className="pm-cell-last">{r.last}</span>
            <span>
              {r.mood
                ? <span className="pm-mood-bar"><span style={{ width: `${r.mood * 14}%` }} /></span>
                : <span className="pm-dim">- - - -</span>}
            </span>
            <span className="pm-cell-text">{r.wins}</span>
            <span className="pm-cell-text">{r.blocks}</span>
            <span className="pm-cell-text">{r.focus}</span>
          </div>
        ))}
      </div>
    </AppChrome>
  )
}
