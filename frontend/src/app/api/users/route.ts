import { faker } from "@faker-js/faker/locale/ru"

export type User = {
  id: number
  email: string
  first_name: string
  last_name: string | null
  avatar_url: string | null
  role: "client" | "operator" | "admin"
}

const randomRole = () => {
  const roles: User["role"][] = ["client", "operator", "admin"]
  return roles[faker.number.int({ min: 0, max: roles.length - 1 })]
}

const generateUsers = (count: number): User[] => {
  const users: User[] = []

  for (let i = 0; i < count; i++) {
    users.push({
      id: i + 1,
      email: faker.internet.email(),
      first_name: faker.person.firstName(),
      last_name: faker.datatype.boolean() ? faker.person.lastName() : null,
      avatar_url: faker.datatype.boolean() ? faker.image.avatar() : null,
      role: randomRole(),
    })
  }

  return users
}

export async function GET() {
  const users = generateUsers(20)

  return new Response(JSON.stringify(users), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  })
}
