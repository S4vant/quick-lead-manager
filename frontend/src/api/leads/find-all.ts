import { apiInstance } from "@/api/api-instance"
import { Lead } from "@/types/lead"

export interface LeadFilters {
  name?: string
  status?: string
  project_id?: number
}

export const findAllLeads = async (filters: LeadFilters = {}) => {
  const params = Object.fromEntries(
    Object.entries(filters).filter(([, value]) => value !== undefined && value !== "")
  )
  const response = await apiInstance.get<Lead[]>("/leads/", { params })
  return response.data
}
