import { apiInstance } from "@/api/api-instance"
import { LoginData } from "@/types/login-data"
import { User } from "@/types/user"

export const login = async (data: LoginData) => {
  const response = await apiInstance.post<User>("/auth/login", data)
  return response.data
}
