
import { ElementPaieEmploye } from '@/types/supabase';
import { useElementsPaie } from './hooks/useElementsPaie';
import { useRubriques, RubriqueWithModeSaisie } from './hooks/useRubriques';
import { useElementForm } from './hooks/useElementForm';
import { useElementOperations } from './hooks/useElementOperations';

export function useEmployeePayItemsForm(employeId: string) {
  const { elementsEmploye, isLoading, fetchElementsPaie } = useElementsPaie(employeId);
  const { rubriques, isLoadingRubriques } = useRubriques();
  const { 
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
    handleRubriqueChange 
  } = useElementForm();
  
  const { saveElement, deleteElement } = useElementOperations(employeId, () => {
    fetchElementsPaie();
    cancelEditing();
  });

  const onSubmit = (data: ElementPaieEmploye) => {
    saveElement(data, isAdding, editingId);
  };

  const handleRubriqueSelection = (codeValue: string) => {
    console.log('Rubrique selected:', codeValue);
    handleRubriqueChange(rubriques, codeValue);
  };

  return {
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
    startAdding: () => startAdding(employeId),
    cancelEditing,
    handleRubriqueChange: handleRubriqueSelection,
    onSubmit,
    deleteElement
  };
}

export type { RubriqueWithModeSaisie };
