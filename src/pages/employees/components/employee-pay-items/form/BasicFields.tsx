
import { ElementPaieEmploye, ElementPaieType } from '@/types/supabase';
import { UseFormRegister, FieldErrors, UseFormWatch, UseFormSetValue } from 'react-hook-form';
import { FormField } from './field-components/FormField';
import { FormSelect } from './field-components/FormSelect';
import { FormNumberField } from './field-components/FormNumberField';

interface BasicFieldsProps {
  register: UseFormRegister<ElementPaieEmploye>;
  errors: FieldErrors<ElementPaieEmploye>;
  watch: UseFormWatch<ElementPaieEmploye>;
  setValue: UseFormSetValue<ElementPaieEmploye>;
}

export function BasicFields({
  register,
  errors,
  watch,
  setValue
}: BasicFieldsProps) {
  return (
    <>
      <FormField 
        id="libelle"
        label="Libellé"
        register={register}
        required={true}
        error={errors.libelle}
        errorMessage="Le libellé est requis"
      />

      <FormSelect
        id="type"
        label="Type"
        value={watch('type')}
        onChange={(val) => setValue('type', val as ElementPaieType)}
        options={[
          { value: 'prime', label: 'Prime' },
          { value: 'indemnite', label: 'Indemnité' },
          { value: 'avantage', label: 'Avantage' },
          { value: 'retenue', label: 'Retenue' },
          { value: 'autre', label: 'Autre' },
        ]}
      />

      <FormNumberField
        id="montant"
        label="Montant (F CFA)"
        register={register}
        required={true}
        error={errors.montant}
        errorMessage="Le montant est requis"
      />
    </>
  );
}
