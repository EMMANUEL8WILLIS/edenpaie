
import { supabase } from '@/integrations/supabase/client';
import { ElementPaieEmploye, ElementPaieType, RecurrenceType } from '@/types/supabase';
import { useToast } from '@/components/ui/use-toast';

export function useElementOperations(employeId: string, onSuccess: () => void) {
  const { toast } = useToast();

  async function saveElement(data: ElementPaieEmploye, isAdding: boolean, editingId: string | null) {
    try {
      if (isAdding) {
        // Création d'un nouvel élément
        const { error } = await supabase
          .from('elements_paie_employe')
          .insert([{ 
            ...data, 
            employe_id: employeId,
            type: data.type as ElementPaieType,
            recurrence: data.recurrence as RecurrenceType 
          }]);
          
        if (error) throw error;
        
        toast({
          title: 'Succès',
          description: 'Élément de paie ajouté avec succès',
        });
      } else if (editingId) {
        // Mise à jour d'un élément existant
        const { error } = await supabase
          .from('elements_paie_employe')
          .update({
            ...data,
            type: data.type as ElementPaieType,
            recurrence: data.recurrence as RecurrenceType
          })
          .eq('id', editingId);
          
        if (error) throw error;
        
        toast({
          title: 'Succès',
          description: 'Élément de paie mis à jour avec succès',
        });
      }
      
      // Rafraîchir les données et réinitialiser le formulaire
      onSuccess();
    } catch (err) {
      console.error('Erreur lors de l\'enregistrement:', err);
      toast({
        title: 'Erreur',
        description: 'Impossible d\'enregistrer les modifications',
        variant: 'destructive',
      });
    }
  }

  async function deleteElement(id: string) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet élément de paie ?')) return;
    
    try {
      const { error } = await supabase
        .from('elements_paie_employe')
        .delete()
        .eq('id', id);
        
      if (error) throw error;
      
      toast({
        title: 'Succès',
        description: 'Élément de paie supprimé avec succès',
      });
      
      onSuccess();
    } catch (err) {
      console.error('Erreur lors de la suppression:', err);
      toast({
        title: 'Erreur',
        description: 'Impossible de supprimer cet élément de paie',
        variant: 'destructive',
      });
    }
  }

  return {
    saveElement,
    deleteElement
  };
}
