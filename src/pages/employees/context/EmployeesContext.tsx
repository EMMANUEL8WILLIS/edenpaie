
import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { Employee, EmployeeFormData } from "../types";
import { 
  fetchEmployees,
  addEmployee as addEmployeeService,
  updateEmployee as updateEmployeeService,
  deactivateEmployee as deactivateEmployeeService
} from "../services/EmployeesService";
import { useToast } from "@/components/ui/use-toast";

type EmployeesContextType = {
  employees: Employee[];
  filteredEmployees: Employee[];
  searchTerm: string;
  isLoading: boolean;
  error: string | null;
  selectedEmployee: Employee | null;
  setSearchTerm: (term: string) => void;
  setSelectedEmployee: (employee: Employee | null) => void;
  addEmployee: (employee: EmployeeFormData) => Promise<Employee | null>;
  updateEmployee: (matricule: string, employee: Partial<EmployeeFormData>) => Promise<Employee | null>;
  deactivateEmployee: (matricule: string) => Promise<Employee | null>;
  refreshEmployees: () => Promise<void>;
};

const EmployeesContext = createContext<EmployeesContextType | undefined>(undefined);

export function EmployeesProvider({ children }: { children: ReactNode }) {
  const [employeesState, setEmployeesState] = useState<Employee[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const { toast } = useToast();

  // Load employees on component mount
  useEffect(() => {
    const loadEmployees = async () => {
      await refreshEmployees();
    };

    loadEmployees();
  }, []);

  // Filter employees based on search term
  const filteredEmployees = employeesState.filter(
    (employee) =>
      employee.c_nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (employee.c_prenom && employee.c_prenom.toLowerCase().includes(searchTerm.toLowerCase())) ||
      employee.c_matric.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Refresh employees list
  const refreshEmployees = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await fetchEmployees();
      
      if (error) {
        throw new Error(error);
      }

      if (data) {
        setEmployeesState(data);
      }
    } catch (error: any) {
      console.error("Erreur lors du chargement des employés:", error);
      setError(error.message);
      toast({
        title: "Erreur",
        description: `Impossible de charger les employés: ${error.message}`,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Add a new employee
  const addEmployee = async (employee: EmployeeFormData): Promise<Employee | null> => {
    try {
      const { data, error } = await addEmployeeService(employee);
      
      if (error) {
        throw new Error(error);
      }

      if (data) {
        setEmployeesState((prev) => [...prev, data]);
        toast({
          title: "Succès",
          description: "L'employé a été ajouté avec succès",
        });
        return data;
      }
      return null;
    } catch (error: any) {
      console.error("Erreur lors de l'ajout de l'employé:", error);
      toast({
        title: "Erreur",
        description: `Impossible d'ajouter l'employé: ${error.message}`,
        variant: "destructive",
      });
      return null;
    }
  };

  // Update an existing employee
  const updateEmployee = async (matricule: string, employee: Partial<EmployeeFormData>): Promise<Employee | null> => {
    try {
      const { data, error } = await updateEmployeeService(matricule, employee);
      
      if (error) {
        throw new Error(error);
      }

      if (data) {
        setEmployeesState((prev) =>
          prev.map((item) => (item.c_matric === matricule ? data : item))
        );
        toast({
          title: "Succès",
          description: "L'employé a été mis à jour avec succès",
        });
        return data;
      }
      return null;
    } catch (error: any) {
      console.error("Erreur lors de la mise à jour de l'employé:", error);
      toast({
        title: "Erreur",
        description: `Impossible de mettre à jour l'employé: ${error.message}`,
        variant: "destructive",
      });
      return null;
    }
  };

  // Deactivate an employee
  const deactivateEmployee = async (matricule: string): Promise<Employee | null> => {
    try {
      const { data, error } = await deactivateEmployeeService(matricule);
      
      if (error) {
        throw new Error(error);
      }

      if (data) {
        setEmployeesState((prev) =>
          prev.map((item) => (item.c_matric === matricule ? { ...item, b_actif: false } : item))
        );
        toast({
          title: "Succès",
          description: "L'employé a été désactivé avec succès",
        });
        return data;
      }
      return null;
    } catch (error: any) {
      console.error("Erreur lors de la désactivation de l'employé:", error);
      toast({
        title: "Erreur",
        description: `Impossible de désactiver l'employé: ${error.message}`,
        variant: "destructive",
      });
      return null;
    }
  };

  return (
    <EmployeesContext.Provider
      value={{
        employees: employeesState,
        filteredEmployees,
        searchTerm,
        isLoading,
        error,
        selectedEmployee,
        setSearchTerm,
        setSelectedEmployee,
        addEmployee,
        updateEmployee,
        deactivateEmployee,
        refreshEmployees,
      }}
    >
      {children}
    </EmployeesContext.Provider>
  );
}

export function useEmployees() {
  const context = useContext(EmployeesContext);
  if (context === undefined) {
    throw new Error("useEmployees must be used within an EmployeesProvider");
  }
  return context;
}
