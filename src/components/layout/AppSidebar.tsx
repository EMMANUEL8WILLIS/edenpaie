
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import { AppSidebarHeader } from "./sidebar/SidebarHeader";
import { SidebarMainNavItems } from "./sidebar/SidebarMainNavItems";
import { SidebarDocumentNavItems } from "./sidebar/SidebarDocumentNavItems";
import { SidebarFooterNavItems } from "./sidebar/SidebarFooterNavItems";

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false);

  const toggleCollapsed = () => setCollapsed(!collapsed);

  return (
    <Sidebar 
      collapsible={collapsed ? "icon" : "none"}
      className="border-r border-border"
    >
      <AppSidebarHeader 
        collapsed={collapsed} 
        toggleCollapsed={toggleCollapsed} 
      />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMainNavItems />
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarDocumentNavItems />
      </SidebarContent>
      <SidebarFooter>
        <div className="px-3 py-2">
          <SidebarFooterNavItems />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
