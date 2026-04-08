import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUserFromRequest } from '@/lib/auth'
import { getDb } from '@/lib/mongodb'

export async function GET(request: NextRequest) {
  const user = await getCurrentUserFromRequest(request)

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const db = await getDb()
  const [users, activities] = await Promise.all([
    db.collection('users').find({}, { projection: { displayName: 1, email: 1 } }).toArray(),
    db.collection('activities').find({}).toArray(),
  ])

  const userStats = new Map<string, { total: number; count: number }>()

  activities.forEach((activity) => {
    const userId = String(activity.userId)
    const existing = userStats.get(userId) ?? { total: 0, count: 0 }
    existing.total += Number(activity.totalEmissions ?? 0)
    existing.count += 1
    userStats.set(userId, existing)
  })

  const leaderboard = Array.from(userStats.entries())
    .map(([userId, stats]) => {
      const profile = users.find((entry) => entry._id.toString() === userId)
      return {
        user_id: userId,
        display_name: String(profile?.displayName ?? profile?.email?.split('@')[0] ?? 'Anonymous'),
        total_emissions: Number(stats.total.toFixed(2)),
        activities_count: stats.count,
      }
    })
    .sort((a, b) => b.total_emissions - a.total_emissions)
    .slice(0, 10)

  const totalTrackedEmissions = activities.reduce(
    (sum, activity) => sum + Number(activity.totalEmissions ?? 0),
    0,
  )

  return NextResponse.json({
    leaderboard,
    stats: {
      totalUsers: users.length,
      totalEmissionsReduced: Number((totalTrackedEmissions / 1000).toFixed(2)),
      totalActivitiesLogged: activities.length,
    },
  })
}
