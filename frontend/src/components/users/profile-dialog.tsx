"use client"

import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { useUserStore } from "@/store/user-store"
import { updateUser } from "@/api/users/operations"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface ProfileDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ProfileDialog(props: ProfileDialogProps) {
  const { user } = useUserStore()
  return (
    <ProfileDialogContent
      key={`${props.open}-${user?.id ?? "none"}`}
      user={user}
      {...props}
    />
  )
}

function ProfileDialogContent({
  open,
  onOpenChange,
  user,
}: ProfileDialogProps & { user: ReturnType<typeof useUserStore.getState>["user"] }) {
  const { setUser } = useUserStore()
  const queryClient = useQueryClient()
  const [email, setEmail] = useState(user?.email ?? "")
  const [firstName, setFirstName] = useState(user?.first_name ?? "")
  const [lastName, setLastName] = useState(user?.last_name ?? "")

  const mutation = useMutation({
    mutationFn: () =>
      updateUser(user!.id, {
        email: email.trim(),
        first_name: firstName.trim(),
        last_name: lastName.trim() || null,
      }),
    onSuccess: async (updated) => {
        setUser({
          ...user!,
          ...updated,
          email: email.trim(),
          first_name: firstName.trim(),
          last_name: lastName.trim() || null,
        })
      await queryClient.invalidateQueries({ queryKey: ["user"] })
      onOpenChange(false)
      toast.success("Профиль обновлён")
    },
    onError: () => toast.error("Не удалось обновить профиль"),
  })

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Профиль</DialogTitle>
          <DialogDescription>Личные данные учетной записи.</DialogDescription>
        </DialogHeader>
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault()
            mutation.mutate()
          }}
        >
          <div className="grid gap-2">
            <Label htmlFor="profile-first-name">Имя</Label>
            <Input
              id="profile-first-name"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="profile-last-name">Фамилия</Label>
            <Input
              id="profile-last-name"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="profile-email">Почта</Label>
            <Input
              id="profile-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Отмена
            </Button>
            <Button type="submit" disabled={mutation.isPending || !user}>
              Сохранить
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
