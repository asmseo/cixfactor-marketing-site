'use client'

import AppChrome from './AppChrome'

type SW = 'fortress' | 'strong' | 'exposed' | 'na'

const CLIENTS: {
  n: string; ind: string; sw: SW; ci: string
  health: number | null; nsm: string; init: string; cix: number | null
}[] = [
  { n: "Volta Labs",    ind: "B2B SaaS",    sw: "fortress", ci: "Jun 9",  health: 91, nsm: "74%", init: "A2·L0", cix: 78 },
  { n: "Fauna Studio",  ind: "E-commerce",  sw: "strong",   ci: "Jun 9",  health: 72, nsm: "38%", init: "A1·L1", cix: 61 },
  { n: "Meridian",      ind: "Consultoria", sw: "exposed",  ci: "Jun 2",  health: 51, nsm: "9%",  init: "A0·L0", cix: 34 },
  { n: "Halo Growth",   ind: "Marketing",   sw: "na",       ci: "—",      health: null, nsm: "—",  init: "A0·L2", cix: 29 },
  { n: "Drift & Co",    ind: "B2B",         sw: "strong",   ci: "Jun 2",  health: 68, nsm: "52%", init: "A2·L0", cix: 55 },
  { n: "Nova Ventures", ind: "Venture",     sw: "na",       ci: "—",      health: null, nsm: "—",  init: "A0·L0", cix: null },
]

function SwBadge({ type }: { type: SW }) {
  if (type === 'fortress') return <span className="pm-sw-fortress">⊕ FORTRESS</span>
  if (type === 'strong')   return <span className="pm-sw-strong">⊕ STRONG</span>
  if (type === 'exposed')  return <span className="pm-sw-exposed">⊕ EXPOSED</span>
  return <span className="pm-sw-na">N/A</span>
}

function healthColor(h: number) {
  return h >= 70 ? '#22C55E' : h >= 50 ? '#FFB020' : '#FF4D6D'
}

export default function MockAgencyDashboard() {
  return (
    <AppChrome mode="agency" activeNav="Início">
      <div className="pm-app-head">
        <div>
          <h3>Início</h3>
          <span className="pm-app-sub">Priorize sua carteira hoje.</span>
        </div>
        <button className="pm-btn pm-btn-primary">+ Gerenciar clientes</button>
      </div>

      {/* Risk stats */}
      <div className="pm-grid-6" style={{ gridTemplateColumns: 'repeat(4,1fr)' }}>
        {[
          { l: "CLIENTES EM RISCO",          v: "1",   color: "#FFB020" },
          { l: "DECISÕES PENDENTES",          v: "3",   color: undefined },
          { l: "TAREFAS ATRASADAS (MÉDIA)",   v: "11%", color: undefined },
          { l: "CLIENTES EXPOSED",            v: "1",   color: "#FF4D6D" },
        ].map(({ l, v, color }, i) => (
          <div key={i} className="pm-stat">
            <em>{l}</em>
            <strong style={{ fontSize: 26, color }}>{v}</strong>
            <span style={{ fontSize: 10, color: 'var(--fg-3)' }}>Ver detalhes →</span>
          </div>
        ))}
      </div>

      {/* Portfolio table */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <span className="pm-section-h" style={{ margin: 0 }}>CARTEIRA DE CLIENTES</span>
          <div style={{ display: 'flex', gap: 4 }}>
            <span className="pm-tab is-active" style={{ fontSize: 10, padding: '4px 10px', borderBottom: '2px solid var(--accent)', color: 'var(--fg)' }}>Saúde</span>
            <span className="pm-tab" style={{ fontSize: 10, padding: '4px 10px', color: 'var(--fg-3)' }}>Switching cost</span>
          </div>
          <span style={{ fontSize: 10, color: 'var(--fg-3)', fontFamily: 'var(--font-mono)' }}>6 clientes</span>
        </div>

        <div className="pm-ptable">
          <div className="pm-ptrow pm-ptrow-h">
            <span>CLIENTE</span>
            <span>SWITCHING COST</span>
            <span>ÚLTIMO CHECK-IN</span>
            <span>SAÚDE</span>
            <span>NSM</span>
            <span>INICIATIVAS</span>
            <span>CIXSCORE</span>
            <span></span>
          </div>
          {CLIENTS.map((c, i) => {
            const hc = c.health ? healthColor(c.health) : undefined
            return (
              <div key={i} className="pm-ptrow">
                <span className="pm-ptrow-client">
                  <strong>{c.n}</strong>
                  <em>{c.ind}</em>
                </span>
                <span><SwBadge type={c.sw} /></span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-2)' }}>{c.ci}</span>
                <span>
                  {c.health ? (
                    <div>
                      <div className="pm-health-num" style={{ color: hc }}>{c.health}</div>
                      <div className="pm-health-mini-bar">
                        <span style={{ width: `${c.health}%`, background: hc }} />
                      </div>
                    </div>
                  ) : <span className="pm-dim">—</span>}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: c.nsm === '—' ? 'var(--fg-3)' : 'var(--fg)' }}>{c.nsm}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-2)' }}>{c.init}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: c.cix ? 'var(--fg)' : 'var(--fg-3)' }}>
                  {c.cix ?? '—'}
                </span>
                <span style={{ color: 'var(--fg-3)', fontSize: 11 }}>→</span>
              </div>
            )
          })}
        </div>
      </div>
    </AppChrome>
  )
}
