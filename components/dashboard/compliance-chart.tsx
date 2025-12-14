"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const chartData = [
  { date: "Dec 1", score: 82 },
  { date: "Dec 5", score: 84 },
  { date: "Dec 9", score: 81 },
  { date: "Dec 13", score: 85 },
  { date: "Dec 17", score: 83 },
  { date: "Dec 21", score: 86 },
  { date: "Dec 25", score: 88 },
  { date: "Dec 29", score: 87 },
  { date: "Jan 2", score: 89 },
  { date: "Jan 6", score: 87.5 },
]

const chartConfig = {
  score: {
    label: "Compliance Score",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

export function ComplianceChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[250px] w-full">
      <AreaChart data={chartData}>
        <defs>
          <linearGradient id="fillScore" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-score)" stopOpacity={0.3} />
            <stop offset="95%" stopColor="var(--color-score)" stopOpacity={0.0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => value} />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          domain={[70, 100]}
          tickFormatter={(value) => `${value}%`}
        />
        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" labelKey="date" />} />
        <Area
          dataKey="score"
          type="monotone"
          fill="url(#fillScore)"
          fillOpacity={0.4}
          stroke="var(--color-score)"
          strokeWidth={2}
        />
      </AreaChart>
    </ChartContainer>
  )
}
