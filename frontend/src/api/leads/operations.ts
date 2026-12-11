import { apiInstance } from "@/api/api-instance"
import { Lead, LeadInput, LeadUpdate } from "@/types/lead"

export async function createLead(data: LeadInput) {
  const response = await apiInstance.post<Lead>("/leads/", data)
  return response.data
}

export async function updateLead(id: number, data: LeadUpdate) {
  const response = await apiInstance.patch<Lead>(`/leads/${id}`, data)
  return response.data
}

export async function deleteLead(id: number) {
  await apiInstance.delete(`/leads/${id}`)
}
