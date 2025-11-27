import { Project } from "@/types/project"

export const filterFunctions: Record<
  string,
  (a: Project, b: Project) => number
> = {
  name: (a, b) => a.name.localeCompare(b.name),
  description: (a, b) => a.description.localeCompare(b.description),
  api_key: (a, b) => (a.api_key || "").localeCompare(b.api_key || ""),
  status: (a, b) => {
    const order = { Подтверждено: 1, Ожидание: 2, Отклонено: 3 }
    return (order[a.status] || 99) - (order[b.status] || 99)
  },
  operators_more: (a, b) =>
    (b.operators?.length || 0) - (a.operators?.length || 0),
  operators_less: (a, b) =>
    (a.operators?.length || 0) - (b.operators?.length || 0),
  date_new_first: (a, b) =>
    new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  date_old_first: (a, b) =>
    new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
}

export const projectsFilter = (projects: Project[], filter: string | null) => {
  if (!filter || !filterFunctions[filter]) return projects
  return [...projects].sort(filterFunctions[filter])
}
