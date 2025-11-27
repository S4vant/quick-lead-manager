import { apiInstance } from "@/api/api-instance"
import { ApiResponse } from "@/types/api-response"

export const logout = async () => {
  const response = await apiInstance.post<ApiResponse>("/auth/logout")
  return response.data
}
