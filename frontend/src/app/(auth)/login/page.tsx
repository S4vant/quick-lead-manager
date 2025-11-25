"use client"

import { CredentialsForm } from "@/components/forms/credentials-form"
import { CredentialsData } from "@/validation/auth"
import { useMutation } from "@tanstack/react-query"
import { LoginData } from "@/types/login-data"
import { login } from "@/api/auth/login"
import { User } from "@/types/user"
import { useRouter } from "next/navigation"
import { useUserStore } from "@/store/user-store"
import { toast } from "sonner"

export default function LoginPage() {
  const router = useRouter()
  const { setUser } = useUserStore()

  const { mutate } = useMutation<User, Error, LoginData>({
    mutationFn: async (data: LoginData) => {
      return await login(data)
    },
    onSuccess: async (data: User) => {
      router.push("/")
      setUser(data)
      toast.success("Успешный вход")
    },
    onError: (error) => {
      toast.error("Ошибка регистрации. Проверьте корректность почты или пароля")
      console.error(`Возникла ошибка при входе: ${error.message}`)
    },
  })

  const onClick = (data: CredentialsData) => {
    mutate(data)
  }

  return (
    <div className="px-2 min-h-svh flex flex-col justify-center gap-6">
      <div className="text-center flex flex-col gap-1">
        <h1 className="font-bold text-xl">Войти в аккаунт</h1>
        <p className="text-sm text-muted-foreground">
          Введите валидную почту и пароль для успешного входа в учетную запись
        </p>
      </div>
      <CredentialsForm buttonTitle="Войти" onSubmit={onClick} />
    </div>
  )
}
