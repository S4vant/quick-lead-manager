"use client"

import { CredentialsForm } from "@/components/forms/credentials-form"
import { useState } from "react"
import { PersonalInfoForm } from "@/components/forms/personal-info-form"
import { FormHeader } from "@/components/forms/form-header"
import { CredentialsData, PersonalInfo } from "@/validation/auth"

export default function RegisterPage() {
  const [step, setStep] = useState<0 | 1>(0)
  const [credentials, setCredentials] = useState<CredentialsData | null>(null)

  const handleCredentials = (data: CredentialsData) => {
    setCredentials(data)
    setStep(1)
  }

  const handlePersonalInfo = (data: PersonalInfo) => {
    console.log("Full registration payload:", {
      ...credentials,
      ...data,
    })
  }

  return (
    <div className="px-2 min-h-svh flex flex-col justify-center gap-6">
      <FormHeader
        title="Зарегистрироваться"
        subtitle="Введите валидную почту и пароль для успешной регистрации аккаунта"
      />

      {step === 0 ? (
        <CredentialsForm
          buttonTitle="Продолжить"
          onSubmit={handleCredentials}
        />
      ) : (
        <PersonalInfoForm onSubmit={handlePersonalInfo} />
      )}
    </div>
  )
}
