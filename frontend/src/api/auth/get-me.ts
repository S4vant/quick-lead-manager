import { apiInstance } from "@/api/api-instance"
import { Role, User } from "@/types/user"

export const getMe = async () => {
  const auth = await apiInstance.get<{ id: number }>("/auth/me")
  const [user, roles] = await Promise.all([
    apiInstance.get<Omit<User, "role">>(`/users/${auth.data.id}`),
    apiInstance.get<Role[]>("/roles/"),
  ])
  return {
    ...user.data,
    role: roles.data.find((role) => role.id === user.data.role_id)?.name ?? "unknown",
  }
}
