import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import {
  CircleQuestionMark,
  DiamondPlus,
  FolderKanban,
  GitPullRequestCreateArrow,
  LayoutGrid,
  Settings,
  Users,
} from "lucide-react"
import { ROUTES } from "@/constants/routes"

const items = [
  {
    label: "Панель управления",
    icon: LayoutGrid,
    link: ROUTES.HOME,
  },
  {
    label: "Проекты",
    icon: FolderKanban,
    link: ROUTES.PROJECTS,
  },
  {
    label: "Заявки",
    icon: GitPullRequestCreateArrow,
    link: ROUTES.LEADS,
  },
  {
    label: "Пользователи",
    icon: Users,
    link: ROUTES.USERS,
  },
  {
    label: "Интеграции",
    icon: DiamondPlus,
    link: "#",
  },
]

const footerItems = [
  {
    label: "Настройки",
    icon: Settings,
    link: ROUTES.HOME,
  },
  {
    label: "Помощь и поддержка",
    icon: CircleQuestionMark,
    link: ROUTES.PROJECTS,
  },
]

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader>
        <h1 className="text-xl font-bold italic">QLM</h1>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Основное</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton asChild>
                    <a href={item.link}>
                      <item.icon />
                      <span>{item.label}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {footerItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton asChild>
                    <a href={item.link}>
                      <item.icon />
                      <span>{item.label}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarFooter>
    </Sidebar>
  )
}
