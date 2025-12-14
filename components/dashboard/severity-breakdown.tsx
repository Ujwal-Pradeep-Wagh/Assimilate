"use client"

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const chartData = [
  { severity: "High", pass: 89, fail: 147 },
  { severity: "Medium", pass: 245, fail: 86 },
  { severity: "Low", pass: 412, fail: 34 },
]

const chartConfig = {
  pass: {
    label: "Pass",
    color: "hsl(var(--chart-2))",
  },
  fail: {
    label: "Fail",
    color: "hsl(var(--chart-5))",
  },
} satisfies ChartConfig

export function SeverityBreakdown() {
  return (
    <ChartContainer config={chartConfig} className="h-[250px] w-full">
      <BarChart data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="severity" tickLine={false} tickMargin={10} axisLine={false} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dashed" labelKey="severity" />} />
        <Bar dataKey="pass" fill="var(--color-pass)" radius={4} />
        <Bar dataKey="fail" fill="var(--color-fail)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}
