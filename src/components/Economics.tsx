import { Copy } from '@/data/copy'
import SectionHead from './SectionHead'

export default function Economics({ t }: { t: Copy }) {
  const e = t.economics

  return (
    <section className="economics" id="economics">
      <div className="container">
        <SectionHead eyebrow={e.eyebrow} title={e.title} sub={e.sub} />

        <div className="econ-equation">
          <span className="econ-eq econ-eq-neutral">{e.equation.a}</span>
          <span className="econ-eq-op" aria-hidden="true">→</span>
          <span className="econ-eq econ-eq-bad">{e.equation.b}</span>
          <span className="econ-eq-op" aria-hidden="true">→</span>
          <span className="econ-eq econ-eq-good">{e.equation.c}</span>
        </div>

        <div className="econ-compare">
          <div className="econ-col econ-col-before">
            <div className="econ-col-label">
              <span className="econ-dot econ-dot-bad" />{e.before.label}
            </div>
            <ul>
              {e.before.items.map((it, i) => (
                <li key={i}>{it}</li>
              ))}
            </ul>
          </div>
          <div className="econ-arrow" aria-hidden="true">→</div>
          <div className="econ-col econ-col-after">
            <div className="econ-col-label">
              <span className="econ-dot econ-dot-good" />{e.after.label}
            </div>
            <ul>
              {e.after.items.map((it, i) => (
                <li key={i}>{it}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="econ-cards">
          {e.cards.map((c, i) => (
            <div key={i} className="econ-card">
              <span className="econ-card-k mono">{c.k}</span>
              <h3>{c.t}</h3>
              <p>{c.b}</p>
            </div>
          ))}
        </div>

        <p className="econ-kicker">{e.kicker}</p>
      </div>
    </section>
  )
}
