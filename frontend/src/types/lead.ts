import { Project } from "@/types/project"

export interface Lead {
  id: number
  name: string | null
  email: string | null
  phone: string | null
  project: Pick<Project, "id" | "name">
  dynamic_fields: DynamicFields | null
  status: string
  comment: string | null
  created_at: string
}

export interface DynamicFields {
  [key: string]: unknown
}

export interface LeadInput {
  project_id: number
  name?: string | null
  email?: string | null
  phone?: string | null
  dynamic_fields?: DynamicFields | null
  status?: string
  comment?: string | null
}

export type LeadUpdate = Omit<LeadInput, "project_id">
