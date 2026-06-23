import { Copy } from '@/data/copy'
import SectionHead from './SectionHead'

export default function Pricing({ t }: { t: Copy }) {
  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <SectionHead eyebrow={t.pricing.eyebrow} title={t.pricing.title} sub={t.pricing.sub} />
        <div className="pricing-grid">
          {t.pricing.plans.map((p, i) => (
            <div key={i} className={`plan ${p.highlight ? 'is-highlight' : ''}`}>
              {p.highlight && <span className="plan-flag">Recomendado · Most popular</span>}
              <h3>{p.name}</h3>
              <div className="plan-price">
                <strong>{p.price}</strong>
                <em>{p.per}</em>
              </div>
              <p className="plan-desc">{p.desc}</p>
              <ul className="plan-features">
                {p.features.map((f, j) => (
                  <li key={j}><span className="check">✓</span>{f}</li>
                ))}
                {p.excludes?.map((f, j) => (
                  <li key={`x-${j}`} className="is-off"><span className="x">—</span>{f}</li>
                ))}
              </ul>
              <a
                className={`btn btn-block ${p.highlight ? 'btn-primary' : 'btn-outline'}`}
                href="#cta"
              >
                {p.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
