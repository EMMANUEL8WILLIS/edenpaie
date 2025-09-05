
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { LucideIcon } from "lucide-react";

interface SidebarNavItemProps {
  path: string;
  icon: LucideIcon;
  label: string;
}

export function SidebarNavItem({ path, icon: Icon, label }: SidebarNavItemProps) {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild>
        <NavLink 
          to={path} 
          className={({ isActive }) => cn(
            "flex items-center gap-2",
            isActive ? "text-sidebar-primary font-medium" : "text-sidebar-foreground"
          )}
        >
          <Icon className="h-5 w-5" />
          <span>{label}</span>
        </NavLink>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}
