import { Project } from "@/types/project"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import plural from "plural-ru"

interface ProjectCardsProps {
  projects: Project[]
}

export function ProjectInfoCards({ projects }: ProjectCardsProps) {
  const total = projects.length
  const active = projects.filter((p) => p.status === "active").length
  const paused = projects.filter((p) => p.status === "paused").length
  const archived = projects.filter((p) => p.status === "archived").length

  return (
    <div className="grid grid-cols-2 gap-4 mb-4 lg:grid-cols-4">
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Все проекты</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {`${total} ${plural(total, "Проект", "Проекта", "Проектов")}`}
          </CardTitle>
        </CardHeader>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Активные проекты</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl text-chart-2">
            {`${active} ${plural(active, "Проект", "Проекта", "Проектов")}`}
          </CardTitle>
        </CardHeader>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Приостановленные проекты</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {`${paused} ${plural(paused, "Проект", "Проекта", "Проектов")}`}
          </CardTitle>
        </CardHeader>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Архив</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl text-destructive">
            {`${archived} ${plural(archived, "Проект", "Проекта", "Проектов")}`}
          </CardTitle>
        </CardHeader>
      </Card>
    </div>
  )
}
