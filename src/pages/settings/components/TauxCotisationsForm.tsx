
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { 
  Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue 
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Trash2, Edit, Plus, Save, X } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { TauxCotisation, CotisationType, CotisationPart } from '@/types/supabase';
import { useToast } from '@/components/ui/use-toast';

export function TauxCotisationsForm() {
  const [tauxCotisations, setTauxCotisations] = useState<TauxCotisation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const { toast } = useToast();
  
  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<TauxCotisation>();
  
  useEffect(() => {
    fetchTauxCotisations();
  }, []);
  
  async function fetchTauxCotisations() {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('taux_cotisations')
        .select('*')
        .order('code');
        
      if (error) throw error;

      // Cast les données avec le bon type et application des valeurs par défaut
      const typedData: TauxCotisation[] = (data || []).map(item => ({
        ...item,
        type: (item.type as CotisationType) || 'autre',
        part: (item.part as CotisationPart) || 'salariale'
      }));
      
      setTauxCotisations(typedData);
    } catch (err) {
      console.error('Erreur lors du chargement des taux de cotisation:', err);
      toast({
        title: 'Erreur',
        description: 'Impossible de charger les taux de cotisation',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }
  
  function startEditing(taux: TauxCotisation) {
    setEditingId(taux.id);
    reset(taux);
  }
  
  function startAdding() {
    setIsAdding(true);
    reset({
      code: '',
      libelle: '',
      taux: 0,
      type: 'autre',
      part: 'salariale',
      actif: true
    });
  }
  
  function cancelEditing() {
    setEditingId(null);
    setIsAdding(false);
    reset();
  }
  
  async function onSubmit(data: TauxCotisation) {
    try {
      if (isAdding) {
        // Création d'un nouveau taux
        const { error } = await supabase
          .from('taux_cotisations')
          .insert([{ 
            ...data,
            type: data.type as CotisationType,
            part: data.part as CotisationPart
          }]);
          
        if (error) throw error;
        
        toast({
          title: 'Succès',
          description: 'Taux de cotisation ajouté avec succès',
        });
      } else if (editingId) {
        // Mise à jour d'un taux existant
        const { error } = await supabase
          .from('taux_cotisations')
          .update({
            ...data,
            type: data.type as CotisationType,
            part: data.part as CotisationPart
          })
          .eq('id', editingId);
          
        if (error) throw error;
        
        toast({
          title: 'Succès',
          description: 'Taux de cotisation mis à jour avec succès',
        });
      }
      
      // Rafraîchir les données et réinitialiser le formulaire
      fetchTauxCotisations();
      cancelEditing();
    } catch (err) {
      console.error('Erreur lors de l\'enregistrement:', err);
      toast({
        title: 'Erreur',
        description: 'Impossible d\'enregistrer les modifications',
        variant: 'destructive',
      });
    }
  }
  
  async function deleteTaux(id: string) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce taux de cotisation ?')) return;
    
    try {
      const { error } = await supabase
        .from('taux_cotisations')
        .delete()
        .eq('id', id);
        
      if (error) throw error;
      
      toast({
        title: 'Succès',
        description: 'Taux de cotisation supprimé avec succès',
      });
      
      fetchTauxCotisations();
    } catch (err) {
      console.error('Erreur lors de la suppression:', err);
      toast({
        title: 'Erreur',
        description: 'Impossible de supprimer ce taux de cotisation',
        variant: 'destructive',
      });
    }
  }
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Taux de cotisations</CardTitle>
        <CardDescription>
          Gérez les taux de cotisation pour les calculs de paie
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex justify-center p-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
          </div>
        ) : (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Code</TableHead>
                  <TableHead>Libellé</TableHead>
                  <TableHead>Taux (%)</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Part</TableHead>
                  <TableHead>Actif</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tauxCotisations.map(taux => (
                  <TableRow key={taux.id}>
                    <TableCell>{taux.code}</TableCell>
                    <TableCell>{taux.libelle}</TableCell>
                    <TableCell>{taux.taux}%</TableCell>
                    <TableCell>{taux.type}</TableCell>
                    <TableCell>{taux.part}</TableCell>
                    <TableCell>{taux.actif ? 'Oui' : 'Non'}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button 
                          variant="outline" 
                          size="icon" 
                          onClick={() => startEditing(taux)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="icon" 
                          onClick={() => deleteTaux(taux.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            
            <div className="mt-4">
              <Button onClick={startAdding} disabled={isAdding || editingId !== null}>
                <Plus className="mr-2 h-4 w-4" />
                Ajouter un taux
              </Button>
            </div>
          </>
        )}
        
        {(isAdding || editingId) && (
          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 border p-4 rounded-md">
            <h3 className="font-medium text-lg mb-4">
              {isAdding ? 'Ajouter un taux' : 'Modifier un taux'}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="space-y-2">
                <Label htmlFor="code">Code</Label>
                <Input 
                  id="code" 
                  {...register('code', { required: true })}
                  disabled={!!editingId}
                />
                {errors.code && <p className="text-sm text-red-500">Le code est requis</p>}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="libelle">Libellé</Label>
                <Input 
                  id="libelle" 
                  {...register('libelle', { required: true })}
                />
                {errors.libelle && <p className="text-sm text-red-500">Le libellé est requis</p>}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="taux">Taux (%)</Label>
                <Input 
                  id="taux" 
                  type="number" 
                  step="0.01"
                  {...register('taux', { 
                    required: true,
                    valueAsNumber: true,
                    min: 0
                  })}
                />
                {errors.taux && <p className="text-sm text-red-500">Le taux est requis</p>}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="plafond">Plafond (optionnel)</Label>
                <Input 
                  id="plafond" 
                  type="number"
                  {...register('plafond', { valueAsNumber: true })}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="type">Type</Label>
                <Select 
                  onValueChange={val => setValue('type', val as any)} 
                  defaultValue={watch('type')}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="maladie">Maladie</SelectItem>
                    <SelectItem value="retraite">Retraite</SelectItem>
                    <SelectItem value="chomage">Chômage</SelectItem>
                    <SelectItem value="famille">Famille</SelectItem>
                    <SelectItem value="accident">Accident</SelectItem>
                    <SelectItem value="autre">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="part">Part</Label>
                <Select 
                  onValueChange={val => setValue('part', val as any)} 
                  defaultValue={watch('part')}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une part" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="salariale">Salariale</SelectItem>
                    <SelectItem value="patronale">Patronale</SelectItem>
                    <SelectItem value="mixte">Mixte</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center space-x-2 mt-4">
                <Switch 
                  id="actif"
                  checked={watch('actif')}
                  onCheckedChange={val => setValue('actif', val)}
                />
                <Label htmlFor="actif">Actif</Label>
              </div>
            </div>
            
            <div className="flex justify-end gap-2 mt-4">
              <Button type="button" variant="outline" onClick={cancelEditing}>
                <X className="mr-2 h-4 w-4" />
                Annuler
              </Button>
              <Button type="submit">
                <Save className="mr-2 h-4 w-4" />
                Enregistrer
              </Button>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
