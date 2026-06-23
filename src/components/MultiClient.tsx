'use client'

import { useState } from 'react'
import { Copy } from '@/data/copy'
import SectionHead from './SectionHead'
import LogoMark from './LogoMark'

const CLIENTS = [
  { name: "Volta Labs",    ind: "B2B SaaS",    c: "#0FB7A4", score: 91, nsm: 85, checkin: 80, mood: 92, meeting: 88, tenure: 18 },
  { name: "Fauna Studio",  ind: "E-commerce",  c: "#22C55E", score: 78, nsm: 72, checkin: 90, mood: 75, meeting: 80, tenure: 12 },
  { name: "Meridian",      ind: "Consultoria", c: "#FF4D6D", score: 54, nsm: 45, checkin: 60, mood: 62, meeting: 58, tenure: 8  },
  { name: "Halo Growth",   ind: "Marketing",   c: "#FFB020", score: 83, nsm: 88, checkin: 75, mood: 80, meeting: 85, tenure: 14 },
  { name: "Drift & Co",    ind: "B2B",         c: "#9B7FFF", score: 69, nsm: 65, checkin: 70, mood: 68, meeting: 72, tenure: 10 },
  { name: "Nova Ventures", ind: "Venture",     c: "#64748B", score: 72, nsm: 78, checkin: 65, mood: 70, meeting: 75, tenure: 6  },
]

const CLIENT_NAV = [
  { icon: "▦", label: "Visão geral" },
  { icon: "⊠", label: "Tarefas" },
  { icon: "⊡", label: "Reuniões" },
  { icon: "◯", label: "Switching cost" },
  { icon: "↗", label: "North Star Metric" },
  { icon: "⊟", label: "Check-ins Semanais" },
  { icon: "♥", label: "Saúde do Cliente" },
  { icon: "◎", label: "Iniciativas" },
]

function getBadge(score: number) {
  if (score >= 80) return { label: 'Healthy',  cls: 'pm-pill-good-lg' }
  if (score >= 65) return { label: 'Atenção',  cls: 'pm-pill-warn-lg' }
  return                  { label: 'Em risco', cls: 'pm-pill-bad-lg'  }
}

function ringColor(score: number) {
  if (score >= 80) return '#22C55E'
  if (score >= 65) return '#FFB020'
  return '#FF4D6D'
}

const R = 70
const C = 2 * Math.PI * R

export default function MultiClient({ t }: { t: Copy }) {
  const [active, setActive] = useState(0)
  const cl = CLIENTS[active]
  const badge = getBadge(cl.score)
  const riskCount = cl.score < 65 ? 2 : cl.score < 80 ? 1 : 0

  const breakdown = [
    { l: "◎ NSM Progress",      w: "30%",           v: cl.nsm,     p: cl.nsm },
    { l: "▱ Check-in Cadence",  w: "7.5%",          v: cl.checkin, p: cl.checkin },
    { l: "♥ Team Mood",         w: "37.5%",         v: cl.mood,    p: cl.mood },
    { l: "🎙 Meeting Sentiment", w: "25%",           v: cl.meeting, p: cl.meeting },
    { l: "↗ Tenure Bonus",      w: "+pts (max 20)", v: cl.tenure,  p: cl.tenure * 5 },
  ]

  return (
    <section className="multiclient" id="multiclient">
      <div className="container">
        <SectionHead
          eyebrow={t.multiclient.eyebrow}
          title={t.multiclient.title}
          sub={t.multiclient.sub}
        />

        <div className="pm-app mc-standalone">

          {/* Top bar */}
          <div className="pm-app-bar">
            <div className="pm-app-logo">
              <span className="pm-app-logo-mark" aria-hidden="true">
                <LogoMark size={15} variant="mark" />
              </span>
              <span>NEXUS<em>AGENCY</em></span>
            </div>
            <div className="pm-app-bar-center">
              <div className="pm-topbar-toggle">
                <button className="pm-topbar-btn">▱ Agência</button>
                <button className="pm-topbar-btn is-active">● Cliente</button>
              </div>
            </div>
            <div className="pm-app-bar-right">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
              <div className="pm-avatar">A</div>
            </div>
          </div>

          {/* Body */}
          <div className="pm-app-body">
            <aside className="pm-app-side">
              <div className="pm-sidebar-list">
                {CLIENTS.map((c, i) => (
                  <button
                    key={c.name}
                    className={`pm-sidebar-li ${i === active ? 'is-active' : ''}`}
                    onClick={() => setActive(i)}
                  >
                    <div
                      className="pm-sidebar-dot"
                      style={{ background: i === active ? c.c : 'rgba(255,255,255,0.18)' }}
                    />
                    <div className="pm-sidebar-li-info">
                      <span>{c.name}</span>
                      <em>{c.ind}</em>
                    </div>
                  </button>
                ))}
              </div>

              <div className="pm-app-side-h">CLIENTE ATIVO</div>
              {CLIENT_NAV.map(({ icon, label }) => (
                <span
                  key={label}
                  className={`pm-app-nav ${label === 'Saúde do Cliente' ? 'is-active' : ''}`}
                >
                  <em>{icon}</em>{label}
                </span>
              ))}
            </aside>

            <main className="pm-app-main">
              <div className="pm-app-head">
                <div>
                  <h3>Client Health</h3>
                  <span className="pm-app-sub">Composite signal for {cl.name}</span>
                </div>
                <span className={`pm-pill ${badge.cls}`}>{badge.label}</span>
              </div>

              <div className="pm-grid-2">
                <div className="pm-card">
                  <div className="pm-card-h">Overall Score</div>
                  <div className="pm-health-ring">
                    <svg width="160" height="160" viewBox="0 0 160 160">
                      <circle cx="80" cy="80" r={R} stroke="rgba(255,255,255,0.08)" strokeWidth="10" fill="none"/>
                      <circle
                        cx="80" cy="80" r={R}
                        stroke={ringColor(cl.score)}
                        strokeWidth="10" fill="none"
                        strokeDasharray={C}
                        strokeDashoffset={C * (1 - cl.score / 100)}
                        strokeLinecap="round"
                        transform="rotate(-90 80 80)"
                        style={{ transition: 'stroke-dashoffset 0.5s ease, stroke 0.3s ease' }}
                      />
                    </svg>
                    <div>
                      <strong style={{ color: ringColor(cl.score), transition: 'color 0.3s ease', fontSize: 32, fontWeight: 700 }}>
                        {cl.score}
                      </strong>
                      <em style={{ fontSize: 10, letterSpacing: '0.1em', color: 'rgba(255,255,255,0.4)' }}>HEALTH</em>
                    </div>
                  </div>
                </div>

                <div className="pm-card">
                  <div className="pm-card-h">Breakdown</div>
                  <div className="pm-breakdown">
                    {breakdown.map((bd, i) => (
                      <div key={i} className="pm-bd-row">
                        <div className="pm-bd-h">
                          <span>{bd.l} <em>({bd.w})</em></span>
                          <strong>{bd.v}</strong>
                        </div>
                        <div className="pm-bd-bar">
                          <span style={{ width: `${bd.p}%`, transition: 'width 0.5s ease' }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pm-card" style={{ marginTop: 10 }}>
                <div className="pm-card-h">
                  ⚠ Risk Alerts <span className="pm-pill pm-pill-soft">{riskCount}</span>
                </div>
                {riskCount === 2 ? (
                  <div style={{ fontSize: 11, color: '#FF4D6D', padding: '6px 0' }}>
                    NSM abaixo do target · Mood em queda nas últimas 3 semanas
                  </div>
                ) : riskCount === 1 ? (
                  <div style={{ fontSize: 11, color: '#FFB020', padding: '6px 0' }}>
                    Check-in cadence irregular no último mês
                  </div>
                ) : (
                  <div style={{ fontSize: 11, color: '#22C55E', display: 'flex', alignItems: 'center', gap: 6, padding: '6px 0' }}>
                    <span>⊙</span> No risks detected. Keep it up!
                  </div>
                )}
                <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                  <button className="pm-btn-ghost">↗ Review NSM</button>
                  <button className="pm-btn-ghost">⊟ Open Check-ins</button>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </section>
  )
}
