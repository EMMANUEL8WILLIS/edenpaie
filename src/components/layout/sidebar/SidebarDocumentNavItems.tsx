
import { SidebarNavItem } from "./SidebarNavItem";
import { SidebarNavGroup } from "./SidebarNavGroup";
import { FileText, BookOpen } from "lucide-react";

export function SidebarDocumentNavItems() {
  return (
    <SidebarNavGroup label="Documents">
      <SidebarNavItem path="/bulletins" icon={FileText} label="Bulletins de paie" />
      <SidebarNavItem path="/grand-livre" icon={BookOpen} label="Grand Livre" />
      <SidebarNavItem path="/journal" icon={BookOpen} label="Journal de paie" />
    </SidebarNavGroup>
  );
}
