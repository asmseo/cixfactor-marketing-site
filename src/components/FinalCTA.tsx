import { Copy } from '@/data/copy'

export default function FinalCTA({ t }: { t: Copy }) {
  return (
    <section className="final-cta" id="cta">
      <div className="container">
        <div className="final-cta-inner">
          <div className="final-cta-bg" aria-hidden="true" />
          <h2 className="display">{t.cta.title}</h2>
          <p className="lede">{t.cta.sub}</p>
          <div className="hero-ctas">
            <a className="btn btn-primary btn-lg" href="https://app.cixfactor.com">
              {t.cta.ctaPrimary}<span>→</span>
            </a>
            <a className="btn btn-ghost btn-lg" href="#demo">
              {t.cta.ctaSecondary}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
