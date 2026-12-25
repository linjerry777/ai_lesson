import Masthead from '@/components/site/Masthead'
import SiteFooter from '@/components/site/SiteFooter'
import HubChrome from '@/components/store/HubChrome'
import StoreFooter from '@/components/store/StoreFooter'
// Fonts are checked in (scripts/fetch-fonts.mjs) so the build never downloads them.
import '../fonts/hub.css'

export default function HubLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="hub">
      <HubChrome header={<Masthead />} footer={<SiteFooter />} linkFooter={<StoreFooter />}>{children}</HubChrome>
    </div>
  )
}
