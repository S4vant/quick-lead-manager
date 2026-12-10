import { RegisterData } from "@/types/register-data"
import { apiInstance } from "@/api/api-instance"
import { User } from "@/types/user"

export const register = async (data: RegisterData) => {
  const response = await apiInstance.post<User>("/auth/register", {
	  email: data.email,
	  password: data.password,
	  first_name: data.firstName,
	  last_name: data.lastName,
	  role_id: 1
  })
  return response.data
}
