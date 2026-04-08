import { NextRequest, NextResponse } from 'next/server'
import { clearSessionCookie, deleteSessionByRequest } from '@/lib/auth'

export async function POST(request: NextRequest) {
  await deleteSessionByRequest(request)
  const response = NextResponse.json({ success: true })
  clearSessionCookie(response)
  return response
}
