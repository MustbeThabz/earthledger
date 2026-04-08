import { ObjectId } from 'mongodb'
import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUserFromRequest } from '@/lib/auth'
import { getDb } from '@/lib/mongodb'

export async function GET(request: NextRequest) {
  const user = await getCurrentUserFromRequest(request)

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const db = await getDb()

  const query: Record<string, unknown> = {
    userId: new ObjectId(user.id),
  }

  if (category) {
    query.category = category
  }

  const data = await db.collection('activities').find(query).sort({ loggedAt: -1 }).toArray()

  return NextResponse.json(
    data.map((activity) => ({
      id: activity._id.toString(),
      user_id: activity.userId.toString(),
      activity_name: activity.activityName,
      category: activity.category,
      quantity: Number(activity.quantity),
      unit: activity.unit,
      co2_factor: Number(activity.co2Factor),
      total_emissions: Number(activity.totalEmissions),
      logged_at: new Date(activity.loggedAt).toISOString(),
    })),
  )
}

export async function POST(request: NextRequest) {
  const user = await getCurrentUserFromRequest(request)

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()
  const db = await getDb()
  await db.collection('activities').insertOne({
    userId: new ObjectId(user.id),
    activityName: body.activity_name,
    category: body.category,
    quantity: Number(body.quantity),
    unit: body.unit,
    co2Factor: Number(body.co2_factor),
    totalEmissions: Number(body.total_emissions),
    loggedAt: new Date().toISOString(),
    createdAt: new Date(),
  })

  return NextResponse.json({ success: true }, { status: 201 })
}
