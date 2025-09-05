
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

interface EmployeeNotFoundProps {
  matricule?: string;
  error?: string | null;
}

export function EmployeeNotFound({ matricule, error }: EmployeeNotFoundProps) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <h1 className="text-2xl font-bold mb-4">Employé non trouvé</h1>
      <p className="text-muted-foreground mb-6">
        {error || `L'employé avec le matricule "${matricule}" n'existe pas ou a été supprimé.`}
      </p>
      <Button onClick={() => navigate("/employes")}>
        <ArrowLeft className="mr-2 h-4 w-4" />
        Retour à la liste des employés
      </Button>
    </div>
  );
}
