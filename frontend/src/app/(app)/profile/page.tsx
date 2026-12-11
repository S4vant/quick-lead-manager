"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useUserStore } from "@/store/user-store"
import { Button } from "@/components/ui/button"
import { Pencil } from "lucide-react"
import { useState } from "react"
import { ProfileDialog } from "@/components/users/profile-dialog"

export default function ProfilePage() {
  const { user } = useUserStore()
  const [open, setOpen] = useState(false)

  return (
    <div>
      <h1 className="text-2xl font-semibold py-4">Мой профиль</h1>
      <div className="flex flex-col gap-4">
        <Card>
          <CardContent>
            <div className="flex justify-between items-center">
              <div className="flex gap-5 items-center">
                <Avatar className="size-16">
                  {user?.avatar_url && (
                    <AvatarImage src={user.avatar_url} alt="Профиль" />
                  )}
                  <AvatarFallback>
                    {user?.first_name?.[0] ?? user?.email?.[0] ?? "П"}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold leading-none">
                    {user?.first_name} {user?.last_name}
                  </p>
                  <span className="text-sm text-muted-foreground leading-none">
                    {user?.role === "client"
                      ? "Клиент"
                      : user?.role === "operator"
                        ? "Оператор"
                        : "Администратор"}
                  </span>
                </div>
              </div>
              <Button variant="outline" onClick={() => setOpen(true)}>
                <Pencil /> Редактировать
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card className="gap-2">
          <CardHeader className="flex justify-between items-center">
            <CardTitle>Персональная информация</CardTitle>
            <Button variant="outline" onClick={() => setOpen(true)}>
              <Pencil /> Редактировать
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-sm text-muted-foreground">Имя</span>
                <p>{user?.first_name}</p>
              </div>
              <div>
                <span className="text-sm text-muted-foreground">Фамилия</span>
                <p>{user?.last_name}</p>
              </div>
              <div>
                <span className="text-sm text-muted-foreground">Почта</span>
                <p>{user?.email}</p>
              </div>
              <div>
                <span className="text-sm text-muted-foreground">Позиция</span>
                <p>
                  {user?.role === "client"
                    ? "Клиент"
                    : user?.role === "operator"
                      ? "Оператор"
                      : "Администратор"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      <ProfileDialog open={open} onOpenChange={setOpen} />
    </div>
  )
}
