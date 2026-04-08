'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getProfile, getSession, signOut, updateProfile } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import DashboardLayout from '@/components/dashboard-layout'

interface UserProfile {
  id: string
  email: string
  display_name: string
  weekly_goal: number
}

export default function Settings() {
  const [isLoading, setIsLoading] = useState(true)
  const [user, setUser] = useState<UserProfile | null>(null)
  const [displayName, setDisplayName] = useState('')
  const [weeklyGoal, setWeeklyGoal] = useState('50')
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')
  const router = useRouter()

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const { session } = await getSession()
        if (!session) {
          router.push('/auth/login')
          return
        }

        const profile = await getProfile()
        setUser(profile)
        setDisplayName(profile.display_name || '')
        setWeeklyGoal(profile.weekly_goal.toString())
      } catch {
        router.push('/auth/login')
        return
      }
      setIsLoading(false)
    }

    loadProfile()
  }, [router])

  const handleSave = async () => {
    if (!user) return

    setIsSaving(true)
    setSaveMessage('')

    try {
      const updatedUser = await updateProfile({
        display_name: displayName,
        weekly_goal: parseFloat(weeklyGoal),
      })

      setUser(updatedUser)

      setSaveMessage('Settings saved successfully!')
      setTimeout(() => setSaveMessage(''), 3000)
    } catch (error) {
      console.error('Error saving settings:', error)
      setSaveMessage('Error saving settings')
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading settings...</p>
        </div>
      </div>
    )
  }

  return (
    <DashboardLayout activePage="settings">
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border/40 bg-card/50 backdrop-blur-sm sticky top-0 z-40">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Profile Settings */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-foreground mb-6">Profile</h2>
            <div className="space-y-6">
              <div>
                <Label htmlFor="displayName" className="text-base mb-2 block">
                  Display Name
                </Label>
                <Input
                  id="displayName"
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Your name"
                  className="w-full"
                />
              </div>

              <div>
                <Label htmlFor="weeklyGoal" className="text-base mb-2 block">
                  Weekly CO₂ Goal (kg)
                </Label>
                <Input
                  id="weeklyGoal"
                  type="number"
                  min="0"
                  step="0.1"
                  value={weeklyGoal}
                  onChange={(e) => setWeeklyGoal(e.target.value)}
                  placeholder="50"
                  className="w-full"
                />
                <p className="text-sm text-muted-foreground mt-2">
                  Set your target weekly carbon emissions goal. The average person produces around 50 kg CO₂ per week.
                </p>
              </div>

              {saveMessage && (
                <div className={`p-4 rounded-lg text-sm ${
                  saveMessage.includes('successfully')
                    ? 'bg-primary/10 text-primary border border-primary/30'
                    : 'bg-destructive/10 text-destructive border border-destructive/30'
                }`}>
                  {saveMessage}
                </div>
              )}

              <Button
                onClick={handleSave}
                disabled={isSaving}
                className="w-full"
              >
                {isSaving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </Card>

          {/* Account Settings */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-foreground mb-6">Account</h2>
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-secondary/5 border border-border/40">
                <p className="text-sm text-muted-foreground mb-1">Email</p>
                <p className="font-medium text-foreground">
                  {user?.email}
                </p>
              </div>
              <Button
                variant="outline"
                className="w-full text-destructive hover:text-destructive"
                onClick={async () => {
                  await signOut()
                  router.push('/')
                }}
              >
                Sign Out
              </Button>
            </div>
          </Card>
        </div>
      </main>
      </div>
    </DashboardLayout>
  )
}
