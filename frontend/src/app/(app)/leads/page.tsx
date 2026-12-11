"use client"

import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { findAllLeads } from "@/api/leads/find-all"
import { findAllProjects } from "@/api/projects/find-all"
import { LeadsTable } from "@/components/leads/leads-table"
import { LeadFormDialog } from "@/components/leads/lead-form-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function LeadsPage() {
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("all")
  const [projectId, setProjectId] = useState("all")
  const [createOpen, setCreateOpen] = useState(false)
  const projects = useQuery({
    queryFn: findAllProjects,
    queryKey: ["projects"],
  })
  const leads = useQuery({
    queryFn: () =>
      findAllLeads({
        name: search.trim() || undefined,
        status: status === "all" ? undefined : status,
        project_id: projectId === "all" ? undefined : Number(projectId),
      }),
    queryKey: ["leads", search, status, projectId],
  })

  if (projects.isLoading || leads.isLoading) return <p>Загрузка заявок...</p>
  if (projects.isError || leads.isError || !projects.data || !leads.data) {
    return <p role="alert">Не удалось загрузить заявки или проекты API</p>
  }

  return (
    <section className="grid gap-4">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Заявки</h1>
          <p className="text-sm text-muted-foreground">
            Фильтруйте, создавайте и обновляйте заявки из API.
          </p>
        </div>
        <Button
          onClick={() => setCreateOpen(true)}
          disabled={!projects.data.length}
        >
          Создать заявку
        </Button>
      </header>
      <div className="grid gap-2 sm:grid-cols-3">
        <Input
          aria-label="Поиск заявок по имени"
          placeholder="Поиск по имени"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Все статусы" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Все статусы</SelectItem>
            <SelectItem value="new">Новые</SelectItem>
            <SelectItem value="in_progress">В работе</SelectItem>
            <SelectItem value="closed">Закрытые</SelectItem>
          </SelectContent>
        </Select>
        <Select value={projectId} onValueChange={setProjectId}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Все проекты" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Все проекты</SelectItem>
            {projects.data.map((project) => (
              <SelectItem key={project.id} value={String(project.id)}>
                {project.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <LeadsTable leads={leads.data} projects={projects.data} />
      <LeadFormDialog
        open={createOpen}
        lead={null}
        projects={projects.data}
        onOpenChange={setCreateOpen}
      />
    </section>
  )
}
