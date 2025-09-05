
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { ElementPaieEmploye, ElementPaieType, RecurrenceType } from '@/types/supabase';
import { useToast } from '@/components/ui/use-toast';

export function useElementsPaieEmploye(employeId: string) {
  const [elementsPaie, setElementsPaie] = useState<ElementPaieEmploye[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchElementsPaie() {
      if (!employeId) return;
      
      try {
        setIsLoading(true);
        const { data, error } = await supabase
          .from('elements_paie_employe')
          .select('*')
          .eq('employe_id', employeId)
          .eq('actif', true)
          .order('type, code');

        if (error) {
          throw error;
        }

        // Cast les données avec le bon type et application des valeurs par défaut
        const typedData: ElementPaieEmploye[] = (data || []).map(item => ({
          ...item,
          type: (item.type as ElementPaieType) || 'autre',
          recurrence: (item.recurrence as RecurrenceType) || 'mensuel'
        }));

        setElementsPaie(typedData);
      } catch (err) {
        console.error('Erreur lors du chargement des éléments de paie:', err);
        setError(err instanceof Error ? err : new Error('Erreur inconnue'));
        toast({
          title: 'Erreur',
          description: 'Impossible de charger les éléments de paie',
          variant: 'destructive',
        });
      } finally {
        setIsLoading(false);
      }
    }

    fetchElementsPaie();
  }, [employeId, toast]);

  return { elementsPaie, isLoading, error };
}
