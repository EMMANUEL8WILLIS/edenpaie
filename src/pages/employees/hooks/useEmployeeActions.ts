
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { addEmployee, updateEmployee, deleteEmployee } from "../services/EmployeesService";
import { Employee } from "../types";

export function useEmployeeActions() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);

  const handleViewEmployee = (matricule: string) => {
    console.log("Navigation vers le détail de l'employé:", matricule);
    navigate(`/employees/${matricule}`);
  };

  const handleEditEmployee = (matricule: string, employees: Employee[]) => {
    console.log("Édition de l'employé:", matricule);
    const employee = employees.find(emp => emp.c_matric === matricule);
    if (!employee) {
      console.warn("Employé non trouvé:", matricule);
      toast({
        title: "Erreur",
        description: "Employé non trouvé",
        variant: "destructive",
      });
    }
    return employee || null;
  };

  const handleDeleteEmployee = async (matricule: string, onSuccess?: () => void) => {
    if (confirm(`Êtes-vous sûr de vouloir supprimer l'employé ${matricule} ?`)) {
      try {
        console.log("Suppression de l'employé:", matricule);
        
        const { error } = await deleteEmployee(matricule);

        if (error) {
          console.error("Erreur lors de la suppression:", error);
          toast({
            title: "Erreur",
            description: `Impossible de supprimer l'employé: ${error}`,
            variant: "destructive",
          });
          return;
        }

        if (onSuccess) {
          onSuccess();
        }
        
        toast({
          title: "Succès",
          description: "L'employé a été supprimé avec succès",
        });
      } catch (error) {
        console.error("Exception lors de la suppression:", error);
        toast({
          title: "Erreur",
          description: "Une erreur inattendue s'est produite lors de la suppression",
          variant: "destructive",
        });
      }
    }
  };

  const handleSubmitEmployee = async (data: any, editingEmployee: Employee | null, onSuccess: () => void) => {
    setIsSaving(true);
    
    try {
      if (editingEmployee) {
        console.log("Modification de l'employé:", editingEmployee.c_matric, data);
        
        const { error } = await updateEmployee(editingEmployee.c_matric, data);

        if (error) {
          console.error("Erreur lors de la modification:", error);
          toast({
            title: "Erreur",
            description: `Impossible de modifier l'employé: ${error}`,
            variant: "destructive",
          });
          return;
        }

        toast({
          title: "Succès",
          description: "L'employé a été modifié avec succès",
        });
      } else {
        console.log("Ajout d'un nouvel employé:", data);
        
        const { error } = await addEmployee(data);

        if (error) {
          console.error("Erreur lors de l'ajout:", error);
          toast({
            title: "Erreur",
            description: `Impossible d'ajouter l'employé: ${error}`,
            variant: "destructive",
          });
          return;
        }

        toast({
          title: "Succès",
          description: "L'employé a été ajouté avec succès",
        });
      }
      
      onSuccess();
    } catch (error) {
      console.error("Exception lors de la sauvegarde:", error);
      toast({
        title: "Erreur",
        description: "Une erreur inattendue s'est produite lors de la sauvegarde",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return {
    isSaving,
    handleViewEmployee,
    handleEditEmployee,
    handleDeleteEmployee,
    handleSubmitEmployee
  };
}
