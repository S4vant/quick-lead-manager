"use client"

import { useState } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { Plus, Trash2, UserRoundPen } from "lucide-react"
import { toast } from "sonner"
import { findAllUsers } from "@/api/users/find-all"
import { findAllRoles } from "@/api/users/operations"
import { deleteUser } from "@/api/users/operations"
import { User } from "@/types/user"
import { useUserStore } from "@/store/user-store"
import { UserFormDialog } from "@/components/users/user-form-dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export default function UsersPage() {
  const queryClient = useQueryClient()
  const currentUser = useUserStore((state) => state.user)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const users = useQuery({ queryKey: ["users"], queryFn: findAllUsers })
  const roles = useQuery({ queryKey: ["roles"], queryFn: findAllRoles })
  const remove = useMutation({
    mutationFn: deleteUser,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["users"] })
      toast.success("Пользователь удалён")
    },
    onError: () => toast.error("Не удалось удалить пользователя"),
  })

  const openCreate = () => {
    setSelectedUser(null)
    setDialogOpen(true)
  }

  if (users.isLoading || roles.isLoading) return <p>Загрузка пользователей...</p>
  if (users.isError || roles.isError || !users.data || !roles.data) {
    return <p role="alert">Не удалось загрузить пользователей и роли API</p>
  }

  return (
    <section className="grid gap-4">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Пользователи</h1>
          <p className="text-sm text-muted-foreground">
            Создание учетных записей, управление ролями и доступом.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus /> Создать пользователя
        </Button>
      </header>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Имя</TableHead>
            <TableHead>Почта</TableHead>
            <TableHead>Роль</TableHead>
            <TableHead>Статус</TableHead>
            <TableHead>Создан</TableHead>
            <TableHead className="text-right">Действия</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.data.map((user) => (
            <TableRow key={user.id}>
              <TableCell className="font-medium">
                {[user.first_name, user.last_name].filter(Boolean).join(" ") ||
                  "Без имени"}
              </TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>
                <Badge variant="outline">{user.role ?? "Неизвестно"}</Badge>
              </TableCell>
              <TableCell>
                <Badge variant={user.is_active ? "default" : "secondary"}>
                  {user.is_active ? "Активен" : "Отключён"}
                </Badge>
              </TableCell>
              <TableCell>
                {new Date(user.created_at).toLocaleDateString("ru-RU")}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label={`Изменить ${user.email}`}
                    onClick={() => {
                      setSelectedUser(user)
                      setDialogOpen(true)
                    }}
                  >
                    <UserRoundPen />
                  </Button>
                  <Button
                    variant="destructive"
                    size="icon"
                    aria-label={`Удалить ${user.email}`}
                    disabled={remove.isPending || currentUser?.id === user.id}
                    title={
                      currentUser?.id === user.id
                        ? "Нельзя удалить текущую учетную запись"
                        : "Удалить пользователя"
                    }
                    onClick={() => {
                      if (window.confirm(`Удалить пользователя ${user.email}?`)) {
                        remove.mutate(user.id)
                      }
                    }}
                  >
                    <Trash2 />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
          {!users.data.length && (
            <TableRow>
              <TableCell colSpan={6} className="py-8 text-center text-muted-foreground">
                Пользователей нет
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <UserFormDialog
        open={dialogOpen}
        user={selectedUser}
        roles={roles.data}
        onOpenChange={setDialogOpen}
      />
    </section>
  )
}
