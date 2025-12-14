"use client"

import { Label, Pie, PieChart } from "recharts"
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const chartData = [
  { os: "linux", count: 842, fill: "var(--color-linux)" },
  { os: "windows", count: 442, fill: "var(--color-windows)" },
]

const chartConfig = {
  count: {
    label: "Assets",
  },
  linux: {
    label: "Linux",
    color: "hsl(var(--chart-2))",
  },
  windows: {
    label: "Windows",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

export function AssetDistribution() {
  const totalAssets = chartData.reduce((acc, curr) => acc + curr.count, 0)

  return (
    <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[250px]">
      <PieChart>
        <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel nameKey="os" />} />
        <Pie data={chartData} dataKey="count" nameKey="os" innerRadius={60} strokeWidth={5}>
          <Label
            content={({ viewBox }) => {
              if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                return (
                  <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle">
                    <tspan x={viewBox.cx} y={viewBox.cy} className="fill-foreground text-3xl font-bold">
                      {totalAssets.toLocaleString()}
                    </tspan>
                    <tspan x={viewBox.cx} y={(viewBox.cy || 0) + 24} className="fill-muted-foreground text-sm">
                      Total Assets
                    </tspan>
                  </text>
                )
              }
            }}
          />
        </Pie>
      </PieChart>
    </ChartContainer>
  )
}
