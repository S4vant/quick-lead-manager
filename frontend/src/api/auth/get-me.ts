import { apiInstance } from "@/api/api-instance"
import { User } from "@/types/user"

export const getMe = async () => {
  const response = await apiInstance.get<User>("/auth/me")
  return response.data
}
