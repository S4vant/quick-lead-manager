export interface Project {
  id: number
  name: string
  description: string
  api_key: string | null
  status: "Подтверждено" | "Ожидание" | "Отклонено"
  operators: string[] | null
  created_at: Date
}
