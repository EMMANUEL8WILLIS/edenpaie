
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { Employee } from "../types";
import { fetchEmployeeByMatricule, deleteEmployee, updateEmployee } from "../services/EmployeesService";

export function useEmployeeDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showPrintDialog, setShowPrintDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (id) {
      loadEmployee(id);
    }
  }, [id]);

  const loadEmployee = async (matricule: string) => {
    try {
      setLoading(true);
      setError(null);
      
      console.log("Chargement de l'employé:", matricule);
      
      const result = await fetchEmployeeByMatricule(matricule);
      
      if (result.error) {
        console.error("Erreur lors du chargement:", result.error);
        setError(`Employé non trouvé (matricule: ${matricule})`);
        return;
      }

      if (result.data) {
        console.log("Employé récupéré:", result.data);
        setEmployee(result.data);
      } else {
        setError(`Employé non trouvé (matricule: ${matricule})`);
      }
      
    } catch (error) {
      console.error("Exception lors du chargement de l'employé:", error);
      setError(`Erreur lors du chargement de l'employé (matricule: ${matricule})`);
    } finally {
      setLoading(false);
    }
  };

  const handleEditEmployee = () => {
    setShowEditDialog(true);
  };

  const handleDeleteEmployee = async () => {
    if (!employee) return;
    
    setIsDeleting(true);
    try {
      const result = await deleteEmployee(employee.c_matric);
      
      if (result.error) {
        toast({
          title: "Erreur",
          description: `Erreur lors de la suppression: ${result.error}`,
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Succès",
        description: "L'employé a été supprimé avec succès",
      });
      navigate("/employees");
    } catch (error) {
      console.error("Erreur lors de la suppression:", error);
      toast({
        title: "Erreur",
        description: "Erreur lors de la suppression de l'employé",
        variant: "destructive",
      });
    } finally {
      setIsDeleting(false);
      setShowDeleteDialog(false);
    }
  };

  const handleSaveEmployee = async (updatedData: Partial<Employee>) => {
    if (!employee) return;
    
    setIsSaving(true);
    try {
      const result = await updateEmployee(employee.c_matric, updatedData);
      
      if (result.error) {
        toast({
          title: "Erreur",
          description: `Erreur lors de la modification: ${result.error}`,
          variant: "destructive",
        });
        return;
      }

      if (result.data) {
        setEmployee(result.data);
        toast({
          title: "Succès",
          description: "L'employé a été modifié avec succès",
        });
        setShowEditDialog(false);
      }
    } catch (error) {
      console.error("Erreur lors de la sauvegarde:", error);
      toast({
        title: "Erreur",
        description: "Erreur lors de la modification de l'employé",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return {
    employee,
    loading,
    error,
    showEditDialog,
    setShowEditDialog,
    showDeleteDialog,
    setShowDeleteDialog,
    showPrintDialog,
    setShowPrintDialog,
    isDeleting,
    isSaving,
    handleEditEmployee,
    handleDeleteEmployee,
    handleSaveEmployee,
    matricule: id
  };
}
