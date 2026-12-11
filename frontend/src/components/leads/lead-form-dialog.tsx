"use client"

import { useEffect, useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { Lead, LeadInput, LeadUpdate } from "@/types/lead"
import { Project } from "@/types/project"
import { createLead, updateLead } from "@/api/leads/operations"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface LeadFormDialogProps {
  open: boolean
  lead: Lead | null
  projects: Project[]
  onOpenChange: (open: boolean) => void
}

export function LeadFormDialog({
  open,
  lead,
  projects,
  onOpenChange,
}: LeadFormDialogProps) {
  const queryClient = useQueryClient()
  const [projectId, setProjectId] = useState("")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [status, setStatus] = useState("new")
  const [comment, setComment] = useState("")
  const [fields, setFields] = useState("{}")

  useEffect(() => {
    setProjectId(lead ? String(lead.project.id) : String(projects[0]?.id ?? ""))
    setName(lead?.name ?? "")
    setEmail(lead?.email ?? "")
    setPhone(lead?.phone ?? "")
    setStatus(lead?.status ?? "new")
    setComment(lead?.comment ?? "")
    setFields(JSON.stringify(lead?.dynamic_fields ?? {}, null, 2))
  }, [open, lead, projects])

  const mutation = useMutation({
    mutationFn: (data: LeadInput) => {
      if (!lead) return createLead(data)
      const update: LeadUpdate = {
        name: data.name,
        email: data.email,
        phone: data.phone,
        status: data.status,
        comment: data.comment,
        dynamic_fields: data.dynamic_fields,
      }
      return updateLead(lead.id, update)
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["leads"] })
      onOpenChange(false)
      toast.success(lead ? "Заявка обновлена" : "Заявка создана")
    },
    onError: () => toast.error("Не удалось сохранить заявку"),
  })

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    let dynamicFields: Record<string, unknown>
    try {
      const parsed: unknown = JSON.parse(fields || "{}")
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Дополнительные поля должны быть JSON-объектом")
      }
      dynamicFields = parsed as Record<string, unknown>
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Некорректный JSON дополнительных полей"
      )
      return
    }

    mutation.mutate({
      project_id: Number(projectId),
      name: name.trim() || null,
      email: email.trim() || null,
      phone: phone.trim() || null,
      status,
      comment: comment.trim() || null,
      dynamic_fields: dynamicFields,
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{lead ? "Редактировать заявку" : "Новая заявка"}</DialogTitle>
          <DialogDescription>Изменения сохраняются в API сервера.</DialogDescription>
        </DialogHeader>
        <form className="grid gap-4" onSubmit={submit}>
          {!lead && (
            <div className="grid gap-2">
              <Label>Проект</Label>
              <Select value={projectId} onValueChange={setProjectId} required>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Выберите проект" />
                </SelectTrigger>
                <SelectContent>
                  {projects.map((project) => (
                    <SelectItem key={project.id} value={String(project.id)}>
                      {project.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
          <div className="grid gap-2">
            <Label htmlFor="lead-name">Имя</Label>
            <Input
              id="lead-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="lead-email">Почта</Label>
            <Input
              id="lead-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="lead-phone">Телефон</Label>
            <Input
              id="lead-phone"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label>Статус</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">Новая</SelectItem>
                <SelectItem value="in_progress">В работе</SelectItem>
                <SelectItem value="closed">Закрыта</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="lead-comment">Комментарий</Label>
            <Textarea
              id="lead-comment"
              value={comment}
              onChange={(event) => setComment(event.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="lead-fields">Дополнительные поля (JSON)</Label>
            <Textarea
              id="lead-fields"
              className="min-h-28 font-mono"
              value={fields}
              onChange={(event) => setFields(event.target.value)}
            />
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Отмена
            </Button>
            <Button
              type="submit"
              disabled={mutation.isPending || (!lead && !projectId)}
            >
              Сохранить
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
