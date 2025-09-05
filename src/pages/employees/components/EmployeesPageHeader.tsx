
import { Button } from "@/components/ui/button";
import { UserPlus } from "lucide-react";

interface EmployeesPageHeaderProps {
  onAddEmployee: () => void;
}

export function EmployeesPageHeader({ onAddEmployee }: EmployeesPageHeaderProps) {
  return (
    <div className="flex justify-between items-center">
      <h1 className="text-2xl font-bold">Gestion des Employés</h1>
      <Button onClick={onAddEmployee} className="gap-2">
        <UserPlus className="h-4 w-4" />
        Nouvel Employé
      </Button>
    </div>
  );
}
