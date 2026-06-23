import { Copy } from '@/data/copy'
import SectionHead from './SectionHead'

export default function Personas({ t }: { t: Copy }) {
  return (
    <section className="personas">
      <div className="container">
        <SectionHead eyebrow={t.personas.eyebrow} title={t.personas.title} />
        <div className="personas-grid">
          {t.personas.items.map((p, i) => (
            <div key={i} className="persona-card">
              <div className="persona-num mono">0{i + 1}</div>
              <h4>{p.who}</h4>
              <blockquote>{p.pain}</blockquote>
              <p>{p.how}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
