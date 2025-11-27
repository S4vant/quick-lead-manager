import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Label } from "@/components/ui/label"
import { ChevronDown } from "lucide-react"
import { useMutation } from "@tanstack/react-query"
import { logout } from "@/api/auth/logout"
import { useUserStore } from "@/store/user-store"

export function UserNav() {
  const { user, clearUser } = useUserStore()

  const { mutate } = useMutation({
    mutationFn: async () => {
      clearUser()
      await logout()
    },
  })

  const handleLogout = () => {
    mutate()
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="flex items-center gap-2 px-2 py-1 transition-all cursor-pointer duration-200 rounded-lg hover:bg-muted">
          <Avatar>
            {user?.avatarUrl && (
              <AvatarImage src={user.avatarUrl} alt="@shadcn" />
            )}
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <div>
            <Label>
              {user?.firstName} {user?.lastName}
            </Label>
            <p className="text-muted-foreground text-sm">{user?.email}</p>
          </div>
          <ChevronDown size={18} />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end">
        <DropdownMenuLabel>Мой аккаунт</DropdownMenuLabel>
        <DropdownMenuGroup>
          <DropdownMenuItem>
            Профиль
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            Настройки
            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>GitHub</DropdownMenuItem>
        <DropdownMenuItem>Support</DropdownMenuItem>
        <DropdownMenuItem disabled>API</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout} variant="destructive">
          Log out
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
