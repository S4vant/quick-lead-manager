import { apiInstance } from "@/api/api-instance"
import { Role, User, UserInput } from "@/types/user"

export async function findAllRoles() {
  const response = await apiInstance.get<Role[]>("/roles/")
  return response.data
}

export async function createUser(data: UserInput) {
  const response = await apiInstance.post<User>("/users/", data)
  return response.data
}

export async function updateUser(id: number, data: Partial<UserInput>) {
  const response = await apiInstance.put<User>(`/users/${id}`, data)
  return response.data
}

export async function deleteUser(id: number) {
  await apiInstance.delete(`/users/${id}`)
}

export async function findUserProjects(id: number) {
  const response = await apiInstance.get<{ id: number; name: string }[]>(
    `/users/${id}/projects`
  )
  return response.data
}
