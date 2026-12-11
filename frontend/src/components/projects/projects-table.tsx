"use client"

import { useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Project } from "@/types/project"
import { formattedCreatedDate } from "@/utils/date-formatter"
import { ProjectSheet } from "@/components/projects/project-sheet"
import { Badge } from "@/components/ui/badge"

interface ProjectsTableProps {
  projects: Project[]
}

export function ProjectsTable({ projects }: ProjectsTableProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>№</TableHead>
            <TableHead>Название</TableHead>
            <TableHead>Описание</TableHead>
            <TableHead>Статус</TableHead>
            <TableHead>API-ключ</TableHead>
            <TableHead>Создан</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {projects.map((project, index) => (
            <TableRow
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="cursor-pointer"
            >
              <TableCell>{index + 1}</TableCell>
              <TableCell className="font-medium">{project.name}</TableCell>
              <TableCell className="max-w-72 truncate">
                {project.description || "—"}
              </TableCell>
              <TableCell>
                <Badge
                  variant={project.status === "active" ? "default" : "outline"}
                >
                  {project.status}
                </Badge>
              </TableCell>
              <TableCell className="max-w-56 truncate">
                {project.api_key}
              </TableCell>
              <TableCell>{formattedCreatedDate(project.created_at)}</TableCell>
            </TableRow>
          ))}
          {!projects.length && (
            <TableRow>
              <TableCell colSpan={6} className="py-8 text-center text-muted-foreground">
                Проектов пока нет
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <ProjectSheet
        project={selectedProject}
        isOpen={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null)
        }}
      />
    </>
  )
}
