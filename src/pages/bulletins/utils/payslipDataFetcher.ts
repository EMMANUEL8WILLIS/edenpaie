
import { supabase } from '@/integrations/supabase/client';
import { TauxCotisation, ElementPaieEmploye } from '@/types/supabase';

export async function fetchEmployeePayElements(employeMatricule: string): Promise<ElementPaieEmploye[]> {
  console.log(`Récupération des éléments de paie pour l'employé ${employeMatricule}...`);
  
  const { data: elementsPaie, error: elementsError } = await supabase
    .from('elements_paie_employe')
    .select('*')
    .eq('employe_id', employeMatricule)
    .eq('actif', true);

  if (elementsError) {
    console.error("Erreur lors de la récupération des éléments de paie:", elementsError);
    return [];
  }

  console.log(`Éléments de paie trouvés pour ${employeMatricule}:`, elementsPaie?.length || 0);
  
  // Convertir les données avec les bons types
  return (elementsPaie || []).map(element => ({
    ...element,
    type: element.type as ElementPaieEmploye['type'],
    recurrence: element.recurrence as ElementPaieEmploye['recurrence']
  }));
}

export async function fetchTauxCotisations(): Promise<TauxCotisation[]> {
  console.log("Récupération des taux de cotisation...");
  
  const { data: tauxCotisations, error: tauxError } = await supabase
    .from('taux_cotisations')
    .select('*')
    .eq('actif', true);

  if (tauxError) {
    console.error("Erreur lors de la récupération des taux de cotisation:", tauxError);
    return [];
  }

  console.log(`Taux de cotisations trouvés:`, tauxCotisations?.length || 0);
  
  // Convertir les données avec les bons types
  return (tauxCotisations || []).map(taux => ({
    ...taux,
    type: taux.type as TauxCotisation['type'],
    part: taux.part as TauxCotisation['part']
  }));
}
