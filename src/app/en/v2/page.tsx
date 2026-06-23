import { hreflang } from '@/lib/slugs'
import MarketingSite from '@/components/MarketingSite'

export const metadata = hreflang('/pt-br/v2', '/en/v2')

export default function EnV2() {
  return <MarketingSite initialLang="en" locale="en" />
}
