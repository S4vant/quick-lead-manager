import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Lead } from "@/types/lead"
import { Badge } from "@/components/ui/badge"
import { formattedCreatedDate } from "@/utils/date-formatter"

interface LeadsSheetProps {
  lead: Lead | null
  isOpen: boolean
  onOpenChange: (open: boolean) => void
}

export function LeadsSheet({ lead, isOpen, onOpenChange }: LeadsSheetProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="w-[600px] max-w-[600px] sm:w-[600px] sm:max-w-[600px]">
        <SheetHeader>
          <SheetTitle>Проект: {lead?.name}</SheetTitle>
        </SheetHeader>
        <div className="grid flex-1 auto-rows-min gap-6 px-4">
          <div className="flex items-center gap-2 h-5">
            <h1 className="text-sm font-semibold">Текущий статус:</h1>
            {lead?.status === "new" ? (
              <Badge variant="outline">Новая</Badge>
            ) : lead?.status === "in_progress" ? (
              <Badge variant="default">В процессе</Badge>
            ) : (
              <Badge variant="destructive">Закрыта</Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-semibold">Почта:</h1>
            <p className="text-sm">{lead?.email}</p>
          </div>
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-semibold">Телефон:</h1>
            <p className="text-sm">{lead?.phone}</p>
          </div>
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-semibold">Проект:</h1>
            <p className="text-sm">{lead?.project.name}</p>
          </div>
          <div className="flex items-start gap-2">
            <h1 className="text-sm font-semibold">
              Операторы обрабатывающие заявку:
            </h1>
            <div className="-mt-1">
              {lead?.operators &&
                lead.operators.map((operator) => (
                  <Badge
                    variant="outline"
                    className="cursor-pointer"
                    key={operator.id}
                  >
                    {operator.first_name} {operator.last_name}
                  </Badge>
                ))}
            </div>
          </div>
          <div className="flex items-start gap-2">
            <h1 className="text-sm font-semibold">Дополнительные поля: </h1>
            <div className="flex flex-col items-start text-sm">
              {lead?.dynamic_fields &&
                Object.entries(lead.dynamic_fields).map(([key, value]) => (
                  <p key={key}>
                    <span>{key}: </span>
                    {String(value)}
                  </p>
                ))}
            </div>
          </div>
          <div className="flex items-start gap-2">
            <h1 className="text-sm font-semibold">Комментарий: </h1>
            <p className="text-sm">{lead?.comment}</p>
          </div>
          <div className="flex items-start gap-2">
            <h1 className="text-sm font-semibold">Дата создания заявки: </h1>
            <p className="text-sm">
              {lead?.created_at && formattedCreatedDate(lead.created_at)}
            </p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
