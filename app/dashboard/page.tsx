'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getActivities, getProfile, getSession } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Plus, TrendingDown, Target, BarChart3, Activity } from 'lucide-react'
import DashboardLayout from '@/components/dashboard-layout'
import EmissionsChart from '@/components/charts/emissions-chart'
import ActivityForm from '@/components/activity-form'
import GoalsPanel from '@/components/goals-panel'

interface UserProfile {
  id: string
  display_name: string
  weekly_goal: number
}

interface ActivityLog {
  id: string
  activity_name: string
  category: string
  total_emissions: number
  logged_at: string
}

export default function Dashboard() {
  const [isLoading, setIsLoading] = useState(true)
  const [user, setUser] = useState<UserProfile | null>(null)
  const [activities, setActivities] = useState<ActivityLog[]>([])
  const [showActivityForm, setShowActivityForm] = useState(false)
  const [totalEmissions, setTotalEmissions] = useState(0)
  const router = useRouter()

  useEffect(() => {
    const loadData = async () => {
      try {
        const { session } = await getSession()
        if (!session) {
          router.push('/auth/login')
          return
        }

        const profile = await getProfile()
        setUser(profile)

        const activitiesData = await getActivities()
        setActivities(activitiesData)
        const total = activitiesData.reduce((sum, act) => sum + act.total_emissions, 0)
        setTotalEmissions(total)
      } catch {
        router.push('/auth/login')
        return
      }

      setIsLoading(false)
    }

    loadData()
  }, [router])



  const handleActivityAdded = () => {
    setShowActivityForm(false)
    const loadActivities = async () => {
      const activitiesData = await getActivities()
      setActivities(activitiesData)
      const total = activitiesData.reduce((sum, act) => sum + act.total_emissions, 0)
      setTotalEmissions(total)
    }
    loadActivities()
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <DashboardLayout activePage="dashboard">
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border/40 bg-card/50 backdrop-blur-sm sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
              <p className="text-muted-foreground">Welcome back, {user?.display_name || 'User'}</p>
            </div>
            <Button onClick={() => setShowActivityForm(true)} size="lg">
              <Plus className="w-5 h-5 mr-2" />
              Log Activity
            </Button>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-2">This Week</p>
                <p className="text-3xl font-bold text-foreground">{totalEmissions.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground mt-1">kg CO₂</p>
              </div>
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-2">Weekly Goal</p>
                <p className="text-3xl font-bold text-foreground">{user?.weekly_goal || 50}</p>
                <p className="text-xs text-muted-foreground mt-1">kg CO₂ target</p>
              </div>
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-accent" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-2">Status</p>
                <p className="text-3xl font-bold text-foreground">
                  {totalEmissions <= (user?.weekly_goal || 50) ? '✓' : '↑'}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {totalEmissions <= (user?.weekly_goal || 50) ? 'On Track' : 'Above Goal'}
                </p>
              </div>
              <div className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center">
                <TrendingDown className="w-6 h-6 text-secondary" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-2">Activities</p>
                <p className="text-3xl font-bold text-foreground">{activities.length}</p>
                <p className="text-xs text-muted-foreground mt-1">logged this week</p>
              </div>
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>
        </div>

        {/* Charts and Goals */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-foreground mb-6">Emissions by Category</h2>
              <EmissionsChart activities={activities} />
            </Card>
          </div>
          <GoalsPanel weeklyGoal={user?.weekly_goal || 50} currentEmissions={totalEmissions} />
        </div>

        {/* Recent Activities */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-6">Recent Activities</h2>
          <div className="space-y-4">
            {activities.length > 0 ? (
              activities.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between p-4 rounded-lg bg-secondary/5 border border-border/40">
                  <div>
                    <p className="font-medium text-foreground">{activity.activity_name}</p>
                    <p className="text-sm text-muted-foreground capitalize">{activity.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-foreground">{activity.total_emissions.toFixed(2)} kg CO₂</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(activity.logged_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <Activity className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
                <p className="text-muted-foreground">No activities logged yet. Start tracking your carbon footprint!</p>
                <Button onClick={() => setShowActivityForm(true)} className="mt-4">
                  Log Your First Activity
                </Button>
              </div>
            )}
          </div>
        </Card>
      </main>

        {/* Activity Form Modal */}
        {showActivityForm && (
          <ActivityForm
            onClose={() => setShowActivityForm(false)}
            onActivityAdded={handleActivityAdded}
          />
        )}
      </div>
    </DashboardLayout>
  )
}
