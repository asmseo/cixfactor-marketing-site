import { hreflang } from '@/lib/slugs'
import AboutPage from '@/components/AboutPage'

export const metadata = hreflang('/pt-br/sobre', '/en/about')

export default function About() {
  return <AboutPage initialLang="en" locale="en" />
}
