import { Project } from "@/types/project"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { formattedCreatedDate } from "@/utils/date-formatter"

interface ProjectSheetProps {
  project: Project | null
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  onChangeStatus: (id: number, status: Project["status"]) => void
}

export function ProjectSheet({
  project,
  isOpen,
  onOpenChange,
  onChangeStatus,
}: ProjectSheetProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="w-[600px] max-w-[600px] sm:w-[600px] sm:max-w-[600px]">
        <SheetHeader>
          <SheetTitle>Проект: {project?.name}</SheetTitle>
          <SheetDescription>
            {project?.description || "No description provided."}
          </SheetDescription>
        </SheetHeader>
        <div className="grid flex-1 auto-rows-min gap-6 px-4">
          <div className="flex items-center gap-2">
            <Label>Статус: </Label>
            <p className="text-xs font-semibold">{project?.status}</p>
          </div>
          <div className="flex items-center gap-2">
            <Label>API-ключ: </Label>
            <p className="text-xs font-semibold">
              {project?.api_key
                ? project.api_key
                : project?.status === "Ожидание"
                  ? "Ждет подтверждения"
                  : "Проект отклонён"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Label>Операторы: </Label>
            <div>
              {project?.operators ? (
                project?.operators?.map((operator) => (
                  <Badge key={operator} variant="outline" className="ml-1">
                    {operator}
                  </Badge>
                ))
              ) : project?.status === "Ожидание" ? (
                <p className="text-xs font-semibold">Ожидание подтверждения</p>
              ) : (
                <p className="text-xs font-semibold">Проект отклонён</p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Label>Дата создания: </Label>
            <p className="text-sm">
              {project?.created_at
                ? formattedCreatedDate(project.created_at)
                : "Проект не создан"}
            </p>
          </div>
        </div>
        {project?.status === "Ожидание" && (
          <SheetFooter>
            <div className="grid grid-cols-2 gap-2">
              <SheetClose asChild>
                <Button
                  variant="destructive"
                  onClick={() =>
                    project && onChangeStatus(project.id, "Отклонено")
                  }
                >
                  Отклонить
                </Button>
              </SheetClose>
              <SheetClose asChild>
                <Button
                  variant="default"
                  onClick={() =>
                    project && onChangeStatus(project.id, "Подтверждено")
                  }
                >
                  Принять
                </Button>
              </SheetClose>
            </div>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  )
}
