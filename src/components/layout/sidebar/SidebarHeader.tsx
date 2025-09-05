
import { useState } from "react";
import { cn } from "@/lib/utils";
import { SidebarHeader } from "@/components/ui/sidebar";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SidebarHeaderProps {
  collapsed: boolean;
  toggleCollapsed: () => void;
}

export function AppSidebarHeader({ collapsed, toggleCollapsed }: SidebarHeaderProps) {
  return (
    <SidebarHeader className="py-6">
      <div className={cn("flex items-center", collapsed ? "justify-center" : "justify-between px-4")}>
        <Button 
          variant="ghost"
          size="icon"
          onClick={toggleCollapsed}
          className="h-8 w-8"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4 text-white" />
          ) : (
            <ChevronLeft className="h-4 w-4 text-white" />
          )}
        </Button>
      </div>
    </SidebarHeader>
  );
}
