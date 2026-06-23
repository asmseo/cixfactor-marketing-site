export const SLUGS = {
  'pt-br': { sobre: 'sobre',  contato: 'contato' },
  'en':    { sobre: 'about',  contato: 'contact'  },
} as const

export type Locale = keyof typeof SLUGS

export const SITE = 'https://cixfactor.com'

/** hreflang alternates for a given pair of paths */
export function hreflang(ptPath: string, enPath: string) {
  return {
    alternates: {
      canonical: `${SITE}${ptPath}`,
      languages: {
        'pt-BR':    `${SITE}${ptPath}`,
        'en':       `${SITE}${enPath}`,
        'x-default': `${SITE}/pt-br/`,
      },
    },
  }
}
