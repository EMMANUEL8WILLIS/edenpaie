
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Employee } from "../../types";
import { SimpleEmployeeForm } from "../SimpleEmployeeForm";
import { EmployeePrintFrame } from "./EmployeePrintFrame";

interface EmployeeDetailDialogsProps {
  employee: Employee;
  showEditDialog: boolean;
  setShowEditDialog: (show: boolean) => void;
  showDeleteDialog: boolean;
  setShowDeleteDialog: (show: boolean) => void;
  showPrintDialog: boolean;
  setShowPrintDialog: (show: boolean) => void;
  onSave: (data: Partial<Employee>) => void;
  onDelete: () => void;
  isSaving: boolean;
  isDeleting: boolean;
}

export function EmployeeDetailDialogs({
  employee,
  showEditDialog,
  setShowEditDialog,
  showDeleteDialog,
  setShowDeleteDialog,
  showPrintDialog,
  setShowPrintDialog,
  onSave,
  onDelete,
  isSaving,
  isDeleting
}: EmployeeDetailDialogsProps) {
  return (
    <>
      {/* Dialog de modification */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Modifier l'Employé - {employee.c_matric}</DialogTitle>
          </DialogHeader>
          <SimpleEmployeeForm
            employee={employee}
            onSubmit={onSave}
            onCancel={() => setShowEditDialog(false)}
            isLoading={isSaving}
          />
        </DialogContent>
      </Dialog>

      {/* Dialog de suppression */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmer la suppression</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p>
              Êtes-vous sûr de vouloir supprimer l'employé <strong>{employee.c_nom} {employee.c_prenom}</strong> 
              (matricule: <strong>{employee.c_matric}</strong>) ?
            </p>
            <p className="text-sm text-muted-foreground">
              Cette action est irréversible.
            </p>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
                Annuler
              </Button>
              <Button 
                variant="destructive" 
                onClick={onDelete}
                disabled={isDeleting}
              >
                {isDeleting ? "Suppression..." : "Supprimer"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog d'impression */}
      <EmployeePrintFrame 
        employee={employee} 
        isOpen={showPrintDialog} 
        onClose={() => setShowPrintDialog(false)} 
      />
    </>
  );
}
