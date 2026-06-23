import { Copy, Lang } from '@/data/copy'

const LABEL: Record<Lang, string> = {
  pt: 'Por que usar o CixFactor',
  en: 'Why use CixFactor',
}

export default function MetricsBand({ t, lang }: { t: Copy; lang: Lang }) {
  return (
    <section className="metrics-band">
      <div className="container">
        <div className="metrics-inner">
          <div className="metrics-label">{LABEL[lang]}</div>
          <div className="metrics-grid">
            {t.metrics.map((m, i) => (
              <div key={i} className="metric">
                <strong className="mono">{m.v}</strong>
                <span>{m.l}</span>
                <em>{m.s}</em>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
