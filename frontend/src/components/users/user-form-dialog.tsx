"use client"

import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { Role, User, UserInput } from "@/types/user"
import { createUser, updateUser } from "@/api/users/operations"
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface UserFormDialogProps {
  open: boolean
  user: User | null
  roles: Role[]
  onOpenChange: (open: boolean) => void
}

export function UserFormDialog(props: UserFormDialogProps) {
  return (
    <UserFormDialogContent
      key={`${props.open}-${props.user?.id ?? "new"}`}
      {...props}
    />
  )
}

function UserFormDialogContent({
  open,
  user,
  roles,
  onOpenChange,
}: UserFormDialogProps) {
  const queryClient = useQueryClient()
  const defaultRole =
    roles.find((role) => role.name === "operator") ??
    roles.find((role) => role.name === "client") ??
    roles[0]
  const [email, setEmail] = useState(user?.email ?? "")
  const [firstName, setFirstName] = useState(user?.first_name ?? "")
  const [lastName, setLastName] = useState(user?.last_name ?? "")
  const [password, setPassword] = useState("")
  const [roleId, setRoleId] = useState(String(user?.role_id ?? defaultRole?.id ?? ""))
  const [isActive, setIsActive] = useState(user?.is_active ?? true)

  const mutation = useMutation({
    mutationFn: (data: UserInput) =>
      user ? updateUser(user.id, data) : createUser(data),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["users"] })
      onOpenChange(false)
      toast.success(user ? "Пользователь обновлён" : "Пользователь создан")
    },
    onError: () => toast.error("Не удалось сохранить пользователя"),
  })

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data: UserInput = {
      email: email.trim(),
      first_name: firstName.trim(),
      last_name: lastName.trim() || null,
      role_id: Number(roleId),
      is_active: isActive,
    }
    if (password) data.password = password
    mutation.mutate(data)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {user ? "Редактировать пользователя" : "Создать пользователя"}
          </DialogTitle>
          <DialogDescription>
            Управляйте учетной записью и назначенной ролью.
          </DialogDescription>
        </DialogHeader>
        <form className="grid gap-4" onSubmit={submit}>
          <div className="grid gap-2">
            <Label htmlFor="user-email">Почта</Label>
            <Input
              id="user-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="user-first-name">Имя</Label>
            <Input
              id="user-first-name"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="user-last-name">Фамилия</Label>
            <Input
              id="user-last-name"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="user-password">
              {user ? "Новый пароль (необязательно)" : "Пароль"}
            </Label>
            <Input
              id="user-password"
              type="password"
              autoComplete="new-password"
              minLength={user ? 0 : 6}
              required={!user}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label>Роль</Label>
            <Select value={roleId} onValueChange={setRoleId} required>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Выберите роль" />
              </SelectTrigger>
              <SelectContent>
                {roles.map((role) => (
                  <SelectItem key={role.id} value={String(role.id)}>
                    {role.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {user && (
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(event) => setIsActive(event.target.checked)}
              />
              Активная учетная запись
            </label>
          )}
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Отмена
            </Button>
            <Button
              type="submit"
              disabled={
                mutation.isPending ||
                !roleId ||
                (!user && password.length < 6)
              }
            >
              Сохранить
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
