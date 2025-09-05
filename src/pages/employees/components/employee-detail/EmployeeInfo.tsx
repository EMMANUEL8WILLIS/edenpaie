
import { User, Phone, Mail, Briefcase, Building, Calendar, CreditCard } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Employee, adaptEmployee } from "../../types";

interface EmployeeInfoProps {
  employee: Employee;
}

export function EmployeeInfo({ employee }: EmployeeInfoProps) {
  // Convertir l'employé au format adapté pour l'affichage
  const adaptedEmployee = adaptEmployee(employee);
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Informations personnelles</h3>
        
        <div className="grid grid-cols-1 gap-3">
          <div className="flex items-center gap-2">
            <User className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Nom complet</p>
              <p className="font-medium">{adaptedEmployee.nom} {adaptedEmployee.prenom}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Phone className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Téléphone</p>
              <p className="font-medium">{employee.c_telephone || employee.c_tel || "+221 70 000 00 00"}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{employee.c_email || employee.l_mail || `${adaptedEmployee.prenom.toLowerCase()}.${adaptedEmployee.nom.toLowerCase()}@entreprise.com`}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Informations professionnelles</h3>
        
        <div className="grid grid-cols-1 gap-3">
          <div className="flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Fonction</p>
              <p className="font-medium">{adaptedEmployee.fonction}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Building className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Département</p>
              <p className="font-medium">{adaptedEmployee.departement}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Date d'embauche</p>
              <p className="font-medium">
                {adaptedEmployee.dateEmbauche 
                  ? format(new Date(adaptedEmployee.dateEmbauche), 'dd MMMM yyyy', { locale: fr })
                  : "-"}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Salaire</p>
              <p className="font-medium">{adaptedEmployee.salaire.toLocaleString('fr-FR')} F CFA</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
