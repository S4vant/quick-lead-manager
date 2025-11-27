import { apiInstance } from "@/api/api-instance"
import { Lead } from "@/types/lead"

export const findAllLeads = async () => {
  const response = await apiInstance.get<Lead[]>("/leads")
  return response.data
}
