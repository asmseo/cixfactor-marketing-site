'use client'

import AppChrome from './AppChrome'

const SCORE = 91
const R = 52
const C = 2 * Math.PI * R

// Mood bar heights (last 4 weeks, relative)
const MOOD_BARS = [
  { h: 60, c: '#22C55E' },
  { h: 72, c: '#22C55E' },
  { h: 80, c: '#22C55E' },
  { h: 88, c: '#22C55E' },
]

export default function MockClientOverview() {
  return (
    <AppChrome mode="client" clientIdx={0} activeNav="Visão geral">
      <div className="pm-app-head">
        <div>
          <h3>Volta Labs</h3>
          <span className="pm-app-sub">B2B SaaS</span>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span className="pm-pill pm-pill-active">Active</span>
          <span className="pm-sw-fortress">⊕ FORTRESS</span>
        </div>
      </div>

      {/* 4 overview cards */}
      <div className="pm-ov-grid">

        {/* Saúde */}
        <div className="pm-ov-card">
          <div className="pm-ov-label">SAÚDE</div>
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 4 }}>
            <div className="pm-health-ring" style={{ width: 120, height: 120, position: 'relative' }}>
              <svg width="120" height="120" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r={R} stroke="rgba(255,255,255,0.08)" strokeWidth="8" fill="none"/>
                <circle cx="60" cy="60" r={R} stroke="#22C55E" strokeWidth="8" fill="none"
                  strokeDasharray={C}
                  strokeDashoffset={C * (1 - SCORE / 100)}
                  strokeLinecap="round"
                  transform="rotate(-90 60 60)"/>
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <strong style={{ fontFamily: 'var(--font-mono)', fontWeight: 500, fontSize: 28, color: '#22C55E' }}>{SCORE}</strong>
                <em style={{ fontStyle: 'normal', fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.18em', color: 'var(--fg-3)' }}>HEALTH</em>
              </div>
            </div>
          </div>
          <div className="pm-saude-score-grid" style={{ fontSize: 10, color: 'var(--fg-2)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>NSM</span><strong style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg)' }}>85</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Cadence</span><strong style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg)' }}>80</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Mood</span><strong style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg)' }}>92</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Meetings</span><strong style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg)' }}>88</strong></div>
          </div>
        </div>

        {/* NSM Primária */}
        <div className="pm-ov-card">
          <div className="pm-ov-label">NSM PRIMÁRIA</div>
          <div style={{ fontSize: 13, fontWeight: 600, marginTop: 2 }}>MRR</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 4 }}>
            <span className="pm-ov-big" style={{ color: 'var(--fg)' }}>$47k</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-3)' }}>MRR</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--fg-3)', fontFamily: 'var(--font-mono)' }}>
            <span>ATUAL</span>
            <span>META $120k</span>
          </div>
          <div className="pm-ov-nsm-bar">
            <span style={{ width: '39%' }} />
          </div>
          <div style={{ fontSize: 10, color: 'var(--fg-3)', fontFamily: 'var(--font-mono)' }}>39% atingido</div>
        </div>

        {/* Mood */}
        <div className="pm-ov-card">
          <div className="pm-ov-label">MOOD</div>
          <div className="pm-ov-mood-bars" style={{ marginTop: 8 }}>
            {MOOD_BARS.map((b, i) => (
              <span key={i} style={{ height: `${b.h}%`, background: b.c }} />
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
            <span style={{ fontSize: 11, fontWeight: 600, color: '#22C55E' }}>Great</span>
            <span style={{ fontSize: 10, color: 'var(--fg-3)' }}>Últimas 4 semanas</span>
          </div>
          <span style={{ fontSize: 10, color: 'var(--accent)', marginTop: 2 }}>Abrir check-ins →</span>
        </div>

        {/* Switching Cost */}
        <div className="pm-ov-card">
          <div className="pm-ov-label">SWITCHING COST</div>
          <div style={{ marginTop: 4 }}>
            <span className="pm-sw-fortress">⊕ FORTRESS</span>
          </div>
          <div className="pm-ov-big" style={{ marginTop: 8 }}>$73.4k</div>
          <div style={{ fontSize: 10, color: 'var(--fg-3)', fontFamily: 'var(--font-mono)' }}>DELTA TOTAL</div>
          <div style={{ fontSize: 10, color: 'var(--fg-2)', marginTop: 4 }}>26.8 months</div>
        </div>
      </div>

      {/* Atenção */}
      <div className="pm-atencao">
        <div className="pm-atencao-h">
          <span>⚠ Atenção</span>
          <span className="pm-pill pm-pill-soft">0</span>
        </div>
        <div className="pm-atencao-ok">
          <span>⊙</span> Sem riscos detectados. Continue assim!
        </div>
      </div>

      {/* Iniciativas mini */}
      <div>
        <div style={{ marginBottom: 8 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14 }}>Iniciativas</span>
          <span style={{ fontSize: 10, color: 'var(--fg-3)', marginLeft: 8 }}>Visão compacta — expanda para análise completa</span>
        </div>
        <div className="pm-init-mini">
          {[
            { l: "TOTAL DE\nINICIATIVAS", v: "4" },
            { l: "ATIVAS",               v: "3/8" },
            { l: "NO AR",                v: "1",   color: "#22C55E" },
            { l: "PENDENTES",            v: "2" },
            { l: "CEMITÉRIO DE\nINICIATIVAS", v: "0", color: "var(--fg-3)" },
          ].map(({ l, v, color }, i) => (
            <div key={i} className="pm-init-mini-box">
              <em>{l}</em>
              <strong style={{ color: color ?? 'var(--fg)' }}>{v}</strong>
            </div>
          ))}
        </div>
      </div>
    </AppChrome>
  )
}
