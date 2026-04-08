'use client'

import { useState } from 'react'
import { createActivity } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { X } from 'lucide-react'

interface ActivityFormProps {
  onClose: () => void
  onActivityAdded: () => void
}

const ACTIVITY_FACTORS: Record<string, Record<string, number>> = {
  transport: {
    car: 0.192,
    bus: 0.089,
    train: 0.041,
    flight: 0.255,
    motorcycle: 0.101,
  },
  food: {
    beef: 27,
    chicken: 6.9,
    pork: 12,
    fish: 12,
    vegetables: 2,
    grains: 1.5,
  },
  energy: {
    electricity: 0.485,
    naturalgas: 2.04,
    heating: 19,
    water: 0.318,
  },
}

const UNITS: Record<string, string> = {
  transport: 'km',
  food: 'servings',
  energy: 'kWh',
}

export default function ActivityForm({ onClose, onActivityAdded }: ActivityFormProps) {
  const [category, setCategory] = useState('transport')
  const [activity, setActivity] = useState('car')
  const [quantity, setQuantity] = useState('1')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const co2Factor = ACTIVITY_FACTORS[category][activity] || 0
      const totalEmissions = parseFloat(quantity) * co2Factor

      await createActivity({
        activity_name: activity.charAt(0).toUpperCase() + activity.slice(1),
        category,
        quantity: parseFloat(quantity),
        unit: UNITS[category],
        co2_factor: co2Factor,
        total_emissions: totalEmissions,
      })

      onActivityAdded()
    } catch (error) {
      console.error('Error logging activity:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const currentActivities = Object.keys(ACTIVITY_FACTORS[category] || {})
  const co2Factor = ACTIVITY_FACTORS[category]?.[activity] || 0
  const estimatedEmissions = parseFloat(quantity || '0') * co2Factor

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Log Activity</h2>
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Category Selection */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-3">
                Category
              </label>
              <div className="grid grid-cols-3 gap-3">
                {Object.keys(ACTIVITY_FACTORS).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setCategory(cat)
                      setActivity(Object.keys(ACTIVITY_FACTORS[cat])[0])
                    }}
                    className={`p-3 rounded-lg font-medium text-sm transition-all ${
                      category === cat
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary/20 text-foreground hover:bg-secondary/30'
                    }`}
                  >
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Activity Selection */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-3">
                Activity Type
              </label>
              <select
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {currentActivities.map((act) => (
                  <option key={act} value={act}>
                    {act.charAt(0).toUpperCase() + act.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Quantity Input */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-3">
                Quantity ({UNITS[category]})
              </label>
              <Input
                type="number"
                min="0"
                step="0.1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="Enter quantity"
                className="w-full"
              />
            </div>

            {/* Emissions Preview */}
            <div className="bg-secondary/10 border border-border/40 rounded-lg p-4">
              <p className="text-sm text-muted-foreground mb-1">Estimated Emissions</p>
              <p className="text-2xl font-bold text-primary">
                {estimatedEmissions.toFixed(2)} kg CO₂
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isLoading}
                className="flex-1"
              >
                {isLoading ? 'Logging...' : 'Log Activity'}
              </Button>
            </div>
          </form>
        </div>
      </Card>
    </div>
  )
}
