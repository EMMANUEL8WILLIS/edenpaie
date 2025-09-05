
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { ElementPaieEmploye, ElementPaieType, RecurrenceType } from '@/types/supabase';
import { format } from 'date-fns';
import { RubriqueWithModeSaisie } from './useRubriques';

export function useElementForm() {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  
  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<ElementPaieEmploye>();
  
  function startEditing(element: ElementPaieEmploye) {
    setEditingId(element.id);
    reset(element);
  }
  
  function startAdding(employeId: string) {
    setIsAdding(true);
    reset({
      employe_id: employeId,
      code: '',
      libelle: '',
      type: 'prime',
      montant: 0,
      debut_validite: format(new Date(), 'yyyy-MM-dd'),
      recurrence: 'mensuel',
      actif: true
    });
  }
  
  function cancelEditing() {
    setEditingId(null);
    setIsAdding(false);
    reset();
  }

  const handleRubriqueChange = (rubriques: RubriqueWithModeSaisie[], codeValue: string) => {
    console.log('Changing rubrique to:', codeValue);
    console.log('Available rubriques:', rubriques);
    
    const selectedRubrique = rubriques.find(r => r.code === codeValue);
    console.log('Selected rubrique:', selectedRubrique);
    
    if (selectedRubrique) {
      setValue('code', selectedRubrique.code);
      setValue('libelle', selectedRubrique.libelle);
      
      // Pour les rubriques de type SAISIE, on garde le type prime par défaut
      // ou on pourrait adapter selon d'autres critères
      setValue('type', 'prime');
    }
  };

  return {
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
  };
}
