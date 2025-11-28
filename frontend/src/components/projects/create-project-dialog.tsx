"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { Project } from "@/types/project"
import { useQueryClient } from "@tanstack/react-query"

export function CreateProjectDialog({ data }: { data: Project[] }) {
  const [title, setTitle] = useState<string>("")
  const [description, setDescription] = useState<string>("")
  const [isOpen, setIsOpen] = useState<boolean>(false)

  const queryClient = useQueryClient()

  const handleCreateProject = (title: string, description: string) => {
    const newProject: Project = {
      id: Math.random(),
      name: title,
      description,
      api_key: null,
      status: "Ожидание",
      operators: null,
      created_at: new Date(),
    }

    queryClient.setQueryData<Project[]>(["projects"], (prev) => {
      if (!prev) return [newProject]
      return [...prev, newProject]
    })

    setIsOpen(false)
  }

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
          <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-2">
              <Label>Название</Label>
              <Input
                placeholder="Введите название проекта"
                onChange={(current) => setTitle(current.target.value)}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Описание</Label>
              <Input
                placeholder="Введите описание проекта"
                onChange={(current) => setDescription(current.target.value)}
              />
            </div>
          </div>
        </DialogHeader>
        <div className="flex items-center gap-2 mt-4">
          <Button variant="destructive">Отменить</Button>
          <Button onClick={() => handleCreateProject(title, description)}>
            Создать
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
