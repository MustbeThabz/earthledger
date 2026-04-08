'use client'

import { Card } from '@/components/ui/card'
import { Target, TrendingDown } from 'lucide-react'

interface GoalsPanelProps {
  weeklyGoal: number
  currentEmissions: number
}

export default function GoalsPanel({ weeklyGoal, currentEmissions }: GoalsPanelProps) {
  const percentageOfGoal = (currentEmissions / weeklyGoal) * 100
  const remaining = Math.max(0, weeklyGoal - currentEmissions)
  const isOnTrack = currentEmissions <= weeklyGoal

  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold text-foreground mb-6">Weekly Goal</h2>

      <div className="space-y-6">
        {/* Goal Progress */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-foreground">Progress</span>
            <span className="text-sm font-semibold text-primary">
              {percentageOfGoal.toFixed(0)}%
            </span>
          </div>
          <div className="w-full bg-secondary/20 rounded-full h-3 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                isOnTrack ? 'bg-primary' : 'bg-accent'
              }`}
              style={{ width: `${Math.min(percentageOfGoal, 100)}%` }}
            />
          </div>
        </div>

        {/* Stats */}
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg border border-border/40">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">Target</span>
            </div>
            <span className="font-semibold text-foreground">{weeklyGoal} kg CO₂</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-secondary/5 rounded-lg border border-border/40">
            <div className="flex items-center gap-2">
              <TrendingDown className="w-4 h-4 text-secondary" />
              <span className="text-sm text-muted-foreground">Used</span>
            </div>
            <span className="font-semibold text-foreground">{currentEmissions.toFixed(2)} kg CO₂</span>
          </div>

          <div className={`flex items-center justify-between p-3 rounded-lg border border-border/40 ${
            isOnTrack ? 'bg-primary/5' : 'bg-accent/5'
          }`}>
            <span className="text-sm text-muted-foreground">Remaining</span>
            <span className={`font-semibold ${isOnTrack ? 'text-primary' : 'text-accent'}`}>
              {remaining.toFixed(2)} kg CO₂
            </span>
          </div>
        </div>

        {/* Status */}
        <div className={`p-4 rounded-lg border ${
          isOnTrack
            ? 'bg-primary/10 border-primary/30 text-primary'
            : 'bg-accent/10 border-accent/30 text-accent'
        }`}>
          <p className="text-sm font-medium text-center">
            {isOnTrack
              ? '✓ You\'re on track to meet your goal!'
              : '↑ You\'ve exceeded your weekly goal'}
          </p>
        </div>

        {/* Insights */}
        <div className="pt-4 border-t border-border/40">
          <p className="text-xs text-muted-foreground mb-3 font-medium">Quick Tips</p>
          <ul className="space-y-2 text-xs text-muted-foreground">
            <li className="flex gap-2">
              <span>•</span>
              <span>Take public transport 2x per week to reduce emissions</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Reduce meat consumption for better sustainability</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Switch to renewable energy sources when possible</span>
            </li>
          </ul>
        </div>
      </div>
    </Card>
  )
}
