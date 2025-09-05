
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Edit, Trash2, Plus } from 'lucide-react';
import { format } from 'date-fns';
import { ElementPaieEmploye } from '@/types/supabase';

interface EmployeePayItemsTableProps {
  isLoading: boolean;
  elementsEmploye: ElementPaieEmploye[];
  onEdit: (element: ElementPaieEmploye) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
  editingId: string | null;
  isAdding: boolean;
}

export function EmployeePayItemsTable({
  isLoading,
  elementsEmploye,
  onEdit,
  onDelete,
  onAdd,
  editingId,
  isAdding
}: EmployeePayItemsTableProps) {
  if (isLoading) {
    return (
      <div className="flex justify-center p-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Code</TableHead>
            <TableHead>Libellé</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Montant</TableHead>
            <TableHead>Récurrence</TableHead>
            <TableHead>Validité</TableHead>
            <TableHead>Actif</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {elementsEmploye.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="text-center py-4">
                Aucun élément de paie enregistré pour cet employé
              </TableCell>
            </TableRow>
          ) : (
            elementsEmploye.map(element => (
              <TableRow key={element.id}>
                <TableCell>{element.code}</TableCell>
                <TableCell>{element.libelle}</TableCell>
                <TableCell>{element.type}</TableCell>
                <TableCell>{element.montant.toLocaleString('fr-FR')} F CFA</TableCell>
                <TableCell>{element.recurrence}</TableCell>
                <TableCell>
                  {format(new Date(element.debut_validite), 'dd/MM/yyyy')}
                  {element.fin_validite && ` → ${format(new Date(element.fin_validite), 'dd/MM/yyyy')}`}
                </TableCell>
                <TableCell>{element.actif ? 'Oui' : 'Non'}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button 
                      variant="outline" 
                      size="icon" 
                      onClick={() => onEdit(element)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="icon" 
                      onClick={() => onDelete(element.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
      
      <div className="mt-4">
        <Button onClick={onAdd} disabled={isAdding || editingId !== null}>
          <Plus className="mr-2 h-4 w-4" />
          Ajouter un élément
        </Button>
      </div>
    </>
  );
}
