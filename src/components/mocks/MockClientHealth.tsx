'use client'

import AppChrome from './AppChrome'

const SCORE = 91
const R = 78
const C = 2 * Math.PI * R

const BREAKDOWN = [
  { l: "◎ NSM Progress",      w: "30%",         v: 85,  p: 85 },
  { l: "▱ Check-in Cadence",  w: "7.5%",        v: 80,  p: 80 },
  { l: "♥ Team Mood",         w: "37.5%",       v: 92,  p: 92 },
  { l: "🎙 Meeting Sentiment", w: "25%",         v: 88,  p: 88 },
  { l: "↗ Tenure Bonus",      w: "+pts (max 20)", v: 18, p: 90 },
]

export default function MockClientHealth() {
  return (
    <AppChrome mode="client" clientIdx={0} activeNav="Saúde do Cliente">
      <div className="pm-app-head">
        <div>
          <h3>Client Health</h3>
          <span className="pm-app-sub">Composite signal for Volta Labs</span>
        </div>
        <span className="pm-pill pm-pill-good-lg">Healthy</span>
      </div>

      <div className="pm-grid-2">
        {/* Overall Score */}
        <div className="pm-card">
          <div className="pm-card-h">Overall Score</div>
          <div className="pm-health-ring">
            <svg width="180" height="180" viewBox="0 0 180 180">
              <circle cx="90" cy="90" r={R} stroke="rgba(255,255,255,0.08)" strokeWidth="10" fill="none"/>
              <circle cx="90" cy="90" r={R} stroke="#22C55E" strokeWidth="10" fill="none"
                strokeDasharray={C}
                strokeDashoffset={C * (1 - SCORE / 100)}
                strokeLinecap="round"
                transform="rotate(-90 90 90)"/>
            </svg>
            <div>
              <strong className="pm-good">{SCORE}</strong>
              <em>HEALTH</em>
            </div>
          </div>
        </div>

        {/* Breakdown */}
        <div className="pm-card">
          <div className="pm-card-h">Breakdown</div>
          <div className="pm-breakdown">
            {BREAKDOWN.map((b, i) => (
              <div key={i} className="pm-bd-row">
                <div className="pm-bd-h">
                  <span>{b.l} <em>({b.w})</em></span>
                  <strong>{b.v}</strong>
                </div>
                <div className="pm-bd-bar"><span style={{ width: `${b.p}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Risk Alerts */}
      <div className="pm-card">
        <div className="pm-card-h">⚠ Risk Alerts <span className="pm-pill pm-pill-soft">0</span></div>
        <div style={{ fontSize: 11, color: '#22C55E', display: 'flex', alignItems: 'center', gap: 6, padding: '6px 0' }}>
          <span>⊙</span> No risks detected. Keep it up!
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
          <button className="pm-btn-ghost">↗ Review NSM</button>
          <button className="pm-btn-ghost">⊟ Open Check-ins</button>
        </div>
      </div>
    </AppChrome>
  )
}
