
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/components/ui/use-toast";
import { addEmployee } from "../../services/EmployeesService";
import { Employee, EmployeeFormData } from "../../types";
import { employeeSchema, EmployeeSchemaType } from "./EmployeeFormSchema";

interface UseEmployeeFormProps {
  employeeToEdit?: Employee;
  onEmployeeAdded: (employee: Employee) => void;
  onOpenChange: (open: boolean) => void;
}

export function useEmployeeForm({ employeeToEdit, onEmployeeAdded, onOpenChange }: UseEmployeeFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<EmployeeSchemaType>({
    resolver: zodResolver(employeeSchema),
    defaultValues: employeeToEdit ? {
      c_matric: employeeToEdit.c_matric,
      c_nom: employeeToEdit.c_nom,
      c_prenom: employeeToEdit.c_prenom || "",
      c_emploi: employeeToEdit.c_emploi || "",
      c_categorie: employeeToEdit.c_categorie || "",
      c_echelon: employeeToEdit.c_echelon || "",
      c_departement: employeeToEdit.c_departement || "",
      d_naiss: employeeToEdit.d_naiss ? new Date(employeeToEdit.d_naiss).toISOString().split('T')[0] : "",
      c_adresse_emp: employeeToEdit.c_adresse_emp || "",
      c_ville_emp: employeeToEdit.c_ville_emp || "",
      c_cp_emp: employeeToEdit.c_cp_emp || "",
      c_tel: employeeToEdit.c_tel || "",
      l_mail: employeeToEdit.l_mail || "",
      c_sitfam: employeeToEdit.c_sitfam || "",
      d_entree_ctr: employeeToEdit.d_entree_ctr ? new Date(employeeToEdit.d_entree_ctr).toISOString().split('T')[0] : "",
      m_salbas: employeeToEdit.m_salbas || undefined,
      b_actif: employeeToEdit.b_actif
    } : {
      c_matric: "",
      c_nom: "",
      c_prenom: "",
      c_emploi: "",
      c_categorie: "",
      c_echelon: "",
      c_departement: "",
      d_naiss: "",
      c_adresse_emp: "",
      c_ville_emp: "",
      c_cp_emp: "",
      c_tel: "",
      l_mail: "",
      c_sitfam: "",
      d_entree_ctr: "",
      m_salbas: undefined,
      b_actif: true
    }
  });

  const onSubmit = async (data: EmployeeSchemaType) => {
    setIsSubmitting(true);
    try {
      const employeeData: EmployeeFormData = {
        c_matric: data.c_matric,
        c_nom: data.c_nom,
        c_prenom: data.c_prenom || "",
        c_emploi: data.c_emploi || "",
        c_categorie: data.c_categorie || "",
        c_echelon: data.c_echelon,
        c_departement: data.c_departement || "",
        d_naiss: data.d_naiss || null,
        c_adresse_emp: data.c_adresse_emp,
        c_ville_emp: data.c_ville_emp,
        c_cp_emp: data.c_cp_emp,
        c_tel: data.c_tel,
        l_mail: data.l_mail,
        c_sitfam: data.c_sitfam,
        d_entree_ctr: data.d_entree_ctr || "",
        c_email: data.l_mail,
        c_telephone: data.c_tel,
        d_naissance: data.d_naiss,
        m_salbas: data.m_salbas || 0,
        c_situation_fam: data.c_sitfam,
        n_enfants: 0,
        b_actif: data.b_actif
      };
      
      const { data: newEmployee, error } = await addEmployee(employeeData);
      
      if (error) {
        throw new Error(error);
      }

      if (newEmployee) {
        onEmployeeAdded(newEmployee);
        toast({
          title: "Succès",
          description: "L'employé a été ajouté avec succès",
        });
        form.reset();
        onOpenChange(false);
      }
    } catch (error: any) {
      console.error("Erreur lors de l'ajout de l'employé:", error);
      toast({
        title: "Erreur",
        description: `Impossible d'ajouter l'employé: ${error.message}`,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    form,
    isSubmitting,
    onSubmit
  };
}
