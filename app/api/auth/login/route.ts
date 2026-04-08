import { NextRequest, NextResponse } from 'next/server'
import { ObjectId } from 'mongodb'
import { applySessionCookie, createSession, verifyPassword } from '@/lib/auth'
import { getDb } from '@/lib/mongodb'

export async function POST(request: NextRequest) {
  const { email, password } = await request.json()

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
  }

  const db = await getDb()
  const normalizedEmail = String(email).trim().toLowerCase()
  const user = await db.collection('users').findOne({ email: normalizedEmail })

  if (!user) {
    return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 })
  }

  const isValidPassword = await verifyPassword(
    String(password),
    String((user as { passwordHash?: string }).passwordHash ?? ''),
  )

  if (!isValidPassword) {
    return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 })
  }

  const userId =
    (user as { _id: ObjectId })._id instanceof ObjectId
      ? (user as { _id: ObjectId })._id.toString()
      : String((user as { _id: string })._id)

  const sessionUser = {
    id: userId,
    email: normalizedEmail,
    display_name: String((user as { displayName?: string }).displayName ?? normalizedEmail.split('@')[0]),
    weekly_goal: Number((user as { weeklyGoal?: number }).weeklyGoal ?? 50),
  }

  const { token, expiresAt } = await createSession(userId)
  const response = NextResponse.json({ user: sessionUser })
  applySessionCookie(response, token, expiresAt)
  return response
}
