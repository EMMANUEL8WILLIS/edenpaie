
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { ElementPaieEmploye } from '@/types/supabase';
import { UseFormWatch, UseFormSetValue } from 'react-hook-form';

interface StatusToggleProps {
  watch: UseFormWatch<ElementPaieEmploye>;
  setValue: UseFormSetValue<ElementPaieEmploye>;
}

export function StatusToggle({ watch, setValue }: StatusToggleProps) {
  return (
    <div className="flex items-center space-x-2 mt-4">
      <Switch 
        id="actif"
        checked={watch('actif')}
        onCheckedChange={val => setValue('actif', val)}
      />
      <Label htmlFor="actif">Actif</Label>
    </div>
  );
}
