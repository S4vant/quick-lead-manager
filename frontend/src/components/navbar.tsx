"use client"

import {
  FolderKanban,
  GitPullRequestArrow,
  Home,
  UserCircle,
} from "lucide-react"
import Link from "next/link"
import { ROUTES } from "@/constants/routes"
import { usePathname } from "next/navigation"

const items = [
  {
    label: "Главная",
    icon: Home,
    link: ROUTES.HOME,
  },
  {
    label: "Проекты",
    icon: FolderKanban,
    link: ROUTES.PROJECTS,
  },
  {
    label: "Профиль",
    icon: UserCircle,
    link: ROUTES.PROFILE,
  },
]

export function Navbar() {
  const pathname = usePathname()

  return (
    <div className="fixed bottom-0 left-0 flex w-full justify-between bg-background">
      {items.map(({ label, link, icon: Icon }) => (
        <Link
          href={link}
          key={label}
          className={`w-full text-center flex flex-col gap-1 py-2 ${pathname === link && "text-primary"}`}
        >
          <Icon className="w-full" size={20} />
          <p className="text-sm">{label}</p>
        </Link>
      ))}
    </div>
  )
}
