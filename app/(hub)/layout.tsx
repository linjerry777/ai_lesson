import HubChrome from '@/components/store/HubChrome'
import StoreFooter from '@/components/store/StoreFooter'
import StoreHeader from '@/components/store/StoreHeader'
// Fonts are checked in (scripts/fetch-fonts.mjs) so the build never downloads them.
import '../fonts/hub.css'

export default function HubLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="hub">
      <HubChrome header={<StoreHeader />} footer={<StoreFooter />}>{children}</HubChrome>
    </div>
  )
}
