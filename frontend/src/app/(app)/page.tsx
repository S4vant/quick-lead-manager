"use client"

import { ChartAreaInteractive } from "@/components/chart-area-interactive"
import { ChartLineDefault } from "@/components/chart-line-default"
import { ChartProjectsCount } from "@/components/chart-projects-count"
import {ChartLeadsCount} from "@/components/chart-leads-count";

export default function Home() {
  return (
    <div>
      <h1 className="text-2xl font-semibold my-2">Дашбоард</h1>
      <div className="grid grid-cols-3 gap-4 my-4">
        <ChartLineDefault />
        <ChartProjectsCount />
        <ChartLeadsCount />
      </div>
      <ChartAreaInteractive />
    </div>
  )
}
