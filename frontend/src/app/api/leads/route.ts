import { faker } from "@faker-js/faker/locale/ru"
import { Operator } from "@/types/operator"

export interface Lead {
  id: number
  name: string
  email: string
  phone: string
  project: Project
  dynamic_fields: DynamicFields
  operators: Operator[]
  status: "new" | "in_progress" | "closed"
  comment: string
  created_at: Date
}

interface DynamicFields {
  [key: string]: string | number
}

interface Project {
  id: number
  name: string
}

const randomLeadStatus = () => {
  const statuses: Lead["status"][] = ["new", "in_progress", "closed"]
  return statuses[faker.number.int({ min: 0, max: 2 })]
}

const generateOperators = (): Operator[] => {
  const count = faker.number.int({ min: 1, max: 5 })
  const operators: Operator[] = []

  for (let i = 0; i < count; i++) {
    operators.push({
      id: faker.number.int({ min: 1, max: 9999 }),
      email: faker.internet.email(),
      first_name: faker.person.firstName(),
      last_name: faker.person.lastName(),
      role_id: faker.number.int({ min: 1, max: 5 }),
      is_active: faker.datatype.boolean(),
      created_at: faker.date.past().toISOString(),
      avatar_url: faker.image.avatar(),
    })
  }

  return operators
}

const generateDynamicFields = () => {
  return {
    budget: faker.number.int({ min: 10000, max: 500000 }),
    source: faker.helpers.arrayElement([
      "Facebook",
      "Google Ads",
      "Organic",
      "Referral",
    ]),
    city: faker.location.city(),
    company: faker.company.name(),
  }
}

const generateProject = (): Project => {
  return {
    id: faker.number.int({ min: 1, max: 20 }),
    name: faker.commerce.productName(),
  }
}

const generateLeads = (count: number): Lead[] => {
  const leads: Lead[] = []

  for (let i = 0; i < count; i++) {
    leads.push({
      id: i + 1,
      name: faker.person.fullName(),
      email: faker.internet.email(),
      phone: `+7 ${faker.phone.number()}`,
      project: generateProject(),
      dynamic_fields: generateDynamicFields(),
      status: randomLeadStatus(),
      operators: generateOperators(),
      comment: faker.lorem.sentence(),
      created_at: faker.date.past(),
    })
  }

  return leads
}

export async function GET() {
  const leads: Lead[] = generateLeads(30)

  return new Response(JSON.stringify(leads), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  })
}
