"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export const description = "An interactive area chart"

const chartData = [
  { date: "2024-04-01", leads: 222, projects: 150 },
  { date: "2024-04-02", leads: 97, projects: 180 },
  { date: "2024-04-03", leads: 167, projects: 120 },
  { date: "2024-04-04", leads: 242, projects: 260 },
  { date: "2024-04-05", leads: 373, projects: 290 },
  { date: "2024-04-06", leads: 301, projects: 340 },
  { date: "2024-04-07", leads: 245, projects: 180 },
  { date: "2024-04-08", leads: 409, projects: 320 },
  { date: "2024-04-09", leads: 59, projects: 110 },
  { date: "2024-04-10", leads: 261, projects: 190 },
  { date: "2024-04-11", leads: 327, projects: 350 },
  { date: "2024-04-12", leads: 292, projects: 210 },
  { date: "2024-04-13", leads: 342, projects: 380 },
  { date: "2024-04-14", leads: 137, projects: 220 },
  { date: "2024-04-15", leads: 120, projects: 170 },
  { date: "2024-04-16", leads: 138, projects: 190 },
  { date: "2024-04-17", leads: 446, projects: 360 },
  { date: "2024-04-18", leads: 364, projects: 410 },
  { date: "2024-04-19", leads: 243, projects: 180 },
  { date: "2024-04-20", leads: 89, projects: 150 },
  { date: "2024-04-21", leads: 137, projects: 200 },
  { date: "2024-04-22", leads: 224, projects: 170 },
  { date: "2024-04-23", leads: 138, projects: 230 },
  { date: "2024-04-24", leads: 387, projects: 290 },
  { date: "2024-04-25", leads: 215, projects: 250 },
  { date: "2024-04-26", leads: 75, projects: 130 },
  { date: "2024-04-27", leads: 383, projects: 420 },
  { date: "2024-04-28", leads: 122, projects: 180 },
  { date: "2024-04-29", leads: 315, projects: 240 },
  { date: "2024-04-30", leads: 454, projects: 380 },
  { date: "2024-05-01", leads: 165, projects: 220 },
  { date: "2024-05-02", leads: 293, projects: 310 },
  { date: "2024-05-03", leads: 247, projects: 190 },
  { date: "2024-05-04", leads: 385, projects: 420 },
  { date: "2024-05-05", leads: 481, projects: 390 },
  { date: "2024-05-06", leads: 498, projects: 520 },
  { date: "2024-05-07", leads: 388, projects: 300 },
  { date: "2024-05-08", leads: 149, projects: 210 },
  { date: "2024-05-09", leads: 227, projects: 180 },
  { date: "2024-05-10", leads: 293, projects: 330 },
  { date: "2024-05-11", leads: 335, projects: 270 },
  { date: "2024-05-12", leads: 197, projects: 240 },
  { date: "2024-05-13", leads: 197, projects: 160 },
  { date: "2024-05-14", leads: 448, projects: 490 },
  { date: "2024-05-15", leads: 473, projects: 380 },
  { date: "2024-05-16", leads: 338, projects: 400 },
  { date: "2024-05-17", leads: 499, projects: 420 },
  { date: "2024-05-18", leads: 315, projects: 350 },
  { date: "2024-05-19", leads: 235, projects: 180 },
  { date: "2024-05-20", leads: 177, projects: 230 },
  { date: "2024-05-21", leads: 82, projects: 140 },
  { date: "2024-05-22", leads: 81, projects: 120 },
  { date: "2024-05-23", leads: 252, projects: 290 },
  { date: "2024-05-24", leads: 294, projects: 220 },
  { date: "2024-05-25", leads: 201, projects: 250 },
  { date: "2024-05-26", leads: 213, projects: 170 },
  { date: "2024-05-27", leads: 420, projects: 460 },
  { date: "2024-05-28", leads: 233, projects: 190 },
  { date: "2024-05-29", leads: 78, projects: 130 },
  { date: "2024-05-30", leads: 340, projects: 280 },
  { date: "2024-05-31", leads: 178, projects: 230 },
  { date: "2024-06-01", leads: 178, projects: 200 },
  { date: "2024-06-02", leads: 470, projects: 410 },
  { date: "2024-06-03", leads: 103, projects: 160 },
  { date: "2024-06-04", leads: 439, projects: 380 },
  { date: "2024-06-05", leads: 88, projects: 140 },
  { date: "2024-06-06", leads: 294, projects: 250 },
  { date: "2024-06-07", leads: 323, projects: 370 },
  { date: "2024-06-08", leads: 385, projects: 320 },
  { date: "2024-06-09", leads: 438, projects: 480 },
  { date: "2024-06-10", leads: 155, projects: 200 },
  { date: "2024-06-11", leads: 92, projects: 150 },
  { date: "2024-06-12", leads: 492, projects: 420 },
  { date: "2024-06-13", leads: 81, projects: 130 },
  { date: "2024-06-14", leads: 426, projects: 380 },
  { date: "2024-06-15", leads: 307, projects: 350 },
  { date: "2024-06-16", leads: 371, projects: 310 },
  { date: "2024-06-17", leads: 475, projects: 520 },
  { date: "2024-06-18", leads: 107, projects: 170 },
  { date: "2024-06-19", leads: 341, projects: 290 },
  { date: "2024-06-20", leads: 408, projects: 450 },
  { date: "2024-06-21", leads: 169, projects: 210 },
  { date: "2024-06-22", leads: 317, projects: 270 },
  { date: "2024-06-23", leads: 480, projects: 530 },
  { date: "2024-06-24", leads: 132, projects: 180 },
  { date: "2024-06-25", leads: 141, projects: 190 },
  { date: "2024-06-26", leads: 434, projects: 380 },
  { date: "2024-06-27", leads: 448, projects: 490 },
  { date: "2024-06-28", leads: 149, projects: 200 },
  { date: "2024-06-29", leads: 103, projects: 160 },
  { date: "2024-06-30", leads: 446, projects: 400 },
]

const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  leads: {
    label: "Проекты",
    color: "var(--chart-1)",
  },
  projects: {
    label: "Заявки",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

export function ChartAreaInteractive() {
  const [timeRange, setTimeRange] = React.useState("90d")

  const filteredData = chartData.filter((item) => {
    const date = new Date(item.date)
    const referenceDate = new Date("2024-06-30")
    let daysToSubtract = 90
    if (timeRange === "30d") {
      daysToSubtract = 30
    } else if (timeRange === "7d") {
      daysToSubtract = 7
    }
    const startDate = new Date(referenceDate)
    startDate.setDate(startDate.getDate() - daysToSubtract)
    return date >= startDate
  })

  return (
    <Card className="pt-0">
      <CardHeader className="flex items-center gap-2 space-y-0 border-b py-5 sm:flex-row">
        <div className="grid flex-1 gap-1">
          <CardTitle>Статистика по заявкам и проектам</CardTitle>
          <CardDescription>
            Показывает общую статистику за 3 месяца.
          </CardDescription>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger
            className="hidden w-[160px] rounded-lg sm:ml-auto sm:flex"
            aria-label="Select a value"
          >
            <SelectValue placeholder="Last 3 months" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="90d" className="rounded-lg">
              Последние 3 месяца
            </SelectItem>
            <SelectItem value="30d" className="rounded-lg">
              Последние 30 дней
            </SelectItem>
            <SelectItem value="7d" className="rounded-lg">
              Последние 7 дней
            </SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient id="fillleads" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-leads)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-leads)"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="fillprojects" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-projects)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-projects)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value)
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })
                  }}
                  indicator="dot"
                />
              }
            />
            <Area
              dataKey="projects"
              type="natural"
              fill="url(#fillprojects)"
              stroke="var(--color-projects)"
              stackId="a"
            />
            <Area
              dataKey="leads"
              type="natural"
              fill="url(#fillleads)"
              stroke="var(--color-leads)"
              stackId="a"
            />
            <ChartLegend content={<ChartLegendContent />} />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
