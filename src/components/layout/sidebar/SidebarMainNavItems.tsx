
import {
  LayoutDashboard,
  Users,
  Settings,
  FileText,
  Calculator,
  UserCog,
  Coins,
  Database,
} from "lucide-react"
import * as React from "react"
import { LucideIcon } from "lucide-react"
import { Link, useLocation } from "react-router-dom"
import { cn } from "@/lib/utils"
import { MainNavItem } from "@/types"
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar"

const mainNavItems: MainNavItem[] = [
  {
    title: "Tableau de bord",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Employés",
    url: "/employees",
    icon: Users,
  },
  {
    title: "Bulletins de paie",
    url: "/bulletins",
    icon: FileText,
  },
  {
    title: "Plans de paie",
    url: "/plans",
    icon: Database,
  },
  {
    title: "Profils",
    url: "/profils",
    icon: UserCog,
  },
  {
    title: "Rubriques",
    url: "/rubriques",
    icon: Calculator,
  },
  {
    title: "Variables",
    url: "/variables",
    icon: Coins,
  },
  {
    title: "Paramètres",
    url: "/settings",
    icon: Settings,
  },
]

export function SidebarMainNavItems() {
  const location = useLocation()
  const pathname = location.pathname

  return (
    <SidebarMenu>
      {mainNavItems.map((item) => (
        <SidebarMenuItem key={item.title}>
          <SidebarMenuButton asChild isActive={pathname === item.url}>
            <Link to={item.url} className="flex items-center gap-2">
              <item.icon className="h-4 w-4" />
              <span>{item.title}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  )
}
