
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';
import { Rubrique } from '@/types/supabase';

export type RubriqueWithModeSaisie = Pick<Rubrique, 'id' | 'code' | 'libelle' | 'type' | 'mode_saisie'>;

export function useRubriques() {
  const [rubriques, setRubriques] = useState<RubriqueWithModeSaisie[]>([]);
  const [isLoadingRubriques, setIsLoadingRubriques] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchRubriques();
  }, []);

  async function fetchRubriques() {
    try {
      setIsLoadingRubriques(true);
      
      // Récupérer toutes les rubriques puis filtrer côté client pour être plus flexible
      const { data, error } = await supabase
        .from('rubriques')
        .select('id, code, libelle, type, mode_saisie')
        .order('code');
        
      if (error) throw error;
      
      // Filtrer pour les rubriques de saisie (insensible à la casse)
      const rubriquesSaisie = data?.filter(r => 
        r.mode_saisie && r.mode_saisie.toLowerCase() === 'saisie'
      ) || [];
      
      console.log('Rubriques chargées:', rubriquesSaisie);
      
      setRubriques(rubriquesSaisie);
    } catch (err) {
      console.error('Erreur lors du chargement des rubriques:', err);
      toast({
        title: 'Erreur',
        description: 'Impossible de charger les rubriques',
        variant: 'destructive',
      });
    } finally {
      setIsLoadingRubriques(false);
    }
  }

  return {
    rubriques,
    isLoadingRubriques
  };
}
