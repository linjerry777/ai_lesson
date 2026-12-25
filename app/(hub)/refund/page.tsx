import Link from 'next/link'
import { SITE } from '@/lib/site'

export const metadata = { title: `退款說明 | ${SITE.name}` }

export default function RefundPage() {
  const mail = <a href={`mailto:${SITE.contactEmail}`} className="text-[var(--ink)] underline">{SITE.contactEmail}</a>
  return (
    <div className="min-h-screen bg-white py-16 px-4">
      <div className="max-w-2xl mx-auto prose prose-gray">
        <h1 className="text-3xl font-black text-gray-900 mb-2">退款說明</h1>
        <p className="text-gray-400 text-sm mb-8">最後更新：2026 年 12 月</p>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">數位商品打開後不退</h2>
          <p className="text-gray-600 leading-relaxed">
            商店賣的是線上數位內容，付款後馬上就能打開和下載。付款前，頁面會請你勾選同意「付款後立即提供，不適用 7 天鑑賞期」。勾選同意並付款後，就不能因為不喜歡或買錯而退款。
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">這些情況我會處理</h2>
          <ul className="list-disc pl-5 space-y-1 text-gray-600">
            <li>打不開、檔案壞掉、少了商品頁寫的內容：補給你，補不了就全額退款</li>
            <li>重複扣款或扣錯金額：退回多收的錢</li>
            <li>付款時沒有看到上面的同意勾選：付款後 7 天內可以全額退款</li>
            <li>這份說明更新前就買的：照你付款當時的退費說明處理</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">怎麼找我</h2>
          <p className="text-gray-600 leading-relaxed">
            來信 {mail}，附上付款時的 Email、商品名稱和遇到的問題，我會在 <strong>3 個工作天內</strong>回覆。款項會退回原付款方式，入帳時間依銀行而定。
          </p>
        </section>

        <div className="bg-gray-100 rounded-xl p-5 mt-6">
          <p className="text-gray-800 text-sm font-semibold mb-1">買之前不確定適不適合？</p>
          <p className="text-gray-800 text-sm">
            每個商品頁都寫了需要什麼、包含什麼、不包含什麼。還是不確定，歡迎先來信問：{SITE.contactEmail}
          </p>
        </div>

        <div className="border-t pt-6 mt-8">
          <Link href="/" className="text-[var(--ink)] text-sm hover:underline">← 返回首頁</Link>
        </div>
      </div>
    </div>
  )
}
