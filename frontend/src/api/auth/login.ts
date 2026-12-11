import { apiInstance } from "@/api/api-instance"
import { LoginData } from "@/types/login-data"

export const login = async (data: LoginData) => {
  const response = await apiInstance.post<{ message: string }>("/auth/login", data)
  return response.data
}
