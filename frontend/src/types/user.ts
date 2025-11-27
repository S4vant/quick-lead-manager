export type User = {
  id: number
  email: string
  first_name: string
  last_name: string | null
  avatar_url: string | null
  role: "client" | "operator" | "admin"
}
