import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ArrowDownWideNarrow } from "lucide-react"

interface ProjectsFilterSelectProps {
  onFilterChange: (filter: string) => void
}

export function ProjectsFilterSelect({
  onFilterChange,
}: ProjectsFilterSelectProps) {
  return (
    <Select onValueChange={onFilterChange}>
      <SelectTrigger className="w-[250px] text-left">
        <ArrowDownWideNarrow />
        <SelectValue placeholder="Фильтровать по" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Основные</SelectLabel>
          <SelectItem value="name">Названию</SelectItem>
          <SelectItem value="description">Описанию</SelectItem>
          <SelectItem value="status">Статусу</SelectItem>
          <SelectLabel>Дата создания</SelectLabel>
          <SelectItem value="date_new_first">Сначала новые</SelectItem>
          <SelectItem value="date_old_first">Сначала старые</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
