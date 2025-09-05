
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { UseFormRegister, FieldError } from 'react-hook-form';
import { ElementPaieEmploye } from '@/types/supabase';

interface FormNumberFieldProps {
  id: keyof ElementPaieEmploye;
  label: string;
  register: UseFormRegister<ElementPaieEmploye>;
  required?: boolean;
  error?: FieldError;
  errorMessage?: string;
}

export function FormNumberField({
  id,
  label,
  register,
  required = false,
  error,
  errorMessage = "Ce champ est requis"
}: FormNumberFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input 
        id={id} 
        type="number" 
        {...register(id, { 
          required,
          valueAsNumber: true
        })}
      />
      {error && <p className="text-sm text-red-500">{errorMessage}</p>}
    </div>
  );
}
