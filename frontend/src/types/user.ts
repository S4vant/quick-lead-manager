export type Role = {
  id: number
  name: string
  description: string | null
}

export type User = {
  id: number
  email: string
  first_name: string | null
  last_name: string | null
  role_id: number
  role?: string
  is_active: boolean
  created_at: string
  avatar_url?: string | null
}

export interface UserInput {
  email: string
  first_name: string
  last_name: string | null
  role_id: number
  password?: string
  is_active?: boolean
}
