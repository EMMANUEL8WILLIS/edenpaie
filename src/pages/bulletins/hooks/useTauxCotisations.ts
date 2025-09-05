
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { TauxCotisation, CotisationType, CotisationPart } from '@/types/supabase';
import { useToast } from '@/components/ui/use-toast';

export function useTauxCotisations() {
  const [tauxCotisations, setTauxCotisations] = useState<TauxCotisation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchTauxCotisations() {
      try {
        setIsLoading(true);
        const { data, error } = await supabase
          .from('taux_cotisations')
          .select('*')
          .eq('actif', true)
          .order('code');

        if (error) {
          throw error;
        }

        // Cast les données avec le bon type et application des valeurs par défaut
        const typedData: TauxCotisation[] = (data || []).map(item => ({
          ...item,
          type: (item.type as CotisationType) || 'autre',
          part: (item.part as CotisationPart) || 'salariale'
        }));

        setTauxCotisations(typedData);
      } catch (err) {
        console.error('Erreur lors du chargement des taux de cotisation:', err);
        setError(err instanceof Error ? err : new Error('Erreur inconnue'));
        toast({
          title: 'Erreur',
          description: 'Impossible de charger les taux de cotisation',
          variant: 'destructive',
        });
      } finally {
        setIsLoading(false);
      }
    }

    fetchTauxCotisations();
  }, [toast]);

  return { tauxCotisations, isLoading, error };
}
