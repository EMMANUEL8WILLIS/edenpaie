
import { useRef } from 'react';
import { ElementPaieEmploye } from '@/types/supabase';
import { UseFormRegister, FieldErrors, UseFormWatch, UseFormSetValue } from 'react-hook-form';
import { RubriqueWithModeSaisie } from './useEmployeePayItemsForm';

// Import form components
import { RubriqueSelector } from './form/RubriqueSelector';
import { BasicFields } from './form/BasicFields';
import { RecurrenceField } from './form/RecurrenceField';
import { DateRangeFields } from './form/DateRangeFields';
import { StatusToggle } from './form/StatusToggle';
import { FormActions } from './form/FormActions';
import { FormHeader } from './form/FormHeader';
import { FormGridContainer } from './form/FormGridContainer';

interface EmployeePayItemFormProps {
  isAdding: boolean;
  rubriques: RubriqueWithModeSaisie[];
  isLoadingRubriques: boolean;
  register: UseFormRegister<ElementPaieEmploye>;
  errors: FieldErrors<ElementPaieEmploye>;
  watch: UseFormWatch<ElementPaieEmploye>;
  setValue: UseFormSetValue<ElementPaieEmploye>;
  onCancel: () => void;
  onSubmit: React.FormEventHandler<HTMLFormElement>;
  handleRubriqueChange: (code: string) => void;
}

export function EmployeePayItemForm({
  isAdding,
  rubriques,
  isLoadingRubriques,
  register,
  errors,
  watch,
  setValue,
  onCancel,
  onSubmit,
  handleRubriqueChange
}: EmployeePayItemFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  
  return (
    <form ref={formRef} onSubmit={onSubmit} className="mt-6 border p-4 rounded-md">
      <FormHeader isAdding={isAdding} />
      
      <FormGridContainer>
        <RubriqueSelector
          isLoadingRubriques={isLoadingRubriques}
          rubriques={rubriques}
          register={register}
          errors={errors}
          watch={watch}
          handleRubriqueChange={handleRubriqueChange}
        />
        
        <BasicFields
          register={register}
          errors={errors}
          watch={watch}
          setValue={setValue}
        />
        
        <RecurrenceField
          watch={watch}
          setValue={setValue}
        />
        
        <DateRangeFields
          watch={watch}
          setValue={setValue}
        />
        
        <StatusToggle
          watch={watch}
          setValue={setValue}
        />
      </FormGridContainer>
      
      <FormActions onCancel={onCancel} />
    </form>
  );
}
