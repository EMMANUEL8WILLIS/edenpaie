
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Edit, Printer, User, Building, CreditCard } from "lucide-react";
import { Employee, adaptEmployee } from "../../types";
import { EmployeeAvatar } from "./EmployeeAvatar";

interface EmployeeHeaderProps {
  employee: Employee;
  onEdit: () => void;
  onPrint: () => void;
}

export function EmployeeHeader({ employee, onEdit, onPrint }: EmployeeHeaderProps) {
  const adaptedEmployee = adaptEmployee(employee);
  
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start gap-6">
          {/* Photo de l'employé */}
          <div className="flex-shrink-0">
            <EmployeeAvatar employee={employee} size="xl" />
          </div>
          
          {/* Informations principales */}
          <div className="flex-1 space-y-3">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {adaptedEmployee.prenom} {adaptedEmployee.nom}
              </h1>
              <p className="text-lg text-muted-foreground">
                Matricule: {adaptedEmployee.matricule}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">{adaptedEmployee.fonction}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <Building className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">{adaptedEmployee.departement}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">
                  {adaptedEmployee.salaire.toLocaleString('fr-FR')} F CFA
                </span>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                adaptedEmployee.statut === "actif" 
                  ? "bg-green-100 text-green-800" 
                  : "bg-red-100 text-red-800"
              }`}>
                {adaptedEmployee.statut === "actif" ? "Actif" : "Inactif"}
              </div>
            </div>
          </div>
          
          {/* Boutons d'action */}
          <div className="flex gap-2">
            <Button variant="outline" onClick={onPrint} className="gap-2">
              <Printer className="h-4 w-4" />
              Imprimer
            </Button>
            <Button onClick={onEdit} className="gap-2">
              <Edit className="h-4 w-4" />
              Modifier
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
