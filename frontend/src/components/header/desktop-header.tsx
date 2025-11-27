import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Bell, Search } from "lucide-react"
import { UserNav } from "@/components/user-nav"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { VisuallyHidden } from "@radix-ui/react-visually-hidden"
import { SidebarTrigger } from "@/components/ui/sidebar"

export function DesktopHeader() {
  return (
    <div className="flex justify-between py-4 items-center">
      <div className="flex items-center gap-2 h-6">
        <SidebarTrigger />
        <Separator orientation="vertical" />
        <Dialog>
          <DialogTrigger asChild>
            <div className="flex gap-2 px-2 py-2 w-100 items-center cursor-pointer text-muted-foreground rounded-lg border transition-all duration-200 hover:text-foreground select-none">
              <Search size={18} />
              <p className="text-sm">Поиск проектов и заявок</p>
            </div>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] [&>button]:hidden p-2">
            <VisuallyHidden>
              <DialogTitle>Поиск</DialogTitle>
            </VisuallyHidden>
            <div>
              <InputGroup>
                <InputGroupInput placeholder="Поиск по заявкам..." />
                <InputGroupAddon>
                  <Search />
                </InputGroupAddon>
                <InputGroupAddon align="inline-end">0 results</InputGroupAddon>
              </InputGroup>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <div className="flex gap-2 h-6 items-center">
        <Button variant="ghost" size="icon">
          <Bell />
        </Button>
        <Separator orientation="vertical" />
        <UserNav />
      </div>
    </div>
  )
}
