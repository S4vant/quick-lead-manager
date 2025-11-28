"use client"

import { useQuery } from "@tanstack/react-query"
import { findAllLeads } from "@/api/leads/find-all"
import { LeadsTable } from "@/components/leads/leads-table"

export default function LeadsPage() {
  const { data, isError, error, isLoading } = useQuery({
    queryFn: findAllLeads,
    queryKey: ["leads"],
  })

  if (isLoading) {
    return (
      <div>
        <h1>Загрузка заявок</h1>
      </div>
    )
  }

  if (isError || !data) {
    console.error(`Ошибка получения заявок: ${error?.message}`)
    return (
      <div>
        <h1>Ошибка загрузки заявок</h1>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold">Заявки</h1>
      <LeadsTable leads={data} />
    </div>
  )
}
