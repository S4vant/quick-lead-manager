import { Project } from "@/types/project"

export const filterFunctions: Record<
  string,
  (a: Project, b: Project) => number
> = {
  name: (a, b) => a.name.localeCompare(b.name),
  description: (a, b) => (a.description ?? "").localeCompare(b.description ?? ""),
  status: (a, b) => {
    return a.status.localeCompare(b.status)
  },
  date_new_first: (a, b) =>
    new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  date_old_first: (a, b) =>
    new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
}

export const projectsFilter = (projects: Project[], filter: string | null) => {
  if (!filter || !filterFunctions[filter]) return projects
  return [...projects].sort(filterFunctions[filter])
}
