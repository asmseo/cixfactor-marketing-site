import { hreflang } from '@/lib/slugs'
import MarketingSiteV2 from '@/components/MarketingSiteV2'

export const metadata = hreflang('/pt-br/', '/en/')

export default function PtBrHome() {
  return <MarketingSiteV2 initialLang="pt" locale="pt-br" />
}
