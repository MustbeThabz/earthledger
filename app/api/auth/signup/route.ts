import { NextRequest, NextResponse } from 'next/server'
import { getDb } from '@/lib/mongodb'
import { applySessionCookie, createSession, hashPassword } from '@/lib/auth'

export async function POST(request: NextRequest) {
  const { email, password, displayName } = await request.json()

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
  }

  const db = await getDb()
  const normalizedEmail = String(email).trim().toLowerCase()
  const existingUser = await db.collection('users').findOne({ email: normalizedEmail })

  if (existingUser) {
    return NextResponse.json({ error: 'An account with this email already exists' }, { status: 409 })
  }

  const passwordHash = await hashPassword(String(password))
  const now = new Date()
  const result = await db.collection('users').insertOne({
    email: normalizedEmail,
    passwordHash,
    displayName: String(displayName || normalizedEmail.split('@')[0]).trim(),
    weeklyGoal: 50,
    createdAt: now,
    updatedAt: now,
  })

  const user = {
    id: result.insertedId.toString(),
    email: normalizedEmail,
    display_name: String(displayName || normalizedEmail.split('@')[0]).trim(),
    weekly_goal: 50,
  }

  const { token, expiresAt } = await createSession(user.id)
  const response = NextResponse.json({ user }, { status: 201 })
  applySessionCookie(response, token, expiresAt)
  return response
}
