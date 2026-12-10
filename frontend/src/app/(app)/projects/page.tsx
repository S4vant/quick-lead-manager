"use client"

import { useQuery } from "@tanstack/react-query"
import { findAllProjects } from "@/api/projects/find-all"
import { ProjectsTable } from "@/components/projects/projects-table"
import { CreateProjectDialog } from "@/components/projects/create-project-dialog"
import { ProjectsFilterSelect } from "@/components/projects/projects-filter-select"
import { useState } from "react"
import { projectsFilter } from "@/utils/projects-filter"
import { ProjectInfoCards } from "@/components/projects/projects-info-cards"

export default function ProjectsPage() {
  const { data, isError, error, isLoading } = useQuery({
    queryFn: findAllProjects,
    queryKey: ["projects"],
  })
  const [filter, setFilter] = useState<string | null>(null)

  if (isLoading) {
    return (
      <div>
        <h1>Загрузка проектов....</h1>
      </div>
    )
  }

  if (isError || !data) {
    console.error(`Ошибка получения проектов: ${error?.message}`)
    return (
      <div>
        <h1>Ошибка загрузки проектов</h1>
      </div>
    )
  }

  const filteredProjects = projectsFilter(data, filter)

  return (
    <div>
      <ProjectInfoCards projects={filteredProjects} />
      <div
        className="flex justify-between items-center mb-4"
        data-testid="header"
      >
        <h1 className="text-2xl font-semibold">Проекты</h1>
        <div className="flex items-center gap-2">
          <ProjectsFilterSelect onFilterChange={setFilter} />
          <CreateProjectDialog data={data} />
        </div>
      </div>
      <div>
        <ProjectsTable projects={filteredProjects} />
      </div>
    </div>
  )
}
