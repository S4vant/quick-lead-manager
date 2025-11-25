import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { BellRing } from "lucide-react"
import { Label } from "@/components/ui/label"

export function MobileHeader() {
  return (
    <header className="w-full flex justify-between py-2">
      <div className="flex gap-x-2">
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <div>
          <Label className="leading-none font-semibold">Владимир Петров</Label>
          <span className="text-sm text-muted-foreground leading-none">
            Добро пожаловать!
          </span>
        </div>
      </div>
      <div>
        <Button size="icon" variant="ghost" className="rounded-full">
          <BellRing />
        </Button>
      </div>
    </header>
  )
}
