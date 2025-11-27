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
  const confirmed = projects.filter((p) => p.status === "Подтверждено").length
  const pending = projects.filter((p) => p.status === "Ожидание").length
  const rejected = projects.filter((p) => p.status === "Отклонено").length

  return (
    <div className="grid grid-cols-4 gap-4 mb-4">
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
          <CardDescription>Подтвержденные проекты</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl text-chart-2">
            {`${confirmed} ${plural(confirmed, "Проект", "Проекта", "Проектов")}`}
          </CardTitle>
        </CardHeader>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardDescription>В ожидании подтверждения</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {`${pending} ${plural(pending, "Проект", "Проекта", "Проектов")}`}
          </CardTitle>
        </CardHeader>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Отклоненные проекты</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl text-destructive">
            {`${rejected} ${plural(rejected, "Проект", "Проекта", "Проектов")}`}
          </CardTitle>
        </CardHeader>
      </Card>
    </div>
  )
}
