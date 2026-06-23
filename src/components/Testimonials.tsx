import { Copy } from '@/data/copy'
import SectionHead from './SectionHead'

export default function Testimonials({ t }: { t: Copy }) {
  return (
    <section className="testimonials" id="customers">
      <div className="container">
        <SectionHead eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} />
        <div className="testimonials-grid">
          {t.testimonials.items.map((q, i) => (
            <figure key={i} className="testimonial">
              <div className="quote-mark" aria-hidden="true">&ldquo;</div>
              <blockquote>{q.quote}</blockquote>
              <figcaption>
                <div className="avatar" />
                <div>
                  <strong>{q.name}</strong>
                  <em>{q.role}</em>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
