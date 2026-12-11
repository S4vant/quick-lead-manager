import { apiInstance } from "@/api/api-instance"
import { Project, ProjectInput } from "@/types/project"
import { User } from "@/types/user"

export async function createProject(data: ProjectInput) {
  const response = await apiInstance.post<Project>("/projects/", data)
  return response.data
}

export async function updateProject(id: number, data: ProjectInput) {
  const response = await apiInstance.put<Project>(`/projects/${id}`, data)
  return response.data
}

export async function deleteProject(id: number) {
  await apiInstance.delete(`/projects/${id}`)
}

export async function getProjectUsers(projectId: number) {
  const response = await apiInstance.get<User[]>(`/projects/${projectId}/users`)
  return response.data
}

export async function addProjectUser(projectId: number, userId: number) {
  await apiInstance.put(`/projects/${projectId}/users/${userId}`)
}

export async function removeProjectUser(projectId: number, userId: number) {
  await apiInstance.delete(`/projects/${projectId}/users/${userId}`)
}
