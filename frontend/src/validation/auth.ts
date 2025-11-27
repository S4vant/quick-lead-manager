import { z } from "zod"

export const credentialsSchema = z.object({
  email: z.email({
    message: "Поле email является обязательным",
  }),
  password: z.string().min(6, {
    message: "Поле с паролем является обязательным",
  }),
})

export const personalInfoSchema = z.object({
  firstName: z.string().min(1, {
    message: "Поле с именем является обязательным!",
  }),
  lastName: z.string().min(0),
})

export type CredentialsData = z.infer<typeof credentialsSchema>
export type PersonalInfo = z.infer<typeof personalInfoSchema>
