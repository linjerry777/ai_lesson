import Link from 'next/link'
import { SITE } from '@/lib/site'

export const metadata = { title: `使用條款 | ${SITE.name}` }

export default function TermsPage() {
  const mail = <a href={`mailto:${SITE.contactEmail}`} className="text-green-600 underline">{SITE.contactEmail}</a>
  return (
    <div className="min-h-screen bg-white py-16 px-4">
      <div className="max-w-2xl mx-auto prose prose-gray">
        <h1 className="text-3xl font-black text-gray-900 mb-2">使用條款</h1>
        <p className="text-gray-400 text-sm mb-8">最後更新：2026 年 12 月</p>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">一、服務說明</h2>
          <p className="text-gray-600 leading-relaxed">
            {SITE.name}（以下簡稱「本站」）是 Jerry Lin 經營的 AI 工作流網站，提供：
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-gray-600">
            <li>影片筆記：每支影片的重點整理、可複製的提示詞與工具清單，免費閱讀</li>
            <li>免費資源：留下 Email 後可下載的模板與指令</li>
            <li>商店：付費的數位商品，包括指令包、工作流套件（可下載的檔案）與線上課程（例如 Claude Code 實戰課）</li>
          </ul>
          <p className="text-gray-600 mt-3">各商品的內容、需求與「不包含」項目，以該商品頁面的說明為準。</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">二、購買與付款</h2>
          <ul className="list-disc pl-5 space-y-1 text-gray-600">
            <li>付款透過 Stripe 結帳頁完成，購買時不需要先註冊帳號。本站不經手、也不儲存任何信用卡資料。</li>
            <li>付款完成後，付款成功頁會提供下載或開啟內容的入口；Stripe 也會寄收據到你結帳時填的 Email。</li>
            <li>付款成功頁關掉了，可以到「找回購買內容」頁，用付款時的 Email 登入找回。</li>
            <li>標示「即將推出」的商品尚未開賣，不會收費。</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">三、會員帳號</h2>
          <ul className="list-disc pl-5 space-y-1 text-gray-600">
            <li>你可以用 Google 帳號或 Email 登入連結登入本站。登入用來找回訂單、開啟課程與保存學習進度。</li>
            <li>線上課程會開通給「付款時使用的 Email」：請用同一個 Email 登入。</li>
            <li>帳號僅供你個人使用，請勿把帳號或下載連結分享給他人。</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">四、使用授權與智慧財產權</h2>
          <p className="text-gray-600 leading-relaxed">
            本站的文字、提示詞、程式碼、模板與課程內容的著作權屬於 Jerry Lin。購買後你取得個人使用授權：
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-gray-600">
            <li><strong>可以</strong>：用商品做出你自己的成品（腳本、圖片、影片、網站等），成品歸你，可以商用或幫客戶製作</li>
            <li><strong>不可以</strong>：轉售、公開上傳或免費分享商品本身（檔案、提示詞合集、課程內容）</li>
            <li><strong>不可以</strong>：把帳號或下載連結提供給沒有購買的人</li>
          </ul>
          <p className="text-gray-600 mt-3">本站頻道角色（例如小訊、麻糬、奶烙）不包含在任何商品授權內。</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">五、退費</h2>
          <p className="text-gray-600 leading-relaxed">
            退費方式請見 <Link href="/refund" className="text-green-600 underline">退費政策</Link>。
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">六、免責聲明</h2>
          <p className="text-gray-600 leading-relaxed">
            本站內容以教學與示範為目的。商品中用到的第三方服務（例如 Claude、Stripe、Supabase、Vercel、YouTube、Instagram）可能隨時更新介面、價格或政策，本站不對因此造成的操作差異或額外費用負責。AI 產生的結果每次可能不同，請自行檢查後再使用。
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">七、條款修改</h2>
          <p className="text-gray-600 leading-relaxed">
            本站可能更新本條款，重大變更會在本頁公告並更新日期。購買當下適用的條款，以你付款時本頁的版本為準。
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">八、聯絡我們</h2>
          <p className="text-gray-600">有任何問題，請來信：{mail}</p>
        </section>

        <div className="border-t pt-6 mt-8">
          <Link href="/" className="text-green-600 text-sm hover:underline">← 返回首頁</Link>
        </div>
      </div>
    </div>
  )
}
