export interface Project {
  id: number
  name: string
  description: string | null
  api_key: string
  status: string
  created_at: string
}

export type ProjectInput = Pick<Project, "name" | "description"> &
  Partial<Pick<Project, "status">>
