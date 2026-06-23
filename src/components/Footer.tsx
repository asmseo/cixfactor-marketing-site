import { Copy } from '@/data/copy'
import { SLUGS, Locale } from '@/lib/slugs'
import LogoMark from './LogoMark'

// Map display label → slug key or static path
const LABEL_KEY: Record<string, 'sobre' | 'contato'> = {
  'Sobre': 'sobre', 'About': 'sobre',
  'Contato': 'contato', 'Contact': 'contato',
}
// Labels that resolve to a static path (same in all locales)
const STATIC_PATHS: Record<string, string> = {
  'Blog': 'blog',
}

export default function Footer({ t, locale = 'pt-br' }: { t: Copy; locale?: Locale }) {
  const slugs = SLUGS[locale]

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid" style={{ gridTemplateColumns: '1fr auto' }}>
          <div className="footer-brand">
            <a className="nav-logo" href={`/${locale}/`} aria-label="CixFactor">
              <LogoMark size={36} />
            </a>
            <p>{t.footer.tag}</p>
          </div>
          {t.footer.cols.map((c, i) => (
            <div key={i} className="footer-col">
              <strong>{c.t}</strong>
              <ul>
                {c.l.map(li => {
                  const slugKey = LABEL_KEY[li]
                  const staticPath = STATIC_PATHS[li]
                  const href = slugKey
                    ? `/${locale}/${slugs[slugKey]}`
                    : staticPath
                      ? `/${locale}/${staticPath}`
                      : undefined
                  return (
                    <li key={li}>
                      {href
                        ? <a href={href}>{li}</a>
                        : <span style={{ color: 'var(--fg-3)' }}>{li}</span>}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>{t.footer.copyright}</span>
          <span className="mono">v3.2 · São Paulo · sa-east-1</span>
        </div>
      </div>
    </footer>
  )
}
