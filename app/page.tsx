'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Leaf, TrendingDown, Target, BarChart3 } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      {/* Navigation */}
      <nav className="border-b border-border/40 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-primary">EarthLedger</span>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => router.push('/auth/login')}>
              Sign In
            </Button>
            <Button onClick={() => router.push('/auth/sign-up')}>
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-20 text-center">
        <div className="space-y-6 mb-12">
          <h1 className="text-6xl font-bold text-foreground leading-tight">
            Track Your{' '}
            <span className="text-primary">Carbon Footprint</span>
            <br />
            Make a <span className="text-accent">Real Impact</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Monitor your daily activities, visualize your environmental impact, and achieve your sustainability goals with personalized insights and actionable recommendations.
          </p>
        </div>

        <div className="flex gap-4 justify-center mb-16">
          <Button size="lg" onClick={() => router.push('/auth/sign-up')}>
            Start Free <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <Button size="lg" variant="outline">
            Learn More
          </Button>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 gap-8 mt-20">
          {/* Card 1 */}
          <div className="bg-card rounded-lg p-8 border border-border/40 text-left hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <BarChart3 className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-card-foreground mb-2">Activity Logging</h3>
            <p className="text-muted-foreground">Log transportation, food, and energy activities with automatic CO₂ calculations.</p>
          </div>

          {/* Card 2 */}
          <div className="bg-card rounded-lg p-8 border border-border/40 text-left hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
              <TrendingDown className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-xl font-semibold text-card-foreground mb-2">Real-Time Analytics</h3>
            <p className="text-muted-foreground">Visualize your emissions with interactive charts and detailed breakdowns by category.</p>
          </div>

          {/* Card 3 */}
          <div className="bg-card rounded-lg p-8 border border-border/40 text-left hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="text-xl font-semibold text-card-foreground mb-2">Sustainability Goals</h3>
            <p className="text-muted-foreground">Set weekly targets and track progress toward reducing your environmental impact.</p>
          </div>

          {/* Card 4 */}
          <div className="bg-card rounded-lg p-8 border border-border/40 text-left hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Leaf className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-card-foreground mb-2">Smart Insights</h3>
            <p className="text-muted-foreground">Get personalized recommendations and insights to optimize your lifestyle for sustainability.</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary/5 border-y border-border/40 py-16 mt-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-primary mb-2">1000+</p>
              <p className="text-muted-foreground">Active Users</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary mb-2">50K+</p>
              <p className="text-muted-foreground">Activities Logged</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary mb-2">5K+</p>
              <p className="text-muted-foreground">Tons of CO₂ Avoided</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-4xl font-bold text-foreground mb-6">
          Ready to reduce your footprint?
        </h2>
        <p className="text-lg text-muted-foreground mb-8">
          Join thousands of users making a difference. Start tracking your emissions today.
        </p>
        <Button size="lg" onClick={() => router.push('/auth/sign-up')}>
          Create Free Account <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-background/50 py-8 mt-20">
        <div className="max-w-6xl mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>&copy; 2024 EarthLedger. Tracking carbon emissions for a sustainable future.</p>
        </div>
      </footer>
    </div>
  )
}
