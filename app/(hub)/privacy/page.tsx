import Link from 'next/link'
import { SITE } from '@/lib/site'

export const metadata = { title: `隱私權政策 | ${SITE.name}` }

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white py-16 px-4">
      <div className="max-w-2xl mx-auto prose prose-gray">
        <h1 className="text-3xl font-black text-gray-900 mb-2">隱私權政策</h1>
        <p className="text-gray-400 text-sm mb-8">最後更新：2026 年 12 月</p>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">一、我們收集哪些資料</h2>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-gray-600">
            <li><strong>購買時</strong>：Stripe 回傳給本站的付款 Email、購買的商品、金額、幣別與付款時間</li>
            <li><strong>登入時</strong>：你的 Email；用 Google 登入時，另有 Google 提供的顯示名稱與大頭貼網址</li>
            <li><strong>上課時</strong>：你在線上課程裡的學習進度</li>
            <li><strong>下載免費資源時</strong>：你填寫的 Email、勾選同意的時間，以及你從哪支影片或哪個平台連過來（例如 YouTube、IG）</li>
            <li><strong>瀏覽時</strong>：影片短網址的點擊次數，以及 Vercel Web Analytics 的彙總瀏覽數據（不使用廣告追蹤）</li>
          </ul>
          <p className="text-gray-600 mt-3">
            本站<strong>不儲存</strong>任何信用卡資料。付款由 Stripe 處理，本站不接觸卡片資訊。
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">二、資料用途</h2>
          <ul className="list-disc pl-5 space-y-1 text-gray-600">
            <li>確認你的購買，提供下載、找回訂單與開通課程</li>
            <li>驗證登入狀態，保存學習進度</li>
            <li>寄送你索取的免費資源，以及你同意接收的 AI 工作流與商品更新（每封信都可取消訂閱）</li>
            <li>處理退費與客服問題</li>
            <li>統計哪些影片與平台帶來訪客，用來改善內容（只看彙總數字）</li>
          </ul>
          <p className="text-gray-600 mt-3">我們不會出售你的個人資料，也不會提供給第三方做行銷。</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">三、第三方服務</h2>
          <p className="text-gray-600 leading-relaxed">本站使用以下服務，各自有其隱私權政策：</p>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-gray-600">
            <li><strong>Stripe</strong>：付款處理與收據</li>
            <li><strong>Supabase</strong>：會員登入與資料儲存</li>
            <li><strong>Google</strong>：Google 帳號登入</li>
            <li><strong>Vercel</strong>：網站託管與彙總瀏覽統計</li>
            <li><strong>YouTube</strong>：商品頁的嵌入影片（使用 youtube-nocookie 網域）</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">四、資料保留</h2>
          <p className="text-gray-600 leading-relaxed">
            帳號、訂單與學習進度會保留到你要求刪除為止；付款紀錄另依 Stripe 與法規要求保存。免費資源的 Email 在你取消訂閱或要求刪除後移除。
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">五、你的權利</h2>
          <p className="text-gray-600 leading-relaxed">
            你可以要求查閱、更正或刪除本站持有的你的個人資料。請來信：
          </p>
          <p className="mt-2">
            <a href={`mailto:${SITE.contactEmail}`} className="text-[var(--ink)] underline">{SITE.contactEmail}</a>
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">六、政策更新</h2>
          <p className="text-gray-600 leading-relaxed">
            本政策如有重大變更，會在本頁公告並更新日期。
          </p>
        </section>

        <div className="border-t pt-6 mt-8">
          <Link href="/" className="text-[var(--ink)] text-sm hover:underline">← 返回首頁</Link>
        </div>
      </div>
    </div>
  )
}
