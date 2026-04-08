'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getCommunity, getSession } from '@/lib/api'
import { Card } from '@/components/ui/card'
import DashboardLayout from '@/components/dashboard-layout'
import { Award, Trophy, Target, Leaf, Users } from 'lucide-react'

interface LeaderboardEntry {
  user_id: string
  display_name: string
  total_emissions: number
  activities_count: number
}

interface CommunityStats {
  totalUsers: number
  totalEmissionsReduced: number
  totalActivitiesLogged: number
}

export default function Community() {
  const [isLoading, setIsLoading] = useState(true)
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [stats, setStats] = useState<CommunityStats>({
    totalUsers: 1000,
    totalEmissionsReduced: 5000,
    totalActivitiesLogged: 50000,
  })
  const router = useRouter()

  useEffect(() => {
    const loadData = async () => {
      try {
        const { session } = await getSession()
        if (!session) {
          router.push('/auth/login')
          return
        }

        const communityData = await getCommunity()
        setLeaderboard(communityData.leaderboard)
        setStats(communityData.stats)
      } catch {
        router.push('/auth/login')
        return
      }

      setIsLoading(false)
    }

    loadData()
  }, [router])

  const sustainabilityTips = [
    {
      icon: Leaf,
      title: 'Choose Sustainable Transport',
      description: 'Walk, bike, or use public transport instead of driving. Even carpooling can reduce emissions by 50%.',
      impact: 'Up to 75% reduction',
    },
    {
      icon: Trophy,
      title: 'Reduce Meat Consumption',
      description: 'Plant-based meals have significantly lower carbon footprints. Try meatless Mondays!',
      impact: 'Up to 50% reduction',
    },
    {
      icon: Target,
      title: 'Switch to Renewable Energy',
      description: 'Use solar panels, wind turbines, or renewable energy plans for your home.',
      impact: 'Up to 80% reduction',
    },
    {
      icon: Award,
      title: 'Buy Local & Seasonal',
      description: 'Reduce transportation emissions by buying locally grown food and products.',
      impact: 'Up to 30% reduction',
    },
    {
      icon: Leaf,
      title: 'Reduce Energy Waste',
      description: 'Improve home insulation, use LED lights, and unplug devices when not in use.',
      impact: 'Up to 40% reduction',
    },
    {
      icon: Users,
      title: 'Share Knowledge',
      description: 'Inspire others to adopt sustainable habits. Community action creates real change.',
      impact: 'Multiplied impact',
    },
  ]

  if (isLoading) {
    return (
      <DashboardLayout activePage="community">
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading community data...</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout activePage="community">
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border/40 bg-card/50 backdrop-blur-sm sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <h1 className="text-3xl font-bold text-foreground">Community</h1>
            <p className="text-muted-foreground">Join thousands making a difference</p>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 py-8">
          {/* Community Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground text-sm mb-2">Active Members</p>
                  <p className="text-3xl font-bold text-foreground">{stats.totalUsers.toLocaleString()}</p>
                </div>
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground text-sm mb-2">CO₂ Reduced</p>
                  <p className="text-3xl font-bold text-foreground">{stats.totalEmissionsReduced.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground mt-1">metric tons</p>
                </div>
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-accent" />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground text-sm mb-2">Activities Logged</p>
                  <p className="text-3xl font-bold text-foreground">{stats.totalActivitiesLogged.toLocaleString()}</p>
                </div>
                <div className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-secondary" />
                </div>
              </div>
            </Card>
          </div>

          {/* Leaderboard */}
          <Card className="p-6 mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-6">Top Contributors</h2>
            <div className="space-y-4">
              {leaderboard.length > 0 ? (
                leaderboard.map((entry, index) => (
                  <div
                    key={entry.user_id}
                    className="flex items-center justify-between p-4 rounded-lg bg-secondary/5 border border-border/40 hover:border-primary/30 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{entry.display_name}</p>
                        <p className="text-xs text-muted-foreground">{entry.activities_count} activities logged</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-foreground">{entry.total_emissions.toFixed(2)}</p>
                      <p className="text-xs text-muted-foreground">kg CO₂ tracked</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground text-center py-8">No leaderboard data yet. Be the first to log activities!</p>
              )}
            </div>
          </Card>

          {/* Sustainability Tips */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-6">Sustainability Tips</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sustainabilityTips.map((tip, index) => {
                const Icon = tip.icon
                return (
                  <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{tip.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{tip.description}</p>
                    <div className="pt-4 border-t border-border/40">
                      <p className="text-xs font-medium text-primary">{tip.impact}</p>
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Call to Action */}
          <Card className="p-8 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold text-foreground">Ready to make a difference?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Every action counts. Start tracking your carbon footprint today and join our community of environmentally conscious individuals.
              </p>
              <p className="text-sm text-muted-foreground italic">
                Together, we can reduce global emissions and create a sustainable future.
              </p>
            </div>
          </Card>
        </main>
      </div>
    </DashboardLayout>
  )
}
