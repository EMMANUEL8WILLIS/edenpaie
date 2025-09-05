
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogFooter, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Edit, Trash2, Save, X } from "lucide-react";
import { toast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Rubrique } from "@/types/supabase";

export default function RubriquesTab() {
  const [rubriques, setRubriques] = useState<Rubrique[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingRubrique, setEditingRubrique] = useState<Rubrique | null>(null);
  const [formData, setFormData] = useState({
    code: '',
    libelle: '',
    type: 'gain',
    mode_saisie: 'saisie',
    base: '',
    formule: '',
    devise: 'FCFA',
    imposable: true,
    cotisable: true
  });

  useEffect(() => {
    fetchRubriques();
  }, []);

  const fetchRubriques = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('rubriques')
        .select('*')
        .order('code');
      
      if (error) throw error;
      setRubriques(data || []);
    } catch (error) {
      console.error('Erreur lors du chargement des rubriques:', error);
      toast({
        title: 'Erreur',
        description: 'Impossible de charger les rubriques',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      code: '',
      libelle: '',
      type: 'gain',
      mode_saisie: 'saisie',
      base: '',
      formule: '',
      devise: 'FCFA',
      imposable: true,
      cotisable: true
    });
    setEditingRubrique(null);
  };

  const handleAdd = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const handleEdit = (rubrique: Rubrique) => {
    setFormData({
      code: rubrique.code,
      libelle: rubrique.libelle,
      type: rubrique.type,
      mode_saisie: rubrique.mode_saisie,
      base: rubrique.base || '',
      formule: rubrique.formule || '',
      devise: rubrique.devise,
      imposable: rubrique.imposable,
      cotisable: rubrique.cotisable
    });
    setEditingRubrique(rubrique);
    setIsDialogOpen(true);
  };

  const handleSave = async () => {
    try {
      if (!formData.code || !formData.libelle) {
        toast({
          title: 'Erreur',
          description: 'Le code et le libellé sont obligatoires',
          variant: 'destructive',
        });
        return;
      }

      if (editingRubrique) {
        // Modification
        const { error } = await supabase
          .from('rubriques')
          .update({
            libelle: formData.libelle,
            type: formData.type,
            mode_saisie: formData.mode_saisie,
            base: formData.base,
            formule: formData.formule,
            devise: formData.devise,
            imposable: formData.imposable,
            cotisable: formData.cotisable
          })
          .eq('id', editingRubrique.id);

        if (error) throw error;
        
        toast({ title: "Rubrique modifiée avec succès" });
      } else {
        // Création
        const { error } = await supabase
          .from('rubriques')
          .insert([formData]);

        if (error) throw error;
        
        toast({ title: "Rubrique créée avec succès" });
      }

      setIsDialogOpen(false);
      resetForm();
      fetchRubriques();
    } catch (error: any) {
      console.error('Erreur lors de la sauvegarde:', error);
      toast({
        title: 'Erreur',
        description: error.message.includes('duplicate') 
          ? 'Ce code de rubrique existe déjà' 
          : 'Impossible de sauvegarder la rubrique',
        variant: 'destructive',
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette rubrique ?')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('rubriques')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      toast({ title: "Rubrique supprimée avec succès" });
      fetchRubriques();
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      toast({
        title: 'Erreur',
        description: 'Impossible de supprimer la rubrique',
        variant: 'destructive',
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center p-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between mb-4">
        <div>
          <h3 className="text-lg font-medium">Liste des rubriques</h3>
          <p className="text-sm text-muted-foreground">
            Gérez les rubriques de paie (gains et retenues)
          </p>
        </div>
        <Button onClick={handleAdd} className="gap-2">
          <Plus className="h-4 w-4" />
          Ajouter une rubrique
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Code</TableHead>
            <TableHead>Libellé</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Mode</TableHead>
            <TableHead>Devise</TableHead>
            <TableHead>Imposable</TableHead>
            <TableHead>Cotisable</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rubriques.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="text-center py-4">
                Aucune rubrique enregistrée
              </TableCell>
            </TableRow>
          ) : (
            rubriques.map((rubrique) => (
              <TableRow key={rubrique.id}>
                <TableCell className="font-mono">{rubrique.code}</TableCell>
                <TableCell>{rubrique.libelle}</TableCell>
                <TableCell>
                  <span className={`px-2 py-1 rounded text-xs ${
                    rubrique.type === 'gain' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {rubrique.type === 'gain' ? 'Gain' : 'Retenue'}
                  </span>
                </TableCell>
                <TableCell>
                  <span className={`px-2 py-1 rounded text-xs ${
                    rubrique.mode_saisie === 'saisie' 
                      ? 'bg-blue-100 text-blue-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {rubrique.mode_saisie}
                  </span>
                </TableCell>
                <TableCell>{rubrique.devise}</TableCell>
                <TableCell>{rubrique.imposable ? 'Oui' : 'Non'}</TableCell>
                <TableCell>{rubrique.cotisable ? 'Oui' : 'Non'}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleEdit(rubrique)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleDelete(rubrique.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>
              {editingRubrique ? 'Modifier la rubrique' : 'Ajouter une rubrique'}
            </DialogTitle>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="code">Code *</Label>
              <Input
                id="code"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                placeholder="Ex: SAL_BASE"
                disabled={!!editingRubrique}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="libelle">Libellé *</Label>
              <Input
                id="libelle"
                value={formData.libelle}
                onChange={(e) => setFormData({ ...formData, libelle: e.target.value })}
                placeholder="Ex: Salaire de base"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Select
                value={formData.type}
                onValueChange={(value) => setFormData({ ...formData, type: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gain">Gain</SelectItem>
                  <SelectItem value="retenue">Retenue</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="mode_saisie">Mode de saisie</Label>
              <Select
                value={formData.mode_saisie}
                onValueChange={(value) => setFormData({ ...formData, mode_saisie: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="saisie">Saisie</SelectItem>
                  <SelectItem value="calcul">Calcul</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="base">Base de calcul</Label>
              <Input
                id="base"
                value={formData.base}
                onChange={(e) => setFormData({ ...formData, base: e.target.value })}
                placeholder="Ex: SAL_BASE"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="devise">Devise</Label>
              <Select
                value={formData.devise}
                onValueChange={(value) => setFormData({ ...formData, devise: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="FCFA">FCFA</SelectItem>
                  <SelectItem value="EUR">EUR</SelectItem>
                  <SelectItem value="USD">USD</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="col-span-2 space-y-2">
              <Label htmlFor="formule">Formule de calcul</Label>
              <Textarea
                id="formule"
                value={formData.formule}
                onChange={(e) => setFormData({ ...formData, formule: e.target.value })}
                placeholder="Ex: BASE * 0.05"
                rows={3}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="imposable"
                checked={formData.imposable}
                onCheckedChange={(checked) => setFormData({ ...formData, imposable: !!checked })}
              />
              <Label htmlFor="imposable">Imposable</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="cotisable"
                checked={formData.cotisable}
                onCheckedChange={(checked) => setFormData({ ...formData, cotisable: !!checked })}
              />
              <Label htmlFor="cotisable">Cotisable</Label>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              <X className="h-4 w-4 mr-2" />
              Annuler
            </Button>
            <Button onClick={handleSave}>
              <Save className="h-4 w-4 mr-2" />
              {editingRubrique ? 'Modifier' : 'Créer'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
