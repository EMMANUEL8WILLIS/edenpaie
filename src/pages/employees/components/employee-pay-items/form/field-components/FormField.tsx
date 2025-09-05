
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { UseFormRegister, FieldError } from 'react-hook-form';
import { ElementPaieEmploye } from '@/types/supabase';

interface FormFieldProps {
  id: keyof ElementPaieEmploye;
  label: string;
  register: UseFormRegister<ElementPaieEmploye>;
  required?: boolean;
  error?: FieldError;
  errorMessage?: string;
}

export function FormField({
  id,
  label,
  register,
  required = false,
  error,
  errorMessage = "Ce champ est requis"
}: FormFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input 
        id={id} 
        {...register(id, { required })}
      />
      {error && <p className="text-sm text-red-500">{errorMessage}</p>}
    </div>
  );
}
