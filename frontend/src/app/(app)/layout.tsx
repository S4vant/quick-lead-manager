"use client"

import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { Navbar } from "@/components/navbar"
import { MobileHeader } from "@/components/header/mobile-header"
import { useIsMobile } from "@/hooks/use-mobile"
import { DesktopHeader } from "@/components/header/desktop-header"
import { useQuery } from "@tanstack/react-query"
import { getMe } from "@/api/auth/get-me"
import { useEffect } from "react"
import { useUserStore } from "@/store/user-store"
import { useRouter } from "next/navigation"

interface AppLayoutProps {
  children: React.ReactNode
}

export default function AppLayout({ children }: AppLayoutProps) {
  const isMobile = useIsMobile()
  const { setUser } = useUserStore()
  const router = useRouter()

  const { data, isLoading, isError } = useQuery({
    queryKey: ["user"],
    queryFn: async () => await getMe(),
    retry: false,
    refetchOnWindowFocus: false,
  })

  useEffect(() => {
    if (data) {
      setUser(data)
    }
  }, [data, setUser])

  useEffect(() => {
    if (isError) router.push("/login")
  }, [isError, router])

  if (isLoading || isError || !data) return <div>Загрузка...</div>

  return (
    <SidebarProvider>
      <AppSidebar />
      <div className="container mx-auto px-2">
        {isMobile ? <MobileHeader /> : <DesktopHeader />}
        <main>{children}</main>
        {isMobile && <Navbar />}
      </div>
    </SidebarProvider>
  )
}
