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
import { Button } from "@/components/ui/button"
import { EllipsisVertical } from "lucide-react"
import { Project } from "@/types/project"
import { formattedCreatedDate } from "@/utils/date-formatter"
import plural from "plural-ru"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { useState } from "react"
import { ProjectSheet } from "@/components/projects/project-sheet"

interface ProjectsTableProps {
  projects: Project[]
}

export function ProjectsTable({ projects }: ProjectsTableProps) {
  const [openSheet, setOpenSheet] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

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
            <TableHead className="w-10"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {projects.map((project, i) => (
            <TableRow key={project.id}>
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
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button size="icon" variant="ghost">
                      <EllipsisVertical />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onClick={() => {
                        setOpenSheet(true)
                        setSelectedProject(project)
                      }}
                    >
                      Редактировать
                    </DropdownMenuItem>
                    <Separator />
                    <DropdownMenuItem className="text-destructive">
                      Удалить
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <ProjectSheet
        project={selectedProject}
        isOpen={openSheet}
        onOpenChange={setOpenSheet}
      />
    </>
  )
}
