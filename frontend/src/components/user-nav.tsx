"use client"

import {
  DropdownMenu,
  DropdownMenuContent,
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
import { useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"
import { ProfileDialog } from "@/components/users/profile-dialog"

export function UserNav() {
  const { user, clearUser } = useUserStore()
  const router = useRouter()
  const [profileOpen, setProfileOpen] = useState(false)
  const signOut = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      clearUser()
      router.push("/login")
    },
    onError: () => toast.error("Не удалось выйти из аккаунта"),
  })

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg px-2 py-1 text-left transition-all duration-200 hover:bg-muted"
          >
            <Avatar>
              {user?.avatar_url && (
                <AvatarImage src={user.avatar_url} alt="Аватар" />
              )}
              <AvatarFallback>
                {user?.first_name?.[0] ?? user?.email?.[0] ?? "П"}
              </AvatarFallback>
            </Avatar>
            <span>
              <Label className="cursor-pointer">
                {user?.first_name} {user?.last_name}
              </Label>
              <span className="block text-sm text-muted-foreground">
                {user?.email}
              </span>
            </span>
            <ChevronDown size={18} />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end">
          <DropdownMenuLabel>Мой аккаунт</DropdownMenuLabel>
          <DropdownMenuItem
            onSelect={(event) => {
              event.preventDefault()
              setProfileOpen(true)
            }}
          >
            Открыть профиль
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            disabled={signOut.isPending}
            onSelect={() => signOut.mutate()}
          >
            Выйти
            <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <ProfileDialog open={profileOpen} onOpenChange={setProfileOpen} />
    </>
  )
}
