"use client"

import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Pencil, Trash2 } from "lucide-react"
import { toast } from "sonner"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Lead } from "@/types/lead"
import { Project } from "@/types/project"
import { deleteLead } from "@/api/leads/operations"
import { formattedCreatedDate } from "@/utils/date-formatter"
import { LeadsSheet } from "@/components/leads/leads-sheet"
import { LeadFormDialog } from "@/components/leads/lead-form-dialog"

interface LeadsTableProps {
  leads: Lead[]
  projects: Project[]
}

const leadStatus: Record<string, string> = {
  new: "Новая",
  in_progress: "В работе",
  closed: "Закрыта",
}

export function LeadsTable({ leads, projects }: LeadsTableProps) {
  const queryClient = useQueryClient()
  const [viewLead, setViewLead] = useState<Lead | null>(null)
  const [editLead, setEditLead] = useState<Lead | null>(null)
  const [editOpen, setEditOpen] = useState(false)
  const remove = useMutation({
    mutationFn: deleteLead,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["leads"] })
      toast.success("Заявка удалена")
    },
    onError: () => toast.error("Не удалось удалить заявку"),
  })

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Имя</TableHead>
            <TableHead>Почта</TableHead>
            <TableHead>Телефон</TableHead>
            <TableHead>Проект</TableHead>
            <TableHead>Статус</TableHead>
            <TableHead>Создана</TableHead>
            <TableHead className="text-right">Действия</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {leads.map((lead) => (
            <TableRow
              key={lead.id}
              onClick={() => setViewLead(lead)}
              className="cursor-pointer"
            >
              <TableCell>{lead.id}</TableCell>
              <TableCell className="font-medium">{lead.name || "—"}</TableCell>
              <TableCell>{lead.email || "—"}</TableCell>
              <TableCell>{lead.phone || "—"}</TableCell>
              <TableCell>{lead.project.name}</TableCell>
              <TableCell>
                <Badge
                  variant={lead.status === "closed" ? "secondary" : "outline"}
                >
                  {leadStatus[lead.status] ?? lead.status}
                </Badge>
              </TableCell>
              <TableCell>{formattedCreatedDate(lead.created_at)}</TableCell>
              <TableCell onClick={(event) => event.stopPropagation()}>
                <div className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label={`Изменить заявку ${lead.id}`}
                    onClick={() => {
                      setEditLead(lead)
                      setEditOpen(true)
                    }}
                  >
                    <Pencil />
                  </Button>
                  <Button
                    variant="destructive"
                    size="icon"
                    aria-label={`Удалить заявку ${lead.id}`}
                    disabled={remove.isPending}
                    onClick={() => {
                      if (window.confirm(`Удалить заявку #${lead.id}?`)) {
                        remove.mutate(lead.id)
                      }
                    }}
                  >
                    <Trash2 />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
          {!leads.length && (
            <TableRow>
              <TableCell colSpan={8} className="py-8 text-center text-muted-foreground">
                Заявок нет
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <LeadsSheet
        lead={viewLead}
        isOpen={viewLead !== null}
        onOpenChange={(open) => {
          if (!open) setViewLead(null)
        }}
      />
      <LeadFormDialog
        open={editOpen}
        lead={editLead}
        projects={projects}
        onOpenChange={(open) => {
          setEditOpen(open)
          if (!open) setEditLead(null)
        }}
      />
    </>
  )
}
