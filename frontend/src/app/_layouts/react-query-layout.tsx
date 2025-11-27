"use client"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"

interface ReactQueryLayoutProps {
  children: React.ReactNode
}

const queryClient = new QueryClient()

export default function ReactQueryLayout({ children }: ReactQueryLayoutProps) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}
