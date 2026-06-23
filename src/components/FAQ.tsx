'use client'

import { useState } from 'react'
import { Copy } from '@/data/copy'
import SectionHead from './SectionHead'

export default function FAQ({ t }: { t: Copy }) {
  const [open, setOpen] = useState(0)

  return (
    <section className="faq">
      <div className="container">
        <SectionHead eyebrow={t.faq.eyebrow} title={t.faq.title} />
        <div className="faq-list">
          {t.faq.items.map((f, i) => (
            <div key={i} className="faq-item">
              <button className="faq-q" onClick={() => setOpen(i === open ? -1 : i)}>
                <span>{f.q}</span>
                <span className="faq-toggle">{i === open ? '–' : '+'}</span>
              </button>
              {i === open && <p className="faq-a">{f.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
