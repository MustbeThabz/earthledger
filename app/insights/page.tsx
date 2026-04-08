'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getActivities, getSession, type Activity } from '@/lib/api'
import { Card } from '@/components/ui/card'
import { TrendingDown, Award, Zap, Lightbulb } from 'lucide-react'
import DashboardLayout from '@/components/dashboard-layout'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function Insights() {
  const [isLoading, setIsLoading] = useState(true)
  const [activities, setActivities] = useState<Activity[]>([])
  const [dailyData, setDailyData] = useState<any[]>([])
  const [topActivities, setTopActivities] = useState<any[]>([])
  const [insights, setInsights] = useState<string[]>([])
  const router = useRouter()

  useEffect(() => {
    const loadInsights = async () => {
      try {
        const { session } = await getSession()
        if (!session) {
          router.push('/auth/login')
          return
        }

        const activitiesData = await getActivities()
        setActivities([...activitiesData].reverse())

        const sortedActivities = [...activitiesData].reverse()

        const dailyMap: Record<string, number> = {}
        sortedActivities.forEach((activity) => {
          const date = new Date(activity.logged_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
          dailyMap[date] = (dailyMap[date] || 0) + activity.total_emissions
        })

        const dailyDataArray = Object.entries(dailyMap).map(([date, emissions]) => ({
          date,
          emissions: parseFloat(emissions.toFixed(2)),
        }))
        setDailyData(dailyDataArray)

        const activityMap: Record<string, number> = {}
        sortedActivities.forEach((activity) => {
          activityMap[activity.activity_name] = (activityMap[activity.activity_name] || 0) + activity.total_emissions
        })

        const topActivitiesArray = Object.entries(activityMap)
          .map(([name, emissions]) => ({
            name,
            emissions: parseFloat(emissions.toFixed(2)),
          }))
          .sort((a, b) => b.emissions - a.emissions)
          .slice(0, 5)
        setTopActivities(topActivitiesArray)

        const newInsights: string[] = []
        const totalEmissions = sortedActivities.reduce((sum, a) => sum + a.total_emissions, 0)

        const categories = {
          transport: 0,
          food: 0,
          energy: 0,
        } as Record<string, number>

        sortedActivities.forEach((activity) => {
          if (Object.prototype.hasOwnProperty.call(categories, activity.category)) {
            categories[activity.category] += activity.total_emissions
          }
        })

        const highestCategory = Object.entries(categories).sort((a, b) => b[1] - a[1])[0]
        if (highestCategory && highestCategory[1] > 0 && totalEmissions > 0) {
          const percentage = ((highestCategory[1] / totalEmissions) * 100).toFixed(0)
          newInsights.push(
            `Your ${highestCategory[0]} activities account for ${percentage}% of your total emissions. Consider alternatives!`
          )
        }

        if (categories.transport > 0) {
          newInsights.push(
            'Using public transport instead of driving can reduce your emissions by up to 75%.'
          )
        }

        if (categories.food > 0) {
          newInsights.push(
            'Reducing meat consumption, especially beef, can significantly lower your food-related emissions.'
          )
        }

        if (categories.energy > 0) {
          newInsights.push(
            'Switch to renewable energy sources or improve insulation to reduce energy emissions by 30-50%.'
          )
        }

        if (totalEmissions < 50) {
          newInsights.push(
            'Congratulations! Your carbon footprint is below average. Keep up the sustainable lifestyle!'
          )
        }

        setInsights(newInsights)
      } catch {
        router.push('/auth/login')
        return
      }

      setIsLoading(false)
    }

    loadInsights()
  }, [router])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Analyzing your data...</p>
        </div>
      </div>
    )
  }

  return (
    <DashboardLayout activePage="insights">
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border/40 bg-card/50 backdrop-blur-sm sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <h1 className="text-3xl font-bold text-foreground">Analytics & Insights</h1>
            <p className="text-muted-foreground">Track patterns and get personalized recommendations</p>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-2">Total Emissions</p>
                <p className="text-3xl font-bold text-foreground">
                  {activities.reduce((sum, a) => sum + a.total_emissions, 0).toFixed(2)}
                </p>
                <p className="text-xs text-muted-foreground mt-1">kg CO₂</p>
              </div>
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <TrendingDown className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-2">Activities Logged</p>
                <p className="text-3xl font-bold text-foreground">{activities.length}</p>
                <p className="text-xs text-muted-foreground mt-1">total</p>
              </div>
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-accent" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-2">Daily Average</p>
                <p className="text-3xl font-bold text-foreground">
                  {(activities.reduce((sum, a) => sum + a.total_emissions, 0) / Math.max(1, new Set(activities.map(a => new Date(a.logged_at).toDateString())).size)).toFixed(2)}
                </p>
                <p className="text-xs text-muted-foreground mt-1">kg CO₂/day</p>
              </div>
              <div className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-secondary" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-2">Top Activity</p>
                <p className="text-3xl font-bold text-foreground">{topActivities[0]?.name || 'N/A'}</p>
                <p className="text-xs text-muted-foreground mt-1">{topActivities[0]?.emissions.toFixed(2) || 0} kg CO₂</p>
              </div>
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Lightbulb className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Daily Trend */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-foreground mb-6">Emissions Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="emissions"
                  stroke="oklch(0.5 0.15 142.5)"
                  dot={{ fill: 'oklch(0.5 0.15 142.5)' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Top Activities */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-foreground mb-6">Top Activities</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topActivities}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="emissions" fill="oklch(0.6 0.15 35)" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Insights */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-6">Personalized Insights</h2>
          {insights.length > 0 ? (
            <div className="space-y-4">
              {insights.map((insight, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-primary/5 border border-primary/20 flex gap-4"
                >
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Lightbulb className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-sm text-foreground leading-relaxed">{insight}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">
              Log some activities to get personalized insights!
            </p>
          )}
        </Card>
        </main>
      </div>
    </DashboardLayout>
  )
}
