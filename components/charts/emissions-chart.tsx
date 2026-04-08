'use client'

import { useMemo } from 'react'
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts'

interface Activity {
  id: string
  activity_name: string
  category: string
  total_emissions: number
  logged_at: string
}

interface EmissionsChartProps {
  activities: Activity[]
}

interface TooltipPayloadItem {
  name: string
  value: number
  payload: {
    name: string
    value: number
  }
}

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: TooltipPayloadItem[]
}) {
  if (!active || !payload?.length) return null

  const item = payload[0]

  return (
    <div className="rounded-2xl border border-[#d8ccb4] bg-[#f7f1e4]/95 px-4 py-3 shadow-[0_14px_40px_rgba(74,60,39,0.18)] backdrop-blur-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8a7556]">
        {item.name}
      </p>
      <p className="mt-1 text-base font-semibold text-[#2f3a2b]">
        {item.value.toFixed(2)} kg CO2
      </p>
    </div>
  )
}

export default function EmissionsChart({ activities }: EmissionsChartProps) {
  const chartData = useMemo(() => {
    const categoryTotals: Record<string, number> = {
      transport: 0,
      food: 0,
      energy: 0,
    }

    activities.forEach((activity) => {
      if (Object.prototype.hasOwnProperty.call(categoryTotals, activity.category)) {
        categoryTotals[activity.category] += activity.total_emissions
      }
    })

    return Object.entries(categoryTotals)
      .map(([name, value]) => ({
        name: name.charAt(0).toUpperCase() + name.slice(1),
        value: parseFloat(value.toFixed(2)),
      }))
      .filter((entry) => entry.value > 0)
  }, [activities])

  const colors = ['#6f9f3a', '#b8833f', '#8b9a46']
  const totalEmissions = chartData.reduce((sum, entry) => sum + entry.value, 0)

  if (chartData.length === 0) {
    return (
      <div className="flex h-96 items-center justify-center rounded-lg border border-dashed border-border/60 bg-secondary/5 text-center">
        <div>
          <p className="text-lg font-medium text-foreground">No emissions data yet</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Log an activity to see your category breakdown.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="grid h-96 gap-6 lg:grid-cols-[minmax(0,1fr)_220px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={120}
            paddingAngle={chartData.length > 1 ? 3 : 0}
            stroke="none"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={entry.name} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ fill: 'rgba(111, 159, 58, 0.08)' }}
          />
        </PieChart>
      </ResponsiveContainer>

      <div className="flex flex-col justify-center gap-4">
        <div className="rounded-lg bg-secondary/10 p-4">
          <p className="text-sm text-muted-foreground">Total tracked</p>
          <p className="mt-1 text-2xl font-semibold text-foreground">
            {totalEmissions.toFixed(2)} kg
          </p>
        </div>

        <div className="space-y-3">
          {chartData.map((entry, index) => {
            const percentage = totalEmissions > 0 ? (entry.value / totalEmissions) * 100 : 0

            return (
              <div
                key={entry.name}
                className="flex items-center justify-between rounded-lg border border-border/50 bg-background p-3"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: colors[index % colors.length] }}
                  />
                  <div>
                    <p className="font-medium text-foreground">{entry.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {percentage.toFixed(0)}% of total
                    </p>
                  </div>
                </div>
                <p className="text-sm font-semibold text-foreground">
                  {entry.value.toFixed(2)} kg
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
