'use client'

import { useState, useEffect } from 'react'
import { Copy } from '@/data/copy'
import SectionHead from './SectionHead'
import MockAgencyDashboard from './mocks/MockAgencyDashboard'
import MockClientOverview from './mocks/MockClientOverview'
import MockClientHealth from './mocks/MockClientHealth'
import MockInitiativesTable from './mocks/MockInitiativesTable'

const STAGES = [MockAgencyDashboard, MockClientOverview, MockClientHealth, MockInitiativesTable]

export default function Demo({ t }: { t: Copy }) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setStep(s => (s + 1) % 4), 3500)
    return () => clearInterval(id)
  }, [])

  const Stage = STAGES[step]

  return (
    <section className="demo" id="demo">
      <div className="container">
        <SectionHead eyebrow={t.demo.eyebrow} title={t.demo.title} sub={t.demo.sub} />
        <div className="demo-frame">
          <div className="demo-stage">
            <div key={step}><Stage /></div>
          </div>
          <div className="demo-steps">
            {t.demo.steps.map((s, i) => (
              <button
                key={i}
                className={`demo-step ${i === step ? 'is-active' : ''}`}
                onClick={() => setStep(i)}
              >
                <span className="mono">{s.n}</span>
                <strong>{s.t}</strong>
                <em>{s.b}</em>
                {i === step && <span className="demo-progress" />}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
