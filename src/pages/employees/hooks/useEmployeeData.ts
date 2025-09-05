
import { useEffect, useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import { fetchEmployees } from "../services/EmployeesService";
import { Employee } from "../types";

export function useEmployeeData() {
  const { toast } = useToast();
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadEmployees = async () => {
    try {
      setIsLoading(true);
      console.log("🔍 Début du chargement des employés...");
      
      const { data, error } = await fetchEmployees();

      if (error) {
        console.error("❌ Erreur lors du chargement des employés:", error);
        toast({
          title: "Erreur",
          description: `Impossible de charger les employés: ${error}`,
          variant: "destructive",
        });
        return;
      }

      console.log("✅ Employés chargés:", data?.length || 0, "employés");
      console.log("📊 Données reçues:", data);
      
      setEmployees(data || []);
      
      if (data && data.length > 0) {
        console.log("👥 Premier employé:", data[0]);
      } else {
        console.log("⚠️ Aucun employé trouvé dans la base de données");
      }
      
    } catch (error) {
      console.error("💥 Exception lors du chargement des employés:", error);
      toast({
        title: "Erreur",
        description: "Une erreur inattendue s'est produite lors du chargement des employés",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  return {
    employees,
    isLoading,
    loadEmployees
  };
}
