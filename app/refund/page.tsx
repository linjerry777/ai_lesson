import Link from 'next/link'
import { SITE } from '@/lib/site'

export const metadata = { title: `退費政策 | ${SITE.name}` }

export default function RefundPage() {
  const mail = <a href={`mailto:${SITE.contactEmail}`} className="text-green-600 underline">{SITE.contactEmail}</a>
  return (
    <div className="min-h-screen bg-white py-16 px-4">
      <div className="max-w-2xl mx-auto prose prose-gray">
        <h1 className="text-3xl font-black text-gray-900 mb-2">退費政策</h1>
        <p className="text-gray-400 text-sm mb-8">最後更新：2026 年 12 月</p>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">7 天退費保證</h2>
          <p className="text-gray-600 leading-relaxed">
            在商店購買的指令包、工作流套件或線上課程，如果你在付款後 <strong>7 天內</strong>覺得不適合，可以申請全額退費，不需要說明理由。
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">如何申請</h2>
          <p className="text-gray-600 leading-relaxed">
            來信 {mail}，主旨寫「退費申請」，並附上：
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-gray-600">
            <li>付款時使用的 Email</li>
            <li>Stripe 寄給你的收據（直接轉寄即可），或付款日期與商品名稱</li>
          </ul>
          <p className="text-gray-600 mt-3">
            我會在 <strong>3 個工作天內</strong>回覆並透過 Stripe 退款。款項會退回原付款方式，通常 5–10 個工作天入帳，實際時間依發卡銀行而定。
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">退費之後</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-600">
            <li>該筆訂單的使用授權即終止，課程權限會關閉</li>
            <li>已下載的檔案請刪除，不要再使用或分享</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">不適用退費的情況</h2>
          <ul className="list-disc pl-5 space-y-1 text-gray-600">
            <li>付款超過 7 天後才提出申請</li>
            <li>違反 <Link href="/terms" className="text-green-600 underline">使用條款</Link>，例如轉售、公開分享商品或下載連結</li>
          </ul>
        </section>

        <div className="bg-green-50 border border-green-200 rounded-xl p-5 mt-6">
          <p className="text-green-800 text-sm font-semibold mb-1">買之前不確定適不適合？</p>
          <p className="text-green-700 text-sm">
            每個商品頁都寫了需要什麼、包含什麼、不包含什麼。還是不確定，歡迎先來信問：{SITE.contactEmail}
          </p>
        </div>

        <div className="border-t pt-6 mt-8">
          <Link href="/" className="text-green-600 text-sm hover:underline">← 返回首頁</Link>
        </div>
      </div>
    </div>
  )
}
