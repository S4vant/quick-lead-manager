"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { Plus } from "lucide-react"
import { createProject } from "@/api/projects/operations"
import { toast } from "sonner"

export function CreateProjectDialog() {
  const [title, setTitle] = useState<string>("")
  const [description, setDescription] = useState<string>("")
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: createProject,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["projects"] })
      setTitle("")
      setDescription("")
      setIsOpen(false)
      toast.success("Проект создан")
    },
    onError: () => toast.error("Не удалось создать проект"),
  })

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Plus />
          Создать проект
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Создать новый проект</DialogTitle>
          <DialogDescription>
            Заполните форму для создания нового проекта
          </DialogDescription>
        </DialogHeader>
        <form
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault()
            mutation.mutate({
              name: title.trim(),
              description: description.trim(),
            })
          }}
        >
          <div className="flex flex-col gap-2">
            <Label htmlFor="project-title">Название</Label>
            <Input
              id="project-title"
              placeholder="Введите название проекта"
              required
              onChange={(current) => setTitle(current.target.value)}
              value={title}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="project-description">Описание</Label>
            <Input
              id="project-description"
              placeholder="Введите описание проекта"
              onChange={(current) => setDescription(current.target.value)}
              value={description}
            />
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsOpen(false)}
            >
              Отмена
            </Button>
            <Button type="submit" disabled={mutation.isPending}>
              Создать
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
