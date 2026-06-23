import { Copy } from '@/data/copy'
import MockAgencyDashboard from './mocks/MockAgencyDashboard'

interface HeroProps {
  t: Copy
  copyVariant?: 'A' | 'B'
}

export default function Hero({ t, copyVariant = 'B' }: HeroProps) {
  const title = copyVariant === 'B' ? t.hero.titleB : t.hero.titleA
  const sub = copyVariant === 'B' ? t.hero.subB : t.hero.subA

  return (
    <section className="hero" id="top">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="container">
        <div className="hero-inner hero-product">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              {t.hero.eyebrow}
            </div>
            <h1 className="display">
              <span>{title[0]}</span>{' '}
              <span className="display-accent">{title[1]}</span>{' '}
              <span>{title[2]}</span>
            </h1>
            <p className="lede">{sub}</p>
            <div className="hero-ctas">
              <a className="btn btn-primary btn-lg" href="#cta">
                {t.hero.ctaPrimary}
                <span aria-hidden="true">→</span>
              </a>
              <a className="btn btn-ghost btn-lg" href="#demo">
                <span style={{ fontSize: 10, color: 'var(--accent-2)' }}>▶</span>
                {t.hero.ctaSecondary}
              </a>
            </div>
            <div className="hero-proof">
              <span>{t.hero.socialProof}</span>
              <div className="hero-logos">
                {["VOLTAGEM", "PESTO", "BANDEIRANTE", "NORTE LAB", "QUARTZO", "HERON"].map(l => (
                  <span key={l}>{l}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <MockAgencyDashboard />
          </div>
        </div>
      </div>
    </section>
  )
}
