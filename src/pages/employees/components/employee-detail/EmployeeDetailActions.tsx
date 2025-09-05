
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Trash2 } from "lucide-react";

interface EmployeeDetailActionsProps {
  onDelete: () => void;
}

export function EmployeeDetailActions({ onDelete }: EmployeeDetailActionsProps) {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between">
      <Button 
        variant="outline" 
        onClick={() => navigate("/employees")}
        className="gap-2"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour à la liste
      </Button>
      
      <Button 
        variant="destructive" 
        onClick={onDelete}
        className="gap-2"
      >
        <Trash2 className="h-4 w-4" />
        Supprimer
      </Button>
    </div>
  );
}
