import { apiInstance } from "@/api/api-instance"
import { Project } from "@/types/project"

export const findAllProjects = async () => {
  const response = await apiInstance.get<Project[]>("/projects/")
  return response.data
}
