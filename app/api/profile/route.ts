import { NextRequest, NextResponse } from 'next/server'
import { ObjectId } from 'mongodb'
import { getCurrentUserFromRequest } from '@/lib/auth'
import { getDb } from '@/lib/mongodb'

export async function GET(request: NextRequest) {
  const user = await getCurrentUserFromRequest(request)

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  return NextResponse.json(user)
}

export async function PATCH(request: NextRequest) {
  const user = await getCurrentUserFromRequest(request)

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { display_name, weekly_goal } = await request.json()
  const db = await getDb()

  await db.collection('users').updateOne(
    { _id: new ObjectId(user.id) },
    {
      $set: {
        displayName: String(display_name || user.display_name).trim(),
        weeklyGoal: Number(weekly_goal ?? user.weekly_goal),
        updatedAt: new Date(),
      },
    },
  )

  const updatedUser = await db.collection('users').findOne({ _id: new ObjectId(user.id) })

  return NextResponse.json({
    id: user.id,
    email: user.email,
    display_name: String((updatedUser as { displayName?: string })?.displayName ?? user.display_name),
    weekly_goal: Number((updatedUser as { weeklyGoal?: number })?.weeklyGoal ?? user.weekly_goal),
  })
}
