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

export function CreateProjectDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Plus />
          Создать проект
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form>
          <DialogHeader>
            <DialogTitle>Создать новый проект</DialogTitle>
            <DialogDescription>
              Заполните форму для создания нового проекта
            </DialogDescription>
            <div></div>
          </DialogHeader>
          <div className="flex items-center gap-2 mt-4">
            <Button variant="destructive">Отменить</Button>
            <Button>Создать</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
