import { CredentialsForm } from "@/components/forms/credentials-form"
import { useMutation } from "@tanstack/react-query"
import { User } from "@/types/user"
import { LoginData } from "@/types/login-data"
import { login } from "@/api/auth/login"
import { getMe } from "@/api/auth/get-me"
import { toast } from "sonner"
import { CredentialsData } from "@/validation/auth"
import { useRouter } from "next/navigation"
import { useUserStore } from "@/store/user-store"
import Link from "next/link"
import { ROUTES } from "@/constants/routes"

export function LoginForm() {
  const router = useRouter()
  const { setUser } = useUserStore()

  const { mutate } = useMutation<User, Error, LoginData>({
    mutationFn: async (data: LoginData) => {
      await login(data)
      return await getMe()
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
    <div className="w-full max-w-xs flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <h1 className="text-xl font-bold">Войти в учетную запись</h1>
        <p className="text-muted-foreground text-sm">
          Введите учетные данные для входа в учетную запись
        </p>
      </div>
      <CredentialsForm buttonTitle="Войти" onSubmit={onClick} />
      <div className="text-center text-sm text-muted-foreground">
        Нет аккаунта?{" "}
        <Link href={ROUTES.REGISTER} className="underline">
          Зарегистрироваться
        </Link>
      </div>
    </div>
  )
}
