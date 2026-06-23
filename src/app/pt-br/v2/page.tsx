import { hreflang } from '@/lib/slugs'
import MarketingSite from '@/components/MarketingSite'

export const metadata = hreflang('/pt-br/v2', '/en/v2')

export default function PtBrV2() {
  return <MarketingSite initialLang="pt" locale="pt-br" />
}
