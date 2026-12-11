import { apiInstance } from "@/api/api-instance"
import { Role, User } from "@/types/user"

export const findAllUsers = async () => {
  const [users, roles] = await Promise.all([
    apiInstance.get<Omit<User, "role">[]>("/users/"),
    apiInstance.get<Role[]>("/roles/"),
  ])
  return users.data.map((user) => ({
    ...user,
    role: roles.data.find((role) => role.id === user.role_id)?.name ?? "unknown",
  }))
}
