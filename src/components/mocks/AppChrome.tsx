'use client'

import React from 'react'
import LogoMark from '../LogoMark'

const CLIENTS = [
  { name: "Volta Labs",    ind: "B2B SaaS",    c: "#0FB7A4" },
  { name: "Fauna Studio",  ind: "E-commerce",  c: "#22C55E" },
  { name: "Meridian",      ind: "Consultoria", c: "#FF4D6D" },
  { name: "Halo Growth",   ind: "Marketing",   c: "#FFB020" },
  { name: "Drift & Co",    ind: "B2B",         c: "#9B7FFF" },
  { name: "Nova Ventures", ind: "Venture",     c: "#64748B" },
]

const AGENCY_NAV = [
  { icon: "▱", label: "Início" },
  { icon: "⊞", label: "Clientes" },
  { icon: "⊠", label: "Tarefas" },
  { icon: "⊡", label: "Reuniões" },
  { icon: "⚙", label: "Configurações" },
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
  { icon: "▤", label: "Análise & Scoring" },
  { icon: "⊟", label: "Roadmap" },
  { icon: "◐", label: "Equipe & Permissões" },
  { icon: "⚙", label: "Configurações" },
  { icon: "⊟", label: "Base de conhecimento" },
]

interface AppChromeProps {
  mode?: 'agency' | 'client'
  clientIdx?: number
  activeNav?: string
  children: React.ReactNode
}

export default function AppChrome({
  mode = 'client',
  clientIdx = 0,
  activeNav = '',
  children,
}: AppChromeProps) {
  const client = CLIENTS[clientIdx]

  return (
    <div className="pm-app">
      {/* ─── Top bar ─── */}
      <div className="pm-app-bar">
        <div className="pm-app-logo">
          <span className="pm-app-logo-mark" aria-hidden="true">
            <LogoMark size={15} variant="mark" />
          </span>
          <span>NEXUS<em>AGENCY</em></span>
        </div>

        <div className="pm-app-bar-center">
          <div className="pm-topbar-toggle">
            <button className={`pm-topbar-btn ${mode === 'agency' ? 'is-active' : ''}`}>
              ▱ Agência
            </button>
            <button className={`pm-topbar-btn ${mode === 'client' ? 'is-active' : ''}`}>
              ● Cliente
            </button>
          </div>
        </div>

        <div className="pm-app-bar-right">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          <div style={{ width: 22, height: 22, borderRadius: '50%', background: '#0FB7A4', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: '#fff' }}>
            A
          </div>
        </div>
      </div>

      {/* ─── Body ─── */}
      <div className="pm-app-body">
        <aside className="pm-app-side">
          {mode === 'agency' ? (
            <>
              <div className="pm-app-side-h" style={{ paddingTop: 8 }}>AGÊNCIA</div>
              {AGENCY_NAV.map(({ icon, label }) => (
                <span key={label} className={`pm-app-nav ${activeNav === label ? 'is-active' : ''}`}>
                  <em>{icon}</em>{label}
                </span>
              ))}
            </>
          ) : (
            <>
              <div className="pm-sidebar-list">
                {CLIENTS.map((c, i) => (
                  <div key={c.name} className={`pm-sidebar-li ${i === clientIdx ? 'is-active' : ''}`}>
                    <div
                      className="pm-sidebar-dot"
                      style={{ background: i === clientIdx ? c.c : 'rgba(255,255,255,0.18)' }}
                    />
                    <div className="pm-sidebar-li-info">
                      <span>{c.name}</span>
                      <em>{c.ind}</em>
                    </div>
                  </div>
                ))}
              </div>
              <div className="pm-app-side-h">CLIENTE ATIVO</div>
              {CLIENT_NAV.map(({ icon, label }) => (
                <span key={label} className={`pm-app-nav ${activeNav === label ? 'is-active' : ''}`}>
                  <em>{icon}</em>{label}
                </span>
              ))}
            </>
          )}
        </aside>
        <main className="pm-app-main">{children}</main>
      </div>
    </div>
  )
}
