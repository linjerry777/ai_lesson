import { NextResponse, type NextRequest } from 'next/server'

/** Video notes were retired on 2026-12-25; old links open the free downloads. */
export const GET = (request: NextRequest) => NextResponse.redirect(new URL('/free', request.url))
