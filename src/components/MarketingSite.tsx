'use client'

import { useState } from 'react'
import COPY, { Lang } from '@/data/copy'
import { Locale } from '@/lib/slugs'
import Nav from './Nav'
import Hero from './Hero'
import MetricsBand from './MetricsBand'
import Economics from './Economics'
import Demo from './Demo'
import Features from './Features'
import MultiClient from './MultiClient'
import Personas from './Personas'
import Testimonials from './Testimonials'
import Pricing from './Pricing'
import FAQ from './FAQ'
import FinalCTA from './FinalCTA'
import Footer from './Footer'

interface Props { initialLang?: Lang; locale?: Locale }

export default function MarketingSite({ initialLang = 'pt', locale = 'pt-br' }: Props) {
  const [lang, setLang] = useState<Lang>(initialLang)
  const t = COPY[lang]

  return (
    <>
      <Nav t={t} lang={lang} setLang={setLang} locale={locale} />
      <main>
        <Hero t={t} copyVariant="B" />
        <MetricsBand t={t} lang={lang} />
        <Economics t={t} />
        <Demo t={t} />
        <Features t={t} />
        <MultiClient t={t} />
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
