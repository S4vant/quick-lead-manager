import { useRouter } from "next/navigation"
import { useUserStore } from "@/store/user-store"
import { useMutation } from "@tanstack/react-query"
import { User } from "@/types/user"
import { toast } from "sonner"
import { CredentialsForm } from "@/components/forms/credentials-form"
import { register } from "@/api/auth/register"
import { RegisterData } from "@/types/register-data"
import { useState } from "react"
import { PersonalInfoForm } from "@/components/forms/personal-info-form"
import { CredentialsData } from "@/validation/auth"
import Link from "next/link"
import { ROUTES } from "@/constants/routes"

export function RegisterForm() {
  const router = useRouter()
  const { setUser } = useUserStore()

  const [step, setStep] = useState<"credentials" | "personalInfo">(
    "credentials"
  )
  const [formData, setFormData] = useState<Partial<RegisterData>>({})

  const { mutate } = useMutation<User, Error, RegisterData>({
    mutationFn: async (data: RegisterData) => {
      return await register(data)
    },
    onSuccess: async (data: User) => {
      router.push("/")
      setUser(data)
      toast.success("Успешный регистрация")
    },
    onError: (error) => {
      toast.error("Ошибка регистрации. Проверьте корректность вводимых данных")
      console.error(`Возникла ошибка при регистрации: ${error.message}`)
    },
  })

  const handleCredentialsSubmit = (data: CredentialsData) => {
    setFormData((prev) => ({ ...prev, ...data }))
    setStep("personalInfo")
  }

  const handlePersonalInfoSubmit = (data: {
    firstName: string
    lastName: string
  }) => {
    const fullData: RegisterData = {
      email: formData.email!,
      password: formData.password!,
      firstName: data.firstName,
      lastName: data.lastName || null,
    }
    mutate(fullData)
  }

  return (
    <div className="w-full max-w-xs flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <h1 className="text-xl font-bold">Регистрация учетной записи</h1>
        <p className="text-muted-foreground text-sm">
          Введите данные для успешного создания аккаунта
        </p>
      </div>
      {step === "credentials" ? (
        <>
          <CredentialsForm
            buttonTitle="Продолжить"
            onSubmit={handleCredentialsSubmit}
          />
          <div className="text-center text-sm text-muted-foreground">
            Уже есть аккаунт?{" "}
            <Link href={ROUTES.LOGIN} className="underline">
              Войти
            </Link>
          </div>
        </>
      ) : (
        <PersonalInfoForm
          onSubmit={handlePersonalInfoSubmit}
          goToPreviousStep={() => setStep("credentials")}
        />
      )}
    </div>
  )
}
