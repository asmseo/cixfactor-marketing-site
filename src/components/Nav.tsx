'use client'

import { useRouter, usePathname } from 'next/navigation'
import { Copy, Lang } from '@/data/copy'
import { SLUGS, Locale } from '@/lib/slugs'
import LogoMark from './LogoMark'

interface NavProps {
  t: Copy
  lang: Lang
  setLang: (l: Lang) => void
  locale: Locale
}

export default function Nav({ t, lang, setLang, locale }: NavProps) {
  const router = useRouter()
  const pathname = usePathname()
  const slugs = SLUGS[locale]

  function switchLang(next: Lang) {
    setLang(next)
    const nextLocale: Locale = next === 'pt' ? 'pt-br' : 'en'
    const nextSlugs = SLUGS[nextLocale]

    let newPath = `/${nextLocale}/`
    if (pathname.endsWith(`/${slugs.sobre}`) || pathname.includes(`/${slugs.sobre}/`)) {
      newPath = `/${nextLocale}/${nextSlugs.sobre}`
    } else if (pathname.endsWith(`/${slugs.contato}`) || pathname.includes(`/${slugs.contato}/`)) {
      newPath = `/${nextLocale}/${nextSlugs.contato}`
    } else if (pathname.includes('/blog')) {
      // preserve /blog and /blog/[slug] when switching
      const blogMatch = pathname.match(/\/blog(\/.+)?$/)
      newPath = blogMatch ? `/${nextLocale}/blog${blogMatch[1] || ''}` : `/${nextLocale}/blog`
    } else if (pathname.includes('/v2')) {
      newPath = `/${nextLocale}/v2`
    }
    router.push(newPath)
  }

  return (
    <header className="nav">
      <div className="nav-inner">
        <a className="nav-logo" href={`/${locale}/`} aria-label="CixFactor">
          <LogoMark priority size={28} />
        </a>
        <nav className="nav-links">
          <a href={`/${locale}/#modules`}>{t.nav.modules}</a>
          <a href={`/${locale}/#multiclient`}>{t.nav.product}</a>
          <a href={`/${locale}/#pricing`}>{t.nav.pricing}</a>
          <a href={`/${locale}/#customers`}>{t.nav.customers}</a>
          <a href={`/${locale}/blog`}>Blog</a>
        </nav>
        <div className="nav-actions">
          <div className="lang-toggle" role="group" aria-label="Language">
            <button className={lang === 'pt' ? 'is-on' : ''} onClick={() => switchLang('pt')}>PT</button>
            <button className={lang === 'en' ? 'is-on' : ''} onClick={() => switchLang('en')}>EN</button>
          </div>
          <a className="btn btn-ghost" href="#login">{t.nav.login}</a>
          <a className="btn btn-primary" href={`/${locale}/#cta`}>{t.nav.cta}</a>
        </div>
      </div>
    </header>
  )
}
