'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { getSession } from '@/lib/api'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Leaf, Zap, BarChart3, Target, Lightbulb, ArrowRight } from 'lucide-react'

const steps = [
  {
    icon: Leaf,
    title: 'Log Your Activities',
    description: 'Start by logging your daily activities like transportation, food, and energy usage. Our smart calculator will automatically compute your carbon emissions.',
  },
  {
    icon: BarChart3,
    title: 'Visualize Your Data',
    description: 'See detailed charts and breakdowns of your emissions by category. Understand where your impact comes from.',
  },
  {
    icon: Target,
    title: 'Set Goals',
    description: 'Create weekly sustainability goals and track your progress. Challenge yourself to reduce your footprint.',
  },
  {
    icon: Lightbulb,
    title: 'Get Insights',
    description: 'Receive personalized recommendations based on your behavior. Learn what changes will have the biggest impact.',
  },
  {
    icon: Zap,
    title: 'Make Changes',
    description: 'Use our insights to make sustainable lifestyle choices. Small changes compound into big impact.',
  },
]

const features = [
  {
    title: 'Real-Time Analytics',
    description: 'Track your emissions instantly with our interactive dashboard and charts.',
  },
  {
    title: 'Personalized Goals',
    description: 'Set weekly targets and monitor your progress toward sustainability goals.',
  },
  {
    title: 'Smart Insights',
    description: 'Get AI-powered recommendations based on your activity patterns.',
  },
  {
    title: 'Community Engagement',
    description: 'See how you compare with others and join the sustainability movement.',
  },
]

export default function GettingStarted() {
  const router = useRouter()

  useEffect(() => {
    const checkAuth = async () => {
      const { session } = await getSession()
      if (session) {
        router.push('/dashboard')
      }
    }
    checkAuth()
  }, [router])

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
        <h1 className="text-5xl font-bold text-foreground mb-6 leading-tight">
          Understanding Your <span className="text-primary">Carbon Footprint</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
          EarthLedger helps you understand, track, and reduce your environmental impact with easy-to-use tools and actionable insights.
        </p>
      </section>

      {/* Getting Started Steps */}
      <section className="max-w-6xl mx-auto px-4 py-16 mb-20">
        <h2 className="text-3xl font-bold text-foreground text-center mb-12">How It Works</h2>
        <div className="space-y-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={index} className="flex gap-6 items-start">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {index + 1}. {step.title}
                  </h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-primary/5 border-y border-border/40 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Key Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Carbon Facts Section */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-foreground text-center mb-12">Why It Matters</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-6 text-center">
            <p className="text-4xl font-bold text-primary mb-2">4 Tons</p>
            <p className="text-muted-foreground">Average annual carbon emissions per person</p>
          </Card>
          <Card className="p-6 text-center">
            <p className="text-4xl font-bold text-accent mb-2">50%</p>
            <p className="text-muted-foreground">Can be reduced through sustainable choices</p>
          </Card>
          <Card className="p-6 text-center">
            <p className="text-4xl font-bold text-secondary mb-2">8.8B</p>
            <p className="text-muted-foreground">Gigatons of CO₂ emitted annually worldwide</p>
          </Card>
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-4xl font-bold text-foreground mb-6">
          Start Your Sustainability Journey Today
        </h2>
        <p className="text-lg text-muted-foreground mb-8">
          Join thousands of users making a measurable difference. Track your carbon footprint, set goals, and unlock insights to reduce your environmental impact.
        </p>
        <div className="flex gap-4 justify-center">
          <Button size="lg" onClick={() => router.push('/auth/sign-up')}>
            Create Free Account <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <Button size="lg" variant="outline" onClick={() => router.push('/')}>
            Learn More
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-background/50 py-8 mt-20">
        <div className="max-w-6xl mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>&copy; 2024 EarthLedger. Making sustainability accessible to everyone.</p>
        </div>
      </footer>
    </div>
  )
}
