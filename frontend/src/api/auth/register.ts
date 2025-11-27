import { RegisterData } from "@/types/register-data"
import { apiInstance } from "@/api/api-instance"
import { User } from "@/types/user"

export const register = async (data: RegisterData) => {
  const response = await apiInstance.post<User>("/auth/register", data)
  return response.data
}
