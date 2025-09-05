
import { Button } from '@/components/ui/button';
import { Save, X } from 'lucide-react';

interface FormActionsProps {
  onCancel: () => void;
}

export function FormActions({ onCancel }: FormActionsProps) {
  return (
    <div className="flex justify-end gap-2 mt-4">
      <Button type="button" variant="outline" onClick={onCancel}>
        <X className="mr-2 h-4 w-4" />
        Annuler
      </Button>
      <Button type="submit">
        <Save className="mr-2 h-4 w-4" />
        Enregistrer
      </Button>
    </div>
  );
}
