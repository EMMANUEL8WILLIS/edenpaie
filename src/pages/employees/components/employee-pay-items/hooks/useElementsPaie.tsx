
import { useState, useEffect } from 'react';
import { ElementPaieEmploye, ElementPaieType, RecurrenceType } from '@/types/supabase';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';

export function useElementsPaie(employeId: string) {
  const [elementsEmploye, setElementsEmploye] = useState<ElementPaieEmploye[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    if (employeId) {
      fetchElementsPaie();
    }
  }, [employeId]);
  
  async function fetchElementsPaie() {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('elements_paie_employe')
        .select('*')
        .eq('employe_id', employeId)
        .order('type, code');
        
      if (error) throw error;
      
      // Cast les données avec le bon type
      const typedData = data?.map(item => ({
        ...item,
        type: item.type as ElementPaieType,
        recurrence: item.recurrence as RecurrenceType
      })) || [];
      
      setElementsEmploye(typedData);
    } catch (err) {
      console.error('Erreur lors du chargement des éléments de paie:', err);
      toast({
        title: 'Erreur',
        description: 'Impossible de charger les éléments de paie',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return {
    elementsEmploye,
    isLoading,
    fetchElementsPaie
  };
}
