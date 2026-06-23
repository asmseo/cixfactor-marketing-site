import { Copy } from '@/data/copy'
import SectionHead from './SectionHead'

export default function Features({ t }: { t: Copy }) {
  return (
    <section className="features" id="modules">
      <div className="container">
        <SectionHead eyebrow={t.features.eyebrow} title={t.features.title} sub={t.features.sub} />
        <div className="features-grid">
          {t.features.items.map((f, i) => (
            <div key={i} className="feature-card">
              <span className="feature-tag mono">{f.tag}</span>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
