
import { Label } from '@/components/ui/label';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from '@/components/ui/select';
import { ElementPaieEmploye, RecurrenceType } from '@/types/supabase';
import { UseFormWatch, UseFormSetValue } from 'react-hook-form';

interface RecurrenceFieldProps {
  watch: UseFormWatch<ElementPaieEmploye>;
  setValue: UseFormSetValue<ElementPaieEmploye>;
}

export function RecurrenceField({ watch, setValue }: RecurrenceFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="recurrence">Récurrence</Label>
      <Select 
        onValueChange={val => setValue('recurrence', val as RecurrenceType)} 
        defaultValue={watch('recurrence')}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Sélectionner une récurrence" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="mensuel">Mensuel</SelectItem>
          <SelectItem value="trimestriel">Trimestriel</SelectItem>
          <SelectItem value="annuel">Annuel</SelectItem>
          <SelectItem value="ponctuel">Ponctuel</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
