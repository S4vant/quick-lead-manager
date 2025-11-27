import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Lead } from "@/types/lead"
import { Badge } from "@/components/ui/badge"
import { formattedCreatedDate } from "@/utils/date-formatter"
import plural from "plural-ru"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { LeadsSheet } from "@/components/leads/leads-sheet"
import { useState } from "react"

interface LeadsTableProps {
  leads: Lead[]
}

export function LeadsTable({ leads }: LeadsTableProps) {
  const [openSheet, setOpenSheet] = useState(false)
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)

  const handleLeadClick = (lead: Lead) => {
    setOpenSheet(true)
    setSelectedLead(lead)
  }

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">ID</TableHead>
            <TableHead>Название</TableHead>
            <TableHead>Почта</TableHead>
            <TableHead>Телефон</TableHead>
            <TableHead>Проект</TableHead>
            <TableHead>Статус</TableHead>
            <TableHead>
              <Tooltip>
                <TooltipTrigger>Кол-во операторов</TooltipTrigger>
                <TooltipContent>
                  <p>Количество операторов обрабатывающих заявку</p>
                </TooltipContent>
              </Tooltip>
            </TableHead>
            <TableHead>
              <Tooltip>
                <TooltipTrigger>Кол-во доп. полей</TooltipTrigger>
                <TooltipContent>
                  <p>Количество дополнительных полей у заявки</p>
                </TooltipContent>
              </Tooltip>
            </TableHead>
            <TableHead>Комментарии</TableHead>
            <TableHead>Дата создания</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {leads.map((lead, i) => (
            <TableRow
              key={lead.id}
              onClick={() => handleLeadClick(lead)}
              className="cursor-pointer"
            >
              <TableCell className="font-medium">{i + 1}</TableCell>
              <TableCell>{lead.name}</TableCell>
              <TableCell>{lead.email}</TableCell>
              <TableCell>{lead.phone}</TableCell>
              <TableCell>{lead.project.name}</TableCell>
              <TableCell>
                {lead.status === "new" ? (
                  <Badge variant="outline">Новая</Badge>
                ) : lead.status === "in_progress" ? (
                  <Badge variant="default">В процессе</Badge>
                ) : (
                  <Badge variant="destructive">Закрыта</Badge>
                )}
              </TableCell>
              <TableCell>
                <Badge variant="outline">
                  {`${lead.operators?.length} ${plural(lead.operators?.length || 0, "оператор", "оператора", "операторов")}`}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge variant="outline">
                  {`${Object.keys(lead.dynamic_fields).length} ${plural(Object.keys(lead.dynamic_fields).length, "поле", "поля", "полей")}`}
                </Badge>
              </TableCell>
              <TableCell>{lead.comment}</TableCell>
              <TableCell>{formattedCreatedDate(lead.created_at)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <LeadsSheet
        lead={selectedLead}
        isOpen={openSheet}
        onOpenChange={setOpenSheet}
      />
    </>
  )
}
