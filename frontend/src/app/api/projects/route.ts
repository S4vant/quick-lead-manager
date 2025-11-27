import { faker } from "@faker-js/faker/locale/ru"
import { v4 as uuidv4 } from "uuid"

interface ProjectResponseDto {
  id: number
  name: string
  description: string
  status: "Подтверждено" | "Ожидание" | "Отклонено"
  api_key: string | null
  operators: string[] | null
  created_at: Date
}

const randomOperators = (count: number) => {
  return Array.from(
    { length: count },
    (_) => `${faker.person.firstName()} ${faker.person.lastName()}`
  )
}

const randomStatus = (randomNumber: number) => {
  if (randomNumber === 0) {
    return "Отклонено"
  }

  if (randomNumber === 1) {
    return "Ожидание"
  }

  return "Подтверждено"
}

const generateProjects = (count: number) => {
  const projects: ProjectResponseDto[] = []

  for (let i = 0; i < count; i++) {
    const status = randomStatus(faker.number.int({ min: 0, max: 2 }))

    projects.push({
      id: i + 1,
      name: faker.commerce.productName(),
      description: faker.lorem.paragraph(),
      api_key: status === "Подтверждено" ? `sk_${uuidv4()}` : null,
      status: status,
      operators:
        status === "Подтверждено"
          ? randomOperators(faker.number.int({ min: 1, max: 5 }))
          : null,
      created_at: faker.date.past(),
    })
  }

  return projects
}

export async function GET() {
  const projects: ProjectResponseDto[] = generateProjects(20)

  return new Response(JSON.stringify(projects), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  })
}
