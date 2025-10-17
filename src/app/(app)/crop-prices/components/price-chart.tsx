"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltipContent,
  type ChartConfig,
  ChartLegendContent,
} from "@/components/ui/chart"
import { priceHistory } from "@/lib/data"

const chartConfig = {
  Wheat: {
    label: "Wheat",
    color: "hsl(var(--chart-1))",
  },
  Cotton: {
    label: "Cotton",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig

export function PriceChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Price History (PKR per 40kg)</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <BarChart accessibilityLayer data={priceHistory}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis />
            <Tooltip cursor={{fill: 'hsl(var(--muted))'}} content={<ChartTooltipContent />} />
            <Legend content={<ChartLegendContent />} />
            <Bar dataKey="Wheat" fill="var(--color-Wheat)" radius={4} />
            <Bar dataKey="Cotton" fill="var(--color-Cotton)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
