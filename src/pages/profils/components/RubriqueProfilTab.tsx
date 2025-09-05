
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Edit, Trash } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Profile, RubriqueProfile, Rubrique } from "@/types/supabase";

export default function RubriqueProfilTab() {
  const [profils, setProfils] = useState<Profile[]>([]);
  const [rubriques, setRubriques] = useState<Rubrique[]>([]);
  const [rubriquesProfil, setRubriquesProfil] = useState<RubriqueProfile[]>([]);
  const [selectedProfil, setSelectedProfil] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedRubriques, setSelectedRubriques] = useState<string[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      
      // Charger les profils
      const { data: profilsData, error: profilsError } = await supabase
        .from('t_profil')
        .select('*')
        .order('c_libelle_prl');
      
      if (profilsError) throw profilsError;
      
      // Charger les rubriques
      const { data: rubriquesData, error: rubriquesError } = await supabase
        .from('rubriques')
        .select('*')
        .order('code');
      
      if (rubriquesError) throw rubriquesError;
      
      // Charger les associations rubriques-profils
      const { data: rubriqueProfilData, error: rubriqueProfilError } = await supabase
        .from('t_rubrique_profil')
        .select('*');
      
      if (rubriqueProfilError) throw rubriqueProfilError;
      
      setProfils(profilsData || []);
      setRubriques(rubriquesData || []);
      setRubriquesProfil(rubriqueProfilData || []);
      
      if (profilsData && profilsData.length > 0) {
        setSelectedProfil(profilsData[0].c_code_prl);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
      toast({
        title: 'Erreur',
        description: 'Impossible de charger les données',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getProfilRubriques = () => {
    if (!selectedProfil) return [];
    
    return rubriquesProfil.filter(
      rp => rp.c_code_prl === selectedProfil && rp.actif
    );
  };

  const getRubriqueLibelle = (code: string) => {
    const rubrique = rubriques.find(r => r.code === code);
    return rubrique ? rubrique.libelle : code;
  };

  const getRubriqueType = (code: string) => {
    const rubrique = rubriques.find(r => r.code === code);
    return rubrique ? rubrique.type : "";
  };
  
  const handleOpenDialog = () => {
    const profilRubriques = getProfilRubriques();
    const associatedCodes = profilRubriques.map(pr => pr.c_code_rub);
    setSelectedRubriques(associatedCodes);
    setIsDialogOpen(true);
  };
  
  const handleSubmit = async () => {
    if (!selectedProfil) return;
    
    try {
      const profil = profils.find(p => p.c_code_prl === selectedProfil);
      if (!profil) return;
      
      const currentRubriques = getProfilRubriques();
      const currentCodes = currentRubriques.map(cr => cr.c_code_rub);
      
      const toAdd = selectedRubriques.filter(code => !currentCodes.includes(code));
      const toRemove = currentCodes.filter(code => !selectedRubriques.includes(code));
      
      // Désactiver les rubriques à supprimer
      if (toRemove.length > 0) {
        const { error: deleteError } = await supabase
          .from('t_rubrique_profil')
          .update({ actif: false })
          .eq('c_code_prl', selectedProfil)
          .in('c_code_rub', toRemove);
        
        if (deleteError) throw deleteError;
      }
      
      // Ajouter les nouvelles rubriques
      if (toAdd.length > 0) {
        const maxOrdre = currentRubriques.reduce((max, rp) => (rp.ordre || 0) > max ? (rp.ordre || 0) : max, 0);
        
        const newAssociations = toAdd.map((code, index) => ({
          c_code_plp: profil.c_code_plp,
          c_code_prl: selectedProfil,
          c_code_rub: code,
          ordre: maxOrdre + index + 1,
          actif: true
        }));
        
        const { error: insertError } = await supabase
          .from('t_rubrique_profil')
          .upsert(newAssociations, {
            onConflict: 'c_code_plp,c_code_prl,c_code_rub',
            ignoreDuplicates: false
          });
        
        if (insertError) throw insertError;
      }
      
      // Recharger les données
      await fetchData();
      setIsDialogOpen(false);
      
      toast({ 
        title: "Rubriques du profil mises à jour avec succès" 
      });
    } catch (error) {
      console.error('Erreur lors de la mise à jour:', error);
      toast({
        title: 'Erreur',
        description: 'Impossible de mettre à jour les rubriques du profil',
        variant: 'destructive',
      });
    }
  };

  return (
    <div>
      <div className="flex justify-between mb-4">
        <div className="w-64">
          <Label htmlFor="profil" className="mb-2 block">Sélectionner un profil</Label>
          <Select
            value={selectedProfil || ""}
            onValueChange={(value) => setSelectedProfil(value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Sélectionner un profil" />
            </SelectTrigger>
            <SelectContent>
              {profils.map((profil) => (
                <SelectItem key={profil.c_code_prl} value={profil.c_code_prl}>
                  {profil.c_libelle_prl}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <Button 
          className="gap-2" 
          onClick={handleOpenDialog}
          disabled={!selectedProfil}
        >
          <Plus className="h-4 w-4" />
          Gérer les rubriques
        </Button>
      </div>

      {isLoading ? (
        <div className="text-center py-4">Chargement des rubriques...</div>
      ) : !selectedProfil ? (
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground">
              Veuillez sélectionner un profil pour afficher ses rubriques.
            </p>
          </CardContent>
        </Card>
      ) : getProfilRubriques().length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground">
              Aucune rubrique associée à ce profil. Utilisez le bouton "Gérer les rubriques" pour en ajouter.
            </p>
          </CardContent>
        </Card>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ordre</TableHead>
              <TableHead>Code</TableHead>
              <TableHead>Libellé</TableHead>
              <TableHead>Type</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {getProfilRubriques()
              .sort((a, b) => (a.ordre || 0) - (b.ordre || 0))
              .map((rp, index) => (
                <TableRow key={`${rp.c_code_prl}-${rp.c_code_rub}`}>
                  <TableCell>{rp.ordre || index + 1}</TableCell>
                  <TableCell className="font-mono">{rp.c_code_rub}</TableCell>
                  <TableCell>{getRubriqueLibelle(rp.c_code_rub)}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded text-xs ${
                      getRubriqueType(rp.c_code_rub) === 'gain' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {getRubriqueType(rp.c_code_rub) === 'gain' ? 'Gain' : 'Retenue'}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      )}
      
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Gérer les rubriques du profil</DialogTitle>
            <DialogDescription>
              Sélectionnez les rubriques à associer au profil {profils.find(p => p.c_code_prl === selectedProfil)?.c_libelle_prl}.
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-4 max-h-[400px] overflow-y-auto">
            {rubriques.map((rubrique) => (
              <div key={rubrique.code} className="flex items-center space-x-2 py-2 border-b">
                <Checkbox 
                  id={`rubrique-${rubrique.code}`}
                  checked={selectedRubriques.includes(rubrique.code)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setSelectedRubriques([...selectedRubriques, rubrique.code]);
                    } else {
                      setSelectedRubriques(selectedRubriques.filter(code => code !== rubrique.code));
                    }
                  }}
                />
                <div className="flex-1">
                  <Label 
                    htmlFor={`rubrique-${rubrique.code}`}
                    className="font-medium cursor-pointer"
                  >
                    {rubrique.libelle}
                  </Label>
                  <p className="text-sm text-gray-500">
                    <span className="font-mono">{rubrique.code}</span> - {rubrique.type === 'gain' ? 'Gain' : 'Retenue'}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Annuler</Button>
            <Button onClick={handleSubmit}>Enregistrer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
