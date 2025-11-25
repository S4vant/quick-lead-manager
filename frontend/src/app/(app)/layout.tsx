"use client"

import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { Navbar } from "@/components/navbar"
import { MobileHeader } from "@/components/mobile-header"
import { useIsMobile } from "@/hooks/use-mobile"
import { DesktopHeader } from "@/components/desktop-header"
import { useAuth } from "@/hooks/use-auth"
import { useRouter } from "next/navigation"

interface AppLayoutProps {
  children: React.ReactNode
}

export default function AppLayout({ children }: AppLayoutProps) {
  const isMobile = useIsMobile()
  const { isLoading, isAuthenticated } = useAuth()
  const router = useRouter()

  if (isLoading) return <div>Загрузка...</div>

  if (!isAuthenticated) {
    router.push("/login")
  }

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
