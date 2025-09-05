
import { useState } from "react";
import { EmployeeDialog } from "./EmployeeDialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useEmployees } from "../context/EmployeesContext";
import { Employee } from "../types";

export function EmployeeHeader() {
  const [open, setOpen] = useState(false);
  const { refreshEmployees } = useEmployees();
  
  return (
    <div className="flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Employés</h1>
        <p className="text-gray-500 mt-1">Gérez vos employés et leurs informations de paie</p>
      </div>
      <EmployeeDialog 
        isOpen={open} 
        onOpenChange={setOpen} 
        onEmployeeAdded={(employee: Employee) => {
          // Fonction appelée quand un employé est ajouté
          refreshEmployees();
        }} 
      />
      <Button onClick={() => setOpen(true)}>
        <Plus className="mr-2 h-4 w-4" />
        Nouvel employé
      </Button>
    </div>
  );
}
