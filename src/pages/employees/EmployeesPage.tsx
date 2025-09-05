
import { useState } from "react";
import { EmployeeSmartGrid } from "./components/smart-grid/EmployeeSmartGrid";
import { EmployeesPageHeader } from "./components/EmployeesPageHeader";
import { EmployeesDebugInfo } from "./components/EmployeesDebugInfo";
import { EmployeesLoadingState } from "./components/EmployeesLoadingState";
import { EmployeeFormDialogs } from "./components/EmployeeFormDialogs";
import { useEmployeeData } from "./hooks/useEmployeeData";
import { useEmployeeActions } from "./hooks/useEmployeeActions";
import { Employee } from "./types";

export default function EmployeesPage() {
  const { employees, isLoading, loadEmployees } = useEmployeeData();
  const { isSaving, handleViewEmployee, handleEditEmployee, handleDeleteEmployee, handleSubmitEmployee } = useEmployeeActions();
  
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

  const handleEditEmployeeClick = (matricule: string) => {
    const employee = handleEditEmployee(matricule, employees);
    if (employee) {
      setEditingEmployee(employee);
    }
  };

  const handleDeleteEmployeeClick = async (matricule: string) => {
    await handleDeleteEmployee(matricule, loadEmployees);
  };

  const handleSubmitEmployeeForm = async (data: any) => {
    await handleSubmitEmployee(data, editingEmployee, () => {
      setIsAddDialogOpen(false);
      setEditingEmployee(null);
      loadEmployees();
    });
  };

  const handleCancelForm = () => {
    setIsAddDialogOpen(false);
    setEditingEmployee(null);
  };

  if (isLoading) {
    return <EmployeesLoadingState />;
  }

  return (
    <div className="flex flex-col space-y-6">
      <EmployeesPageHeader onAddEmployee={() => setIsAddDialogOpen(true)} />

      <EmployeesDebugInfo 
        showDebug={employees.length === 0 && !isLoading}
        onReload={loadEmployees}
      />

      <EmployeeSmartGrid
        employees={employees}
        onViewEmployee={handleViewEmployee}
        onEditEmployee={handleEditEmployeeClick}
        onDeleteEmployee={handleDeleteEmployeeClick}
      />

      <EmployeeFormDialogs
        isAddDialogOpen={isAddDialogOpen}
        editingEmployee={editingEmployee}
        isSaving={isSaving}
        onAddDialogChange={setIsAddDialogOpen}
        onEditDialogChange={setEditingEmployee}
        onSubmit={handleSubmitEmployeeForm}
        onCancel={handleCancelForm}
      />
    </div>
  );
}
