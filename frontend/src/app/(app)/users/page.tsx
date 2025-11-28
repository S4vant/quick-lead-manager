"use client"

import { useQuery } from "@tanstack/react-query"
import { findAllUsers } from "@/api/users/find-all"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { EllipsisVertical, Plus } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Separator } from "@/components/ui/separator"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

export default function UsersPage() {
  const { data, isError, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: findAllUsers,
  })

  if (isLoading) return <div>Загрузка страницы...</div>

  if (isError || !data) return <div>Ошибка загрузки...</div>

  return (
    <div>
      <div
        className="flex justify-between items-center my-4"
        data-testid="header"
      >
        <h1 className="text-2xl font-semibold">Список пользователей</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">
              <Plus />
              Создать оператора
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Создать пользователя</DialogTitle>
              <DialogDescription>
                Введите учетные данные для нового оператора.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="grid gap-3">
                <Label>Почта</Label>
                <Input placeholder="example@example.com" />
              </div>
              <div className="grid gap-3">
                <Label>Пароль</Label>
                <Input placeholder="******" type="password" />
              </div>
              <div className="grid gap-3">
                <Label>Имя</Label>
                <Input placeholder="Иван" />
              </div>
              <div className="grid gap-3">
                <Label>Фамилия</Label>
                <Input placeholder="Иванов" />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button>Save changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      <Table>
        <TableCaption></TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">ID</TableHead>
            <TableHead>
              <Tooltip>
                <TooltipTrigger>ФИ</TooltipTrigger>
                <TooltipContent>Фамилия и имя пользователя</TooltipContent>
              </Tooltip>
            </TableHead>
            <TableHead>Почта</TableHead>
            <TableHead>Роль</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((user) => (
            <TableRow key={user.id}>
              <TableCell className="font-medium">{user.id}</TableCell>
              <TableCell>
                {user.first_name} {user.last_name}
              </TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>
                <Badge variant="outline">
                  {user?.role === "client"
                    ? "Клиент"
                    : user?.role === "operator"
                      ? "Оператор"
                      : "Администратор"}
                </Badge>
              </TableCell>
              <TableCell className="flex justify-end">
                {user.role === "operator" && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button size="icon" variant="ghost">
                        <EllipsisVertical />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                        <Dialog>
                          <DialogTrigger asChild>
                            <p className="cursor-pointer">Изменить</p>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                              <DialogTitle>Редактировать</DialogTitle>
                              <DialogDescription>
                                Изменить учетные данные оператора.
                              </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4">
                              <div className="grid gap-3">
                                <Label>Имя</Label>
                                <Input defaultValue={user.first_name} />
                              </div>
                              <div className="grid gap-3">
                                <Label>Фамилия</Label>
                                <Input
                                  defaultValue={
                                    user?.last_name ? user.last_name : ""
                                  }
                                />
                              </div>
                              <div className="grid gap-3">
                                <Label>Почта</Label>
                                <Input defaultValue={user.email} />
                              </div>
                              <div className="grid gap-3">
                                <Label>Пароль</Label>
                                <Input placeholder="******" type="password" />
                              </div>
                            </div>

                            <DialogFooter>
                              <DialogClose asChild>
                                <Button variant="outline">Cancel</Button>
                              </DialogClose>
                              <Button>Save changes</Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      </DropdownMenuItem>
                      <Separator />
                      <DropdownMenuItem className="text-destructive">
                        Удалить
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
