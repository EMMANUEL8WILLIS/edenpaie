
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { SimpleEmployeeForm } from "./SimpleEmployeeForm";
import { Employee } from "../types";

interface EmployeeFormDialogsProps {
  isAddDialogOpen: boolean;
  editingEmployee: Employee | null;
  isSaving: boolean;
  onAddDialogChange: (open: boolean) => void;
  onEditDialogChange: (employee: Employee | null) => void;
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
}

export function EmployeeFormDialogs({
  isAddDialogOpen,
  editingEmployee,
  isSaving,
  onAddDialogChange,
  onEditDialogChange,
  onSubmit,
  onCancel
}: EmployeeFormDialogsProps) {
  return (
    <>
      {/* Dialog pour ajouter un employé */}
      <Dialog open={isAddDialogOpen} onOpenChange={onAddDialogChange}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Nouvel Employé</DialogTitle>
          </DialogHeader>
          <SimpleEmployeeForm
            onSubmit={onSubmit}
            onCancel={onCancel}
            isLoading={isSaving}
          />
        </DialogContent>
      </Dialog>

      {/* Dialog pour modifier un employé */}
      <Dialog open={!!editingEmployee} onOpenChange={() => onEditDialogChange(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Modifier l'Employé</DialogTitle>
          </DialogHeader>
          {editingEmployee && (
            <SimpleEmployeeForm
              employee={editingEmployee}
              onSubmit={onSubmit}
              onCancel={onCancel}
              isLoading={isSaving}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
