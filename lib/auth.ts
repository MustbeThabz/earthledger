import { randomBytes, createHash, timingSafeEqual, scrypt as scryptCallback } from 'crypto'
import { promisify } from 'util'
import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'
import { ObjectId } from 'mongodb'
import { getDb } from '@/lib/mongodb'

const scrypt = promisify(scryptCallback)
const SESSION_COOKIE = 'footprint_session'
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7

export interface AuthUser {
  id: string
  email: string
  display_name: string
  weekly_goal: number
}

function sha256(value: string) {
  return createHash('sha256').update(value).digest('hex')
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString('hex')
  const derived = (await scrypt(password, salt, 64)) as Buffer
  return `${salt}:${derived.toString('hex')}`
}

export async function verifyPassword(password: string, storedHash: string) {
  const [salt, key] = storedHash.split(':')
  if (!salt || !key) return false
  const derived = (await scrypt(password, salt, 64)) as Buffer
  const keyBuffer = Buffer.from(key, 'hex')
  if (derived.length !== keyBuffer.length) return false
  return timingSafeEqual(derived, keyBuffer)
}

function sanitizeUser(user: {
  _id: ObjectId
  email: string
  displayName?: string
  weeklyGoal?: number
}): AuthUser {
  return {
    id: user._id.toString(),
    email: user.email,
    display_name: user.displayName ?? user.email.split('@')[0],
    weekly_goal: user.weeklyGoal ?? 50,
  }
}

export async function createSession(userId: string) {
  const db = await getDb()
  const token = randomBytes(32).toString('hex')
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS)

  await db.collection('sessions').insertOne({
    userId: new ObjectId(userId),
    tokenHash: sha256(token),
    expiresAt,
    createdAt: new Date(),
  })

  return { token, expiresAt }
}

export function applySessionCookie(response: NextResponse, token: string, expiresAt: Date) {
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    expires: expiresAt,
    path: '/',
  })
}

export function clearSessionCookie(response: NextResponse) {
  response.cookies.set(SESSION_COOKIE, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    expires: new Date(0),
    path: '/',
  })
}

async function getUserForToken(token: string | undefined) {
  if (!token) return null

  const db = await getDb()
  const session = await db.collection('sessions').findOne({
    tokenHash: sha256(token),
    expiresAt: { $gt: new Date() },
  })

  if (!session) return null

  const user = await db.collection('users').findOne({
    _id: session.userId,
  })

  if (!user) return null

  return sanitizeUser(user as {
    _id: ObjectId
    email: string
    displayName?: string
    weeklyGoal?: number
  })
}

export async function getCurrentUser() {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE)?.value
  return getUserForToken(token)
}

export async function getCurrentUserFromRequest(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value
  return getUserForToken(token)
}

export async function deleteSessionByRequest(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value
  if (!token) return

  const db = await getDb()
  await db.collection('sessions').deleteOne({
    tokenHash: sha256(token),
  })
}
