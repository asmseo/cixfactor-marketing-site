import { hreflang } from '@/lib/slugs'
import ContactPage from '@/components/ContactPage'

export const metadata = hreflang('/pt-br/contato', '/en/contact')

export default function Contato() {
  return <ContactPage initialLang="pt" locale="pt-br" />
}
