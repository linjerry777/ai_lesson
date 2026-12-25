import { NextResponse, type NextRequest } from 'next/server'
import { getVideo, noteTarget } from '@/lib/content'

/** Retired note pages: an old link opens what that video was offering. */
export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const video = getVideo((await params).slug)
  return NextResponse.redirect(new URL(video ? noteTarget(video) : '/free', request.url))
}
