import type { Pack, PackCategory } from '@/lib/video-packs'

/** A taste of the talk: one line you paste, what comes back, and one line for when it is not good enough. */
const TALK: Record<PackCategory, { ask: string; get: string; fix: string }> = {
  cat: { ask: '給我 3 個新版本。第 0 秒就要看得到奇怪或好笑的畫面，不能等。', get: '3 個點子，和它推薦哪一個', fix: '動得太慢，像慢動作。動作改成一開始就發生。' },
  history: { ask: '每個人只講一件事，而且一定來自查到的事實。至少 2 個地方用現代人的說法開玩笑。', get: '每個人一問一答，每句都有事實編號', fix: '太像課本了。每一句改成你會跟朋友講的話。' },
  anime: { ask: '我還想看到更瘋狂、更狂野的戰鬥，畫風可以隨著戰鬥變換。先派 5 個子代理同時去學，一個看一塊。', get: '「哪一秒、鏡頭在哪、怎麼打」的清單，再寫成新腳本', fix: '還是太安全。挑最普通的 3 鏡，換成整個場地被翻過來、撕下來或拿來當武器。' },
  avatar: { ask: '前 3 秒就說出最讓人意外的事，不要自我介紹，不要說「大家好」。', get: '5 種開頭，和一篇 30 秒的稿', fix: '太用力了，像在推銷。改成像在跟坐旁邊的人說話。' },
}

/** What you paste, step by step. Shown once, right under the buy box. */
export default function PackHow({ pack }: { pack: Pack }) {
  const { ask, get, fix } = TALK[pack.category]
  const mine = 'ml-auto w-fit max-w-[88%] rounded-3xl rounded-br-md bg-[var(--ink)] px-5 py-3.5 text-white'
  return (
    <section className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 className="text-[26px] font-black lg:text-[32px]">貼這些話給 Claude</h2>
        <div className="mt-6 space-y-3 rounded-[22px] bg-[var(--tile)] p-4 text-[17px] font-bold leading-8 sm:p-6 lg:text-[19px]">
          <p className={mine}>{ask}</p>
          <p className="w-fit max-w-[88%] rounded-3xl rounded-bl-md bg-white px-5 py-3.5"><span className="block text-[14px] font-medium text-[var(--ink-2)]">Claude 會給你</span>{get}</p>
          <p className={mine}><span className="block text-[14px] font-medium text-white/70">不滿意就貼</span>{fix}</p>
        </div>
      </div>
      <div>
        <h2 className="text-[26px] font-black lg:text-[32px]">{pack.steps.length} 步做完</h2>
        <ol className="mt-6 gap-x-8 sm:columns-2">{pack.steps.map((step, index) => (
          <li key={step} className="flex break-inside-avoid items-baseline gap-3 border-b border-[var(--rule)] py-3 text-[17px] font-bold leading-7"><span className="font-display w-7 shrink-0 text-[24px] leading-none">{index + 1}</span>{step}</li>
        ))}</ol>
        {pack.category === 'avatar' && <p className="mt-4 text-[15px] leading-7 text-[var(--ink-2)]">影片裡兩位是我頻道的主持人，圖片沒有附。示範片後來另外修過臉，你的可能要多試幾次。只能用自己的臉和聲音，或對方答應的。</p>}
      </div>
    </section>
  )
}
