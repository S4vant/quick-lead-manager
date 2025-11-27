import { Project } from "@/types/project"
import { Operator } from "@/types/operator"

export interface Lead {
  id: number
  name: string
  email: string
  phone: string
  project: Pick<Project, "id" | "name">
  operators: Operator[] | null
  dynamic_fields: DynamicFields
  status: "new" | "in_progress" | "closed"
  comment: string
  created_at: Date
}

export interface DynamicFields {
  [key: string]: any
}
