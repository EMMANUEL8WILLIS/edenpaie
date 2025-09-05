
import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { UseFormRegister, FieldErrors, UseFormWatch } from 'react-hook-form';
import { ElementPaieEmploye } from '@/types/supabase';
import { RubriqueWithModeSaisie } from '../hooks/useRubriques';
import { FormSelect } from './field-components/FormSelect';

interface RubriqueSelectorProps {
  isLoadingRubriques: boolean;
  rubriques: RubriqueWithModeSaisie[];
  register: UseFormRegister<ElementPaieEmploye>;
  errors: FieldErrors<ElementPaieEmploye>;
  watch: UseFormWatch<ElementPaieEmploye>;
  handleRubriqueChange: (code: string) => void;
}

export function RubriqueSelector({
  isLoadingRubriques,
  rubriques,
  register,
  errors,
  watch,
  handleRubriqueChange
}: RubriqueSelectorProps) {
  // Préparer les options pour le sélecteur
  const rubriquesOptions = rubriques.map(rubrique => ({
    value: rubrique.code,
    label: `${rubrique.code} - ${rubrique.libelle}`
  }));

  return (
    <div className="space-y-2">
      {isLoadingRubriques ? (
        <div className="flex items-center space-x-2">
          <div className="animate-spin h-4 w-4 border-b-2 border-gray-900 rounded-full"></div>
          <span>Chargement des rubriques...</span>
        </div>
      ) : rubriques.length === 0 ? (
        <Alert variant="default" className="mt-2">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Aucune rubrique en mode SAISIE n'est disponible. Veuillez d'abord créer des rubriques en mode SAISIE dans la section "Rubriques".
          </AlertDescription>
        </Alert>
      ) : (
        <FormSelect
          id="code"
          label="Rubrique (Code)"
          value={watch('code') || ""}
          onChange={handleRubriqueChange}
          options={rubriquesOptions}
          placeholder="Sélectionner une rubrique"
        />
      )}
      {errors.code && <p className="text-sm text-red-500">La rubrique est requise</p>}
    </div>
  );
}
