"use client"

import { useQuery, useQueryClient } from "@tanstack/react-query"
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
import { useState } from "react"
import { Project } from "@/types/project"
import { Operator } from "@/types/operator"
import { User } from "@/types/user"

export default function UsersPage() {
  const { data, isError, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: findAllUsers,
  })

  const queryClient = useQueryClient()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [isOpen, setIsOpen] = useState(false)

  if (isLoading) return <div>Загрузка страницы...</div>
  if (isError || !data) return <div>Ошибка загрузки...</div>

  const handleCreateProject = (
    email: string,
    firstName: string,
    lastName: string
  ) => {
    const newUser: User = {
      id: Date.now(),
      email,
      first_name: firstName,
      last_name: lastName,
      avatar_url: null,
      role: "operator",
    }

    queryClient.setQueryData<User[]>(["users"], (prev) => {
      if (!prev) return [newUser]
      return [...prev, newUser]
    })

    setIsOpen(false)
  }

  const handleDeleteUser = (id: number) => {
    queryClient.setQueryData<User[]>(["users"], (prev) => {
      if (!prev) return prev
      return prev.filter((user) => user.id !== id)
    })
  }

  return (
    <div>
      <div
        className="flex justify-between items-center my-4"
        data-testid="header"
      >
        <h1 className="text-2xl font-semibold">Список пользователей</h1>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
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
                <Input
                  placeholder="example@example.com"
                  onChange={(current) => setEmail(current.target.value)}
                />
              </div>
              <div className="grid gap-3">
                <Label>Пароль</Label>
                <Input
                  placeholder="******"
                  type="password"
                  onChange={(current) => setPassword(current.target.value)}
                />
              </div>
              <div className="grid gap-3">
                <Label>Имя</Label>
                <Input
                  placeholder="Иван"
                  onChange={(current) => setFirstName(current.target.value)}
                />
              </div>
              <div className="grid gap-3">
                <Label>Фамилия</Label>
                <Input
                  placeholder="Иванов"
                  onChange={(current) => setLastName(current.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button
                onClick={() => handleCreateProject(email, firstName, lastName)}
              >
                Save changes
              </Button>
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
          {data.map((user, i) => (
            <TableRow key={user.id}>
              <TableCell className="font-medium">{i + 1}</TableCell>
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
                              <Button>Сохранить изменения</Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      </DropdownMenuItem>
                      <Separator />
                      <DropdownMenuItem
                        className="text-destructive"
                        onClick={() => handleDeleteUser(user.id)}
                      >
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
