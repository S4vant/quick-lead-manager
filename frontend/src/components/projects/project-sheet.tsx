"use client"

import { useState } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { Project } from "@/types/project"
import { User } from "@/types/user"
import {
  addProjectUser,
  deleteProject,
  getProjectUsers,
  removeProjectUser,
  updateProject,
} from "@/api/projects/operations"
import { findAllUsers } from "@/api/users/find-all"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface ProjectSheetProps {
  project: Project | null
  isOpen: boolean
  onOpenChange: (open: boolean) => void
}

const statusNames: Record<string, string> = {
  active: "Активный",
  paused: "Приостановлен",
  archived: "В архиве",
}

export function ProjectSheet(props: ProjectSheetProps) {
  return (
    <ProjectSheetContent
      key={`${props.isOpen}-${props.project?.id ?? "none"}`}
      {...props}
    />
  )
}

function ProjectSheetContent({
  project,
  isOpen,
  onOpenChange,
}: ProjectSheetProps) {
  const queryClient = useQueryClient()
  const [name, setName] = useState(project?.name ?? "")
  const [description, setDescription] = useState(project?.description ?? "")
  const [status, setStatus] = useState(project?.status ?? "active")
  const [operatorId, setOperatorId] = useState("")


  const projectUsers = useQuery({
    queryKey: ["project-users", project?.id],
    queryFn: () => getProjectUsers(project!.id),
    enabled: isOpen && project !== null,
  })
  const users = useQuery({
    queryKey: ["users"],
    queryFn: findAllUsers,
    enabled: isOpen,
  })

  const refresh = async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["projects"] }),
      queryClient.invalidateQueries({ queryKey: ["project-users", project?.id] }),
    ])
  }

  const save = useMutation({
    mutationFn: () =>
      updateProject(project!.id, { name: name.trim(), description: description.trim(), status }),
    onSuccess: async () => {
      await refresh()
      toast.success("Проект обновлён")
    },
    onError: () => toast.error("Не удалось обновить проект"),
  })
  const remove = useMutation({
    mutationFn: () => deleteProject(project!.id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["projects"] })
      onOpenChange(false)
      toast.success("Проект удалён")
    },
    onError: () => toast.error("Не удалось удалить проект"),
  })
  const addOperator = useMutation({
    mutationFn: () => addProjectUser(project!.id, Number(operatorId)),
    onSuccess: async () => {
      setOperatorId("")
      await refresh()
      toast.success("Оператор назначен")
    },
    onError: () => toast.error("Не удалось назначить оператора"),
  })
  const removeOperator = useMutation({
    mutationFn: (id: number) => removeProjectUser(project!.id, id),
    onSuccess: refresh,
    onError: () => toast.error("Не удалось снять оператора с проекта"),
  })

  const operators = (users.data ?? []).filter((user) => user.role === "operator")
  const assignedIds = new Set((projectUsers.data ?? []).map((user) => user.id))
  const availableOperators = operators.filter((user) => !assignedIds.has(user.id))

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-xl">
        <SheetHeader>
          <SheetTitle>Проект: {project?.name}</SheetTitle>
          <SheetDescription>Настройки проекта и назначенные операторы</SheetDescription>
        </SheetHeader>
        {project && (
          <div className="grid gap-5 px-4">
            <form
              className="grid gap-4"
              onSubmit={(event) => {
                event.preventDefault()
                save.mutate()
              }}
            >
              <div className="grid gap-2">
                <Label htmlFor="project-name">Название</Label>
                <Input
                  id="project-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="project-description">Описание</Label>
                <Input
                  id="project-description"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label>Статус</Label>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Активный</SelectItem>
                    <SelectItem value="paused">Приостановлен</SelectItem>
                    <SelectItem value="archived">В архиве</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button type="submit" disabled={save.isPending}>
                  Сохранить изменения
                </Button>
                <Button
                  type="button"
                  variant="destructive"
                  disabled={remove.isPending}
                  onClick={() => {
                    if (window.confirm("Удалить проект и связанные данные?")) {
                      remove.mutate()
                    }
                  }}
                >
                  Удалить проект
                </Button>
              </div>
            </form>

            <section className="grid gap-3">
              <div>
                <h3 className="font-medium">Операторы проекта</h3>
                {projectUsers.isLoading ? (
                  <p className="text-sm text-muted-foreground">Загрузка...</p>
                ) : projectUsers.isError ? (
                  <p className="text-sm text-destructive">
                    Не удалось загрузить операторов
                  </p>
                ) : (
                  <ul className="mt-2 grid gap-2">
                    {(projectUsers.data ?? []).map((operator: User) => (
                      <li
                        key={operator.id}
                        className="flex items-center justify-between gap-2 rounded-md border p-2 text-sm"
                      >
                        <span>
                          {operator.first_name} {operator.last_name} · {operator.email}
                        </span>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={removeOperator.isPending}
                          onClick={() => removeOperator.mutate(operator.id)}
                        >
                          Снять
                        </Button>
                      </li>
                    ))}
                    {!projectUsers.data?.length && (
                      <li className="text-sm text-muted-foreground">
                        Операторы не назначены
                      </li>
                    )}
                  </ul>
                )}
              </div>
              <div className="flex gap-2">
                <Select value={operatorId} onValueChange={setOperatorId}>
                  <SelectTrigger className="min-w-0 flex-1">
                    <SelectValue placeholder="Выберите оператора" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableOperators.map((operator) => (
                      <SelectItem key={operator.id} value={String(operator.id)}>
                        {operator.first_name} {operator.last_name} ({operator.email})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  type="button"
                  disabled={!operatorId || addOperator.isPending}
                  onClick={() => addOperator.mutate()}
                >
                  Назначить
                </Button>
              </div>
              {!availableOperators.length && (
                <p className="text-xs text-muted-foreground">
                  Нет свободных операторов для назначения
                </p>
              )}
            </section>

            <section className="grid gap-2 border-t pt-4 text-sm">
              <p>Статус: {statusNames[status] ?? status}</p>
              <p className="break-all">API-ключ: {project.api_key}</p>
              <p>Создан: {new Date(project.created_at).toLocaleString("ru-RU")}</p>
            </section>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
