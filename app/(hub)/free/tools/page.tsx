import type { Metadata } from 'next'
import CopyButton from '@/components/site/CopyButton'
import { BackLink, PageTitle } from '@/components/site/ui'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: `做影片的工具怎麼裝 | ${SITE.name}`,
  description: '讓 Claude 幫你剪片要裝什麼：Claude 電腦版、ffmpeg、yt-dlp、Python、Higgsfield。貼一段話，讓 Claude 幫你裝。',
  alternates: { canonical: '/free/tools' },
}

const INSTALL = `請幫我把做影片要用的工具裝好。我是新手，請用白話。

1. 先看我的電腦是 Windows 還是 Mac，再檢查這三個裝了沒：ffmpeg、yt-dlp、Python 3。
2. 沒裝的才裝。Windows 用 winget，Mac 用 Homebrew。只從官方來源裝。裝之前先列給我看，我說「裝」才開始。
3. 裝好後各跑一次，告訴我版本。如果找不到指令，教我把 Claude 關掉重開再試。
4. 再裝 Python 的 numpy、opencv-python、scipy。
5. 最後實際測一次：用 ffmpeg 做一支 2 秒的測試影片，抽一格畫面給我看。

全部成功就說「可以開始做片了」。有哪個失敗，直接告訴我是哪個、要怎麼辦。`

const CHECK = `請檢查 Higgsfield 有沒有連上。只看我剩多少點數和有哪些影片模型，不要生成任何東西。`

const WHAT = [
  ['ffmpeg', '剪片、接片、抽畫格', 'winget install Gyan.FFmpeg', 'brew install ffmpeg'],
  ['yt-dlp', '抓參考片來看畫格', 'winget install yt-dlp.yt-dlp', 'brew install yt-dlp'],
  ['Python', '算節拍、排剪接表', 'winget install Python.Python.3.12', 'brew install python'],
]

const link = 'font-bold underline underline-offset-4'

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12 border-t border-[var(--rule)] pt-8">
      <h2 className="flex items-baseline gap-4 text-[26px] font-black leading-snug"><span className="font-display text-[34px] leading-none">{n}</span>{title}</h2>
      <div className="mt-4 space-y-4 text-[17px] leading-8">{children}</div>
    </section>
  )
}

function Paste({ text }: { text: string }) {
  return (
    <div className="rounded-[22px] bg-[var(--tile)] p-5">
      <p className="whitespace-pre-line break-words text-[16px] leading-7">{text}</p>
      <div className="mt-4"><CopyButton text={text} /></div>
    </div>
  )
}

/** Open to everyone, no email: buyers of the fight pack start here. */
export default function ToolsPage() {
  return (
    <main className="px-5 pb-28 pt-6 sm:px-8 sm:pt-10">
      <div className="mx-auto max-w-[760px]">
        <BackLink href="/free">全部免費教學</BackLink>
        <PageTitle>做影片的工具怎麼裝</PageTitle>
        <p className="mt-3 text-[17px] leading-8 text-[var(--ink-2)]">裝一次就好。大部分是貼一段話，讓 Claude 幫你裝。</p>

        <Step n={1} title="裝 Claude 電腦版">
          <p>要能讓 Claude 動你電腦裡的檔案，它才能幫你剪片。這要付費方案（Pro 以上），免費帳號不行。</p>
          <ol className="list-decimal space-y-1 pl-6">
            <li>下載：<a className={link} href="https://claude.ai/claude-code/desktop-download?platform=win">Windows</a>　<a className={link} href="https://claude.ai/claude-code/desktop-download?platform=mac">Mac</a></li>
            <li>打開、登入，點上面的「Code」分頁</li>
            <li>在電腦開一個空資料夾，選 Local，再選那個資料夾</li>
          </ol>
        </Step>

        <Step n={2} title="貼這段，讓 Claude 裝剪片工具">
          <Paste text={INSTALL} />
          <details className="rounded-[22px] border border-[var(--rule)] px-5">
            <summary className="flex min-h-14 cursor-pointer items-center font-black">想自己裝，或想知道裝了什麼</summary>
            <ul className="space-y-5 pb-5">
              {WHAT.map(([name, use, win, mac]) => (
                <li key={name}>
                  <b>{name}</b>：{use}
                  <code className="mt-1 block break-words text-[15px] leading-7">Windows：{win}</code>
                  <code className="block break-words text-[15px] leading-7">Mac：{mac}</code>
                </li>
              ))}
            </ul>
          </details>
        </Step>

        <Step n={3} title="連接 Higgsfield（做影片）">
          <ol className="list-decimal space-y-1 pl-6">
            <li>打開 <a className={link} href="https://claude.ai/customize/connectors">Claude 的連接器設定</a></li>
            <li>新增自訂連接器，名字填 Higgsfield，網址貼這個：</li>
          </ol>
          <Paste text="https://mcp.higgsfield.ai/mcp" />
          <p>按「連接」，登入你的 Higgsfield 帳號。回到 Claude，貼這句確認：</p>
          <Paste text={CHECK} />
          <p className="rounded-[22px] bg-[#fff4c2] px-5 py-4"><b>小心扣點：</b>我有一次從 Claude 裡直接送，扣了 16 點；改到 Higgsfield 網站按「Generate Free」就沒扣。有沒有免費，以當天按鈕上寫的為準。</p>
        </Step>

        <Step n={4} title="畫圖用什麼">
          <p>我是用 Codex 畫的。沒有也沒關係：讓 Claude 寫好畫圖指令，貼到 ChatGPT 畫，再把圖存進同一個資料夾。</p>
        </Step>
      </div>
    </main>
  )
}
