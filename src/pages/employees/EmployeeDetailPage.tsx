
import { EmployeeHeader } from "./components/employee-detail/EmployeeHeader";
import { EmployeeInfo } from "./components/employee-detail/EmployeeInfo";
import { EmployeeTabs } from "./components/employee-detail/EmployeeTabs";
import { EmployeeNotFound } from "./components/employee-detail/EmployeeNotFound";
import { EmployeeDetailActions } from "./components/employee-detail/EmployeeDetailActions";
import { EmployeeDetailDialogs } from "./components/employee-detail/EmployeeDetailDialogs";
import { EmployeeDetailLoading } from "./components/employee-detail/EmployeeDetailLoading";
import { useEmployeeDetail } from "./hooks/useEmployeeDetail";

export default function EmployeeDetailPage() {
  const {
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
    matricule
  } = useEmployeeDetail();

  if (loading) {
    return <EmployeeDetailLoading />;
  }

  if (error || !employee) {
    return <EmployeeNotFound matricule={matricule} error={error} />;
  }

  return (
    <div className="space-y-6">
      {/* Header avec navigation */}
      <EmployeeDetailActions onDelete={() => setShowDeleteDialog(true)} />

      {/* En-tête de l'employé */}
      <EmployeeHeader 
        employee={employee}
        onEdit={handleEditEmployee}
        onPrint={() => setShowPrintDialog(true)}
      />

      {/* Informations principales */}
      <EmployeeInfo employee={employee} />

      {/* Onglets pour les détails */}
      <EmployeeTabs employee={employee} />

      {/* Dialogs */}
      <EmployeeDetailDialogs
        employee={employee}
        showEditDialog={showEditDialog}
        setShowEditDialog={setShowEditDialog}
        showDeleteDialog={showDeleteDialog}
        setShowDeleteDialog={setShowDeleteDialog}
        showPrintDialog={showPrintDialog}
        setShowPrintDialog={setShowPrintDialog}
        onSave={handleSaveEmployee}
        onDelete={handleDeleteEmployee}
        isSaving={isSaving}
        isDeleting={isDeleting}
      />
    </div>
  );
}
