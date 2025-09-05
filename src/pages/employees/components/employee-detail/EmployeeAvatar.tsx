
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Employee, adaptEmployee } from "../../types";

interface EmployeeAvatarProps {
  employee: Employee;
  size?: "sm" | "md" | "lg" | "xl";
}

export function EmployeeAvatar({ employee, size = "lg" }: EmployeeAvatarProps) {
  const adaptedEmployee = adaptEmployee(employee);
  
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-12 w-12",
    lg: "h-20 w-20",
    xl: "h-32 w-32"
  };

  const textSizeClasses = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-lg",
    xl: "text-2xl"
  };

  // Générer les initiales
  const initials = `${adaptedEmployee.prenom.charAt(0)}${adaptedEmployee.nom.charAt(0)}`.toUpperCase();
  
  // Photo par défaut ou URL de la photo si elle existe
  const photoUrl = employee.c_photo || null;

  return (
    <Avatar className={sizeClasses[size]}>
      {photoUrl && (
        <AvatarImage 
          src={photoUrl} 
          alt={`Photo de ${adaptedEmployee.prenom} ${adaptedEmployee.nom}`}
        />
      )}
      <AvatarFallback className={`${textSizeClasses[size]} font-semibold bg-primary/10 text-primary`}>
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}
