'use client'

import { useState } from 'react'
import COPY from '@/data/copy'
import { Lang } from '@/data/copy'
import { SLUGS, Locale } from '@/lib/slugs'
import Nav from './Nav'
import Footer from './Footer'

interface Props { initialLang?: Lang; locale?: Locale }

export default function AboutPage({ initialLang = 'pt', locale = 'pt-br' }: Props) {
  const [lang, setLang] = useState<Lang>(initialLang)
  const t = COPY[lang]
  const slugs = SLUGS[locale]

  const content = {
    pt: {
      eyebrow: 'Sobre',
      heroTitle: ['A agência não perde', 'clientes por falta', 'de trabalho.'],
      heroAccent: 'Perde por falta de visibilidade.',
      heroSub: 'O CixFactor foi construído para mudar isso.',

      manifestoEyebrow: 'Manifesto',
      manifestoTitle: 'Construído por quem viveu a dor.',
      manifestoBody: [
        'Cada cliente vivia numa aba diferente. NSM em uma planilha, tarefas no Basecamp, knowledge base no Notion, mood do cliente na cabeça de quem esteve na última reunião. O risco estava sempre lá — mas nunca visível até tarde demais.',
        'Quando o sinal aparecia, já era e-mail de cancelamento. E aí começava o ciclo: vendas corria para repor, o time acelerava para compensar, e o crescimento estagnava com todo mundo ocupado tapando buraco.',
        'Criamos o CixFactor com uma crença simples: agência que enxerga a carteira inteira, age antes. Agência que age antes, retém. Agência que retém, cresce de verdade — por expansão, não por reposição.',
      ],

      historyEyebrow: 'Nossa história',
      historyTitle: 'Nasceu da frustração de quem gerenciava clientes.',
      historyBody: [
        'Não é uma ferramenta inventada em sala de reunião. É o produto que quem gerenciou carteiras de agência queria ter existido — e não existia.',
        'O CixFactor começou como a camada que faltava: acima do Basecamp, acima do Notion, acima do Linear. O lugar onde a saúde de cada conta vive, os sinais de risco emergem antes de virar crise, e o contexto acumulado por meses de trabalho vira switching cost real.',
        'Hoje protegemos carteiras de agências em LATAM. Cada feature nasce de um problema real, reportado por quem usa a ferramenta no dia a dia.',
      ],

      valuesTitle: 'O que guia o produto',
      values: [
        { k: '01', t: 'Visibilidade real', b: 'Uma tela que mostra o estado de verdade da carteira — não um dashboard de vaidade.' },
        { k: '02', t: 'Ação antes da crise', b: 'Sinal de risco semanas antes, não notificação de cancelamento horas depois.' },
        { k: '03', t: 'Contexto como ativo', b: 'Cada check-in, NSM e decisão registrada vira switching cost — e retenção.' },
      ],

      ctaTitle: 'Pronto para enxergar a carteira?',
      ctaSub: 'Assinatura direta. Onboarding em 20 minutos.',
      ctaPrimary: 'Começar agora',
      ctaSecondary: 'Falar com a gente',
    },
    en: {
      eyebrow: 'About',
      heroTitle: ['Agencies don\'t lose clients', 'because of bad work.', ''],
      heroAccent: 'They lose them because of blind spots.',
      heroSub: 'CixFactor was built to change that.',

      manifestoEyebrow: 'Manifesto',
      manifestoTitle: 'Built by people who lived the pain.',
      manifestoBody: [
        'Every client lived in a different tab. NSMs in a spreadsheet, tasks in Basecamp, knowledge base in Notion, client mood stuck in the head of whoever attended the last meeting. The risk was always there — just never visible until too late.',
        'By the time the signal appeared, it was already a cancellation email. And the cycle began: sales scrambling to replace, the team accelerating to compensate, and growth stalling with everyone patching holes.',
        'We built CixFactor around one belief: agencies that see the whole book act before it\'s too late. Agencies that act before retain. Agencies that retain grow for real — by expansion, not replacement.',
      ],

      historyEyebrow: 'Our story',
      historyTitle: 'Born from the frustration of managing client books.',
      historyBody: [
        'This is not a tool invented in a boardroom. It\'s the product that everyone who has managed an agency\'s client book wished had existed — and didn\'t.',
        'CixFactor started as the missing layer: above Basecamp, above Notion, above Linear. The place where each account\'s health lives, risk signals surface before becoming a crisis, and months of accumulated context become real switching cost.',
        'Today we protect agency books across LATAM. Every feature comes from a real problem reported by people using the tool day to day.',
      ],

      valuesTitle: 'What drives the product',
      values: [
        { k: '01', t: 'Real visibility', b: 'A screen that shows the true state of the book — not a vanity dashboard.' },
        { k: '02', t: 'Action before the crisis', b: 'Risk signal weeks ahead, not a cancellation notification hours later.' },
        { k: '03', t: 'Context as an asset', b: 'Every check-in, NSM and recorded decision becomes switching cost — and retention.' },
      ],

      ctaTitle: 'Ready to see the whole book?',
      ctaSub: 'Direct subscription. Onboarding in 20 minutes.',
      ctaPrimary: 'Get started',
      ctaSecondary: 'Talk to us',
    },
  }

  const c = content[lang]

  return (
    <>
      <Nav t={t} lang={lang} setLang={setLang} locale={locale} />
      <main>

        {/* ── Hero ── */}
        <section style={{ position: 'relative', padding: 'clamp(80px,10vw,140px) 0 clamp(60px,8vw,100px)', overflow: 'hidden', isolation: 'isolate' }}>
          <div className="hero-grid-bg" aria-hidden="true" />
          <div className="hero-glow" aria-hidden="true" />
          <div className="container">
            <div style={{ maxWidth: 720 }}>
              <div className="eyebrow" style={{ marginBottom: 28 }}>
                <span className="eyebrow-dot" />
                {c.eyebrow}
              </div>
              <h1 className="display" style={{ fontSize: 'clamp(36px,5vw,72px)' }}>
                {c.heroTitle[0]}<br />
                {c.heroTitle[1]}<br />
                <span className="display-accent">{c.heroAccent}</span>
              </h1>
              <p className="lede" style={{ fontSize: 'clamp(15px,1.2vw,18px)', marginTop: 24 }}>{c.heroSub}</p>
            </div>
          </div>
        </section>

        {/* ── Manifesto ── */}
        <section style={{ padding: 'var(--pad-section) 0', borderTop: '1px solid var(--line)' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.4fr)', gap: 'clamp(40px,6vw,100px)', alignItems: 'start' }}>
              <div>
                <div className="eyebrow" style={{ marginBottom: 20 }}>
                  <span className="eyebrow-dot" />
                  {c.manifestoEyebrow}
                </div>
                <h2 className="display" style={{ fontSize: 'clamp(26px,3vw,44px)', lineHeight: 1.1 }}>
                  {c.manifestoTitle}
                </h2>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                {c.manifestoBody.map((p, i) => (
                  <p key={i} style={{ margin: 0, color: i === 0 ? 'var(--fg)' : 'var(--fg-2)', fontSize: 16, lineHeight: 1.75 }}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Values ── */}
        <section style={{ padding: 'var(--pad-section) 0', borderTop: '1px solid var(--line)', background: 'linear-gradient(180deg, rgba(255,255,255,0.012), transparent)' }}>
          <div className="container">
            <h2 style={{ margin: '0 0 clamp(32px,4vw,56px)', fontFamily: 'var(--font-mono)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.16em', color: 'var(--fg-3)' }}>
              {c.valuesTitle}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 'var(--gap-card)' }}>
              {c.values.map(v => (
                <div key={v.k} className="econ-card">
                  <span className="econ-card-k">{v.k}</span>
                  <h3>{v.t}</h3>
                  <p>{v.b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── History ── */}
        <section style={{ padding: 'var(--pad-section) 0', borderTop: '1px solid var(--line)' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.4fr)', gap: 'clamp(40px,6vw,100px)', alignItems: 'start' }}>
              <div>
                <div className="eyebrow" style={{ marginBottom: 20 }}>
                  <span className="eyebrow-dot" />
                  {c.historyEyebrow}
                </div>
                <h2 className="display" style={{ fontSize: 'clamp(26px,3vw,44px)', lineHeight: 1.1 }}>
                  {c.historyTitle}
                </h2>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                {c.historyBody.map((p, i) => (
                  <p key={i} style={{ margin: 0, color: i === 0 ? 'var(--fg)' : 'var(--fg-2)', fontSize: 16, lineHeight: 1.75 }}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="final-cta">
          <div className="container">
            <div className="final-cta-inner">
              <div className="final-cta-bg" aria-hidden="true" />
              <h2 className="display">{c.ctaTitle}</h2>
              <p className="lede" style={{ margin: '16px auto 0', textAlign: 'center' }}>{c.ctaSub}</p>
              <div className="hero-ctas" style={{ justifyContent: 'center', marginTop: 32 }}>
                <a className="btn btn-primary btn-lg" href={`/${locale}/#cta`}>{c.ctaPrimary} <span aria-hidden="true">→</span></a>
                <a className="btn btn-ghost btn-lg" href={`/${locale}/${slugs.contato}`}>{c.ctaSecondary}</a>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer t={t} locale={locale} />
    </>
  )
}
