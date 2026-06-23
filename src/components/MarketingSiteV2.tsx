'use client'

import { useState } from 'react'
import COPY_V2 from '@/data/copy-v2'
import { Lang } from '@/data/copy'
import { Locale } from '@/lib/slugs'
import Nav from './Nav'
import Hero from './Hero'
import MetricsBand from './MetricsBand'
import MultiClient from './MultiClient'
import Economics from './Economics'
import Demo from './Demo'
import Features from './Features'
import Personas from './Personas'
import Testimonials from './Testimonials'
import Pricing from './Pricing'
import FAQ from './FAQ'
import FinalCTA from './FinalCTA'
import Footer from './Footer'

interface Props { initialLang?: Lang; locale?: Locale }

export default function MarketingSiteV2({ initialLang = 'pt', locale = 'pt-br' }: Props) {
  const [lang, setLang] = useState<Lang>(initialLang)
  const t = COPY_V2[lang]

  return (
    <>
      <Nav t={t} lang={lang} setLang={setLang} locale={locale} />
      <main>
        {/* Hero variant A: dor de falta de visibilidade */}
        <Hero t={t} copyVariant="A" />
        <MetricsBand t={t} lang={lang} />
        {/* MultiClient ANTES da economics — a feature é a resposta imediata à dor */}
        <MultiClient t={t} />
        <Economics t={t} />
        <Demo t={t} />
        <Features t={t} />
        <Personas t={t} />
        <Testimonials t={t} />
        <Pricing t={t} />
        <FAQ t={t} />
        <FinalCTA t={t} />
      </main>
      <Footer t={t} locale={locale} />
    </>
  )
}
