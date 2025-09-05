
import {
  Card, CardContent, CardDescription, CardHeader, CardTitle
} from '@/components/ui/card';
import { useEmployeePayItemsForm } from './employee-pay-items/useEmployeePayItemsForm';
import { EmployeePayItemsTable } from './employee-pay-items/EmployeePayItemsTable';
import { EmployeePayItemForm } from './employee-pay-items/EmployeePayItemForm';

interface EmployeePayItemsFormProps {
  employeId: string;
  employeName: string;
}

export function EmployeePayItemsForm({ employeId, employeName }: EmployeePayItemsFormProps) {
  const {
    elementsEmploye,
    rubriques,
    isLoading,
    isLoadingRubriques,
    editingId,
    isAdding,
    register,
    handleSubmit,
    errors,
    watch,
    setValue,
    startEditing,
    startAdding,
    cancelEditing,
    handleRubriqueChange,
    onSubmit,
    deleteElement
  } = useEmployeePayItemsForm(employeId);
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Éléments de paie - {employeName}</CardTitle>
        <CardDescription>
          Gérez les primes, indemnités et autres éléments de paie spécifiques à cet employé
        </CardDescription>
      </CardHeader>
      <CardContent>
        <EmployeePayItemsTable
          isLoading={isLoading}
          elementsEmploye={elementsEmploye}
          onEdit={startEditing}
          onDelete={deleteElement}
          onAdd={startAdding}
          editingId={editingId}
          isAdding={isAdding}
        />
        
        {(isAdding || editingId) && (
          <EmployeePayItemForm
            isAdding={isAdding}
            rubriques={rubriques}
            isLoadingRubriques={isLoadingRubriques}
            register={register}
            errors={errors}
            watch={watch}
            setValue={setValue}
            onCancel={cancelEditing}
            // Use handleSubmit to wrap onSubmit correctly
            onSubmit={handleSubmit(onSubmit)}
            handleRubriqueChange={handleRubriqueChange}
          />
        )}
      </CardContent>
    </Card>
  );
}
