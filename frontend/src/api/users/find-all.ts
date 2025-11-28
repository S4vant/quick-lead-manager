import { apiInstance } from "@/api/api-instance"
import { User } from "@/types/user"

export const findAllUsers = async () => {
  const response = await apiInstance.get<User[]>("/users")
  return response.data
}
