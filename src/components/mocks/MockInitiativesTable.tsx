'use client'

import AppChrome from './AppChrome'

// [name, status, cix, risk, effort, roi, align, reco]
const ROWS: [string, string, number, string, string, string, number, string][] = [
  ["Sprint AI Outreach",     "EM ANDAMENTO", 82, "LOW",    "M", "187%", 76, "KEEP"],
  ["Pipeline Automator",     "VALIDAÇÃO",    71, "LOW",    "M", "124%", 58, "KEEP"],
  ["Market Expansion EU",    "RASCUNHO",     43, "MEDIUM", "M", "52%",  38, "PARK"],
  ["Partner Hub",            "VALIDAÇÃO",    61, "LOW",    "M", "91%",  49, "KEEP"],
  ["SEO Content Cluster",    "EM ANDAMENTO", 68, "LOW",    "S", "143%", 62, "KEEP"],
  ["Data Enrichment Layer",  "RASCUNHO",     29, "MEDIUM", "L", "18%",  22, "KILL"],
]

const STATUS_COLORS: Record<string, string> = {
  "EM ANDAMENTO": "var(--good)",
  "VALIDAÇÃO":    "var(--warn)",
  "RASCUNHO":     "var(--fg-3)",
}

const RECO_STYLES: Record<string, { bg: string; color: string; border: string }> = {
  KEEP: { bg: "rgba(34,197,94,0.1)",   color: "var(--good)", border: "rgba(34,197,94,0.3)" },
  PARK: { bg: "rgba(255,176,32,0.1)",  color: "var(--warn)", border: "rgba(255,176,32,0.3)" },
  KILL: { bg: "rgba(255,77,109,0.1)",  color: "var(--bad)",  border: "rgba(255,77,109,0.3)" },
}

export default function MockInitiativesTable() {
  return (
    <AppChrome mode="client" clientIdx={0} activeNav="Iniciativas">
      <div className="pm-app-head">
        <div>
          <h3>Iniciativas</h3>
          <span className="pm-app-sub">6 cadastradas — 6 exibidas. Decida o que sobrevive.</span>
        </div>
      </div>

      <div className="pm-filter-row">
        <span className="pm-input">Buscar iniciativas…</span>
        <span className="pm-input">Todos os status ▾</span>
        <span className="pm-input">Todas as… ▾</span>
        <span className="pm-input">⋮ Mais filtros</span>
        <span className="pm-toggle" style={{ marginLeft: 'auto' }}>
          <em className="is-active">▦ Table</em>
          <em>▤ Kanban</em>
        </span>
      </div>

      <div className="pm-init-table">
        <div className="pm-irow pm-irow-h">
          <span>INICIATIVA</span>
          <span>STATUS</span>
          <span>CIX</span>
          <span>RISCO</span>
          <span>ESFORÇO</span>
          <span>ROI</span>
          <span>ALINHAMENTO</span>
          <span>RECO</span>
        </div>
        {ROWS.map(([name, status, cix, risk, effort, roi, align, reco], i) => {
          const rStyle = RECO_STYLES[reco] ?? RECO_STYLES.PARK
          const cixColor = cix >= 70 ? 'var(--good)' : cix >= 50 ? 'var(--warn)' : 'var(--bad)'
          const riskColor = risk === 'LOW' ? 'var(--good)' : risk === 'MEDIUM' ? 'var(--warn)' : 'var(--bad)'
          return (
            <div key={i} className="pm-irow">
              <span style={{ fontWeight: i === 0 ? 600 : undefined }}>{name}</span>
              <span>
                <span style={{
                  fontFamily: 'var(--font-mono)', fontSize: 8, letterSpacing: '0.08em',
                  padding: '2px 6px', borderRadius: 4, border: '1px solid var(--line)',
                  background: 'rgba(255,255,255,0.04)', color: STATUS_COLORS[status] ?? 'var(--fg-2)'
                }}>{status}</span>
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 500, fontSize: 13, color: cixColor }}>{cix}</span>
              <span style={{ color: riskColor, fontSize: 10 }}>● {risk}</span>
              <span>{effort}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>{roi}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>{align}</span>
              <span>
                <span style={{
                  fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.1em',
                  padding: '2px 8px', borderRadius: 4, border: `1px solid ${rStyle.border}`,
                  background: rStyle.bg, color: rStyle.color
                }}>{reco}</span>
              </span>
            </div>
          )
        })}
      </div>
    </AppChrome>
  )
}
