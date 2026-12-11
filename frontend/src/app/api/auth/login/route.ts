import { faker } from "@faker-js/faker/locale/ru"
import { StatusCodes } from "http-status-codes"
import { v4 as uuidv4 } from "uuid"

interface UserResponseDto {
  email: string
  first_name: string
  last_name: string | null
  avatar_url: string | null
}

interface LoginDto {
  email: string
  password: string
}

export async function POST(req: Request) {
  const body: LoginDto = await req.json()
  const { email, password } = body

  if (!email || !password) {
    return new Response(
      JSON.stringify({
        message: "Поле email, password является обязательными!",
      }),
      {
        status: StatusCodes.BAD_REQUEST,
        headers: { "content-type": "application/json" },
      }
    )
  }

  if (email !== "example@example.com" || password !== "password") {
    return new Response(
      JSON.stringify({ message: "Ошибка введенных данных!" }),
      {
        status: StatusCodes.UNAUTHORIZED,
        headers: { "content-type": "application/json" },
      }
    )
  }

  const sessionId = uuidv4()

  const newUser: UserResponseDto = {
    email,
    first_name: faker.person.firstName(),
    last_name: faker.person.lastName(),
    avatar_url: faker.image.avatarGitHub(),
  }

  return new Response(JSON.stringify(newUser), {
    status: StatusCodes.OK,
    headers: {
      "Content-Type": "application/json",
      "Set-Cookie": `SESSIONID=${sessionId}; Path=/; HttpOnly; SameSite=Lax; Max-Age=3600`,
    },
  })
}
