import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { BellRing, Search } from "lucide-react"
import { Label } from "@/components/ui/label"
import { useUserStore } from "@/store/user-store"

export function MobileHeader() {
  const { user } = useUserStore()

  return (
    <header className="w-full flex justify-between py-2">
      <div className="flex gap-x-2">
        <Avatar>
          {user?.avatar_url && (
            <AvatarImage src={user.avatar_url} alt="@shadcn" />
          )}
          <AvatarFallback>
            {user?.first_name?.[0] ?? user?.email?.[0] ?? "П"}
          </AvatarFallback>
        </Avatar>
        <div>
          <Label className="leading-none font-semibold">
            {user?.first_name} {user?.last_name}
          </Label>
          <span className="text-sm text-muted-foreground leading-none">
            Добро пожаловать!
          </span>
        </div>
      </div>
      <div className="flex gap-1">
        <Button size="icon" variant="ghost" className="rounded-full">
          <Search />
        </Button>
        <Button size="icon" variant="ghost" className="rounded-full">
          <BellRing />
        </Button>
      </div>
    </header>
  )
}
