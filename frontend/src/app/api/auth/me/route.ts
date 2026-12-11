import { faker } from "@faker-js/faker/locale/ru"
import { cookies } from "next/headers"
import { StatusCodes } from "http-status-codes"

interface UserResponseDto {
  email: string
  first_name: string
  last_name: string | null
  avatar_url: string | null
  role: "client" | "operator" | "admin"
}

export async function GET() {
  const cookieStore = await cookies()
  const token = cookieStore.get("SESSIONID")?.value

  if (!token) {
    return new Response(
      JSON.stringify({
        message: "Пользователь не авторизирован!",
      }),
      {
        status: StatusCodes.UNAUTHORIZED,
      }
    )
  }

  const user: UserResponseDto = {
    email: faker.internet.email(),
    first_name: faker.person.firstName(),
    last_name: faker.person.lastName(),
    avatar_url: faker.image.avatarGitHub(),
    role: faker.helpers.arrayElement(["client", "operator", "admin"]),
  }

  return new Response(JSON.stringify(user), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  })
}
