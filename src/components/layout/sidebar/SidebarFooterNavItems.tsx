
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Database, Settings } from "lucide-react";

export function SidebarFooterNavItems() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton asChild>
          <NavLink
            to="/database"
            className={({ isActive }) => cn(
              "flex items-center gap-2",
              isActive ? "text-sidebar-primary font-medium" : "text-sidebar-foreground"
            )}
          >
            <Database className="h-5 w-5" />
            <span>Base de données</span>
          </NavLink>
        </SidebarMenuButton>
      </SidebarMenuItem>
      <SidebarMenuItem>
        <SidebarMenuButton asChild>
          <NavLink
            to="/settings"
            className={({ isActive }) => cn(
              "flex items-center gap-2",
              isActive ? "text-sidebar-primary font-medium" : "text-sidebar-foreground"
            )}
          >
            <Settings className="h-5 w-5" />
            <span>Paramètres</span>
          </NavLink>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
