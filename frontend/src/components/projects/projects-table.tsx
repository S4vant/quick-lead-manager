"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Badge } from "@/components/ui/badge"
import { Project } from "@/types/project"
import { formattedCreatedDate } from "@/utils/date-formatter"
import plural from "plural-ru"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { ProjectSheet } from "@/components/projects/project-sheet"
import { useQueryClient } from "@tanstack/react-query"

interface ProjectsTableProps {
  projects: Project[]
}

export function ProjectsTable({ projects }: ProjectsTableProps) {
  const [openSheet, setOpenSheet] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const queryClient = useQueryClient()

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>№</TableHead>
            <TableHead className="w-[100px]">Название</TableHead>
            <TableHead>Описание</TableHead>
            <TableHead>API Ключ</TableHead>
            <TableHead>Статус</TableHead>
            <TableHead>Кол-во операторов</TableHead>
            <TableHead>Дата создания</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {projects.map((project, i) => (
            <TableRow
              key={project.id}
              onClick={() => {
                setOpenSheet(true)
                setSelectedProject(project)
              }}
              className="cursor-pointer"
            >
              <TableCell>
                <Label>{i + 1}</Label>
              </TableCell>
              <TableCell>
                <Label>{project.name}</Label>
              </TableCell>
              <TableCell>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="block max-w-[300px] truncate select-none cursor-pointer">
                      {project.description.length > 80
                        ? project.description.slice(0, 80) + "..."
                        : project.description}
                    </span>
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs break-words">
                    <p>{project.description}</p>
                  </TooltipContent>
                </Tooltip>
              </TableCell>
              <TableCell>
                {project.api_key ? (
                  <Badge variant="outline">{project.api_key}</Badge>
                ) : project.status === "Ожидание" ? (
                  <Badge variant="outline">Ожидание подтверждения</Badge>
                ) : (
                  <Badge variant="outline">Проект отклонён</Badge>
                )}
              </TableCell>
              <TableCell>
                <Badge
                  variant={
                    project.status === "Подтверждено"
                      ? "default"
                      : project.status === "Ожидание"
                        ? "outline"
                        : "destructive"
                  }
                >
                  {project.status}
                </Badge>
              </TableCell>
              <TableCell>
                <div className="flex flex-col gap-2">
                  {project.operators ? (
                    <Badge variant="outline" key={i}>
                      {`${project.operators.length} ${plural(project.operators.length, "оператор", "оператора", "операторов")}`}
                    </Badge>
                  ) : project.status === "Ожидание" ? (
                    <Badge variant="outline" key={i}>
                      Операторы не назначены
                    </Badge>
                  ) : (
                    <Badge variant="outline" key={i}>
                      Проект отклонён
                    </Badge>
                  )}
                </div>
              </TableCell>
              <TableCell>{formattedCreatedDate(project.created_at)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <ProjectSheet
        project={selectedProject}
        isOpen={openSheet}
        onOpenChange={setOpenSheet}
        onChangeStatus={(id, status) => {
          queryClient.setQueryData<Project[]>(["projects"], (prev) => {
            if (!prev) return []
            return prev.map((p) => (p.id === id ? { ...p, status } : p))
          })
        }}
      />
    </>
  )
}
