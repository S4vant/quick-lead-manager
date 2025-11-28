"use client"

import { ChartAreaInteractive } from "@/components/chart-area-interactive"
import { ChartLineDefault } from "@/components/chart-line-default"
import { ChartRadialText } from "@/components/chart-radial-text"

export default function Home() {
  return (
    <div>
      <h1 className="text-2xl font-semibold my-2">Дашбоард</h1>
      <div className="grid grid-cols-3 gap-4 mt-4">
        <ChartLineDefault />
        <ChartRadialText />
        <ChartRadialText />
      </div>
      <ChartAreaInteractive />
    </div>
  )
}
