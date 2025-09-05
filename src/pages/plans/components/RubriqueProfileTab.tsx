
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PlanPaie, Profile, RubriqueProfile } from "@/types/supabase";
import { supabase } from "@/integrations/supabase/client";
import { Plus, Edit, Trash } from "lucide-react";
import { toast } from "@/components/ui/use-toast";

export default function RubriqueProfileTab() {
  const [plans, setPlans] = useState<PlanPaie[]>([]);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [rubriques, setRubriques] = useState<RubriqueProfile[]>([]);
  
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [selectedProfile, setSelectedProfile] = useState<string | null>(null);
  
  const [currentRubrique, setCurrentRubrique] = useState<RubriqueProfile | null>(null);
  const [formData, setFormData] = useState({
    code: "",
    ordre: 1,
    actif: true
  });

  useEffect(() => {
    fetchPlans();
  }, []);

  useEffect(() => {
    if (plans.length > 0 && !selectedPlan) {
      setSelectedPlan(plans[0].c_code_plp);
    }
  }, [plans]);

  useEffect(() => {
    if (selectedPlan) {
      fetchProfiles(selectedPlan);
    }
  }, [selectedPlan]);

  useEffect(() => {
    if (selectedPlan && selectedProfile) {
      fetchRubriques(selectedPlan, selectedProfile);
    }
  }, [selectedPlan, selectedProfile]);

  async function fetchPlans() {
    try {
      const { data, error } = await supabase
        .from("t_plan_paie")
        .select("*");

      if (error) {
        toast({
          variant: "destructive",
          title: "Erreur",
          description: "Impossible de récupérer les plans de paie",
        });
        console.error("Error fetching plans:", error);
      } else {
        setPlans(data as PlanPaie[]);
      }
    } catch (error) {
      console.error("Exception while fetching plans:", error);
    }
  }

  async function fetchProfiles(planCode: string) {
    try {
      const { data, error } = await supabase
        .from("t_profil")
        .select("*")
        .eq("c_code_plp", planCode);

      if (error) {
        toast({
          variant: "destructive",
          title: "Erreur",
          description: "Impossible de récupérer les profils",
        });
        console.error("Error fetching profiles:", error);
      } else {
        setProfiles(data as Profile[]);
        if (data.length > 0 && (!selectedProfile || !data.some(p => p.c_code_prl === selectedProfile))) {
          setSelectedProfile(data[0].c_code_prl);
        } else if (data.length === 0) {
          setSelectedProfile(null);
          setRubriques([]);
        }
      }
    } catch (error) {
      console.error("Exception while fetching profiles:", error);
    }
  }

  async function fetchRubriques(planCode: string, profileCode: string) {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("t_rubrique_profil")
        .select("*")
        .eq("c_code_plp", planCode)
        .eq("c_code_prl", profileCode);

      if (error) {
        toast({
          variant: "destructive",
          title: "Erreur",
          description: "Impossible de récupérer les rubriques",
        });
        console.error("Error fetching rubriques:", error);
      } else {
        setRubriques(data as RubriqueProfile[]);
      }
    } catch (error) {
      console.error("Exception while fetching rubriques:", error);
    } finally {
      setIsLoading(false);
    }
  }

  function handleOpenDialog(rubrique: RubriqueProfile | null = null) {
    if (rubrique) {
      setCurrentRubrique(rubrique);
      setFormData({
        code: rubrique.c_code_rub,
        ordre: rubrique.ordre || 1,
        actif: rubrique.actif !== false // default to true if undefined
      });
    } else {
      setCurrentRubrique(null);
      setFormData({
        code: "",
        ordre: 1,
        actif: true
      });
    }
    setIsDialogOpen(true);
  }

  async function handleSubmit() {
    if (!selectedPlan || !selectedProfile) {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Veuillez sélectionner un plan et un profil"
      });
      return;
    }

    try {
      if (currentRubrique) {
        // Update
        const { error } = await supabase
          .from("t_rubrique_profil")
          .update({
            ordre: formData.ordre,
            actif: formData.actif
          })
          .eq("c_code_rub", currentRubrique.c_code_rub)
          .eq("c_code_prl", currentRubrique.c_code_prl)
          .eq("c_code_plp", currentRubrique.c_code_plp);

        if (error) throw error;
        toast({ title: "Rubrique mise à jour avec succès" });
      } else {
        // Create
        const { error } = await supabase
          .from("t_rubrique_profil")
          .insert({
            c_code_rub: formData.code,
            c_code_prl: selectedProfile,
            c_code_plp: selectedPlan,
            ordre: formData.ordre,
            actif: formData.actif
          });

        if (error) throw error;
        toast({ title: "Rubrique ajoutée avec succès" });
      }

      setIsDialogOpen(false);
      fetchRubriques(selectedPlan, selectedProfile);
    } catch (error: any) {
      toast({
        variant: "destructive", 
        title: "Erreur", 
        description: error.message
      });
    }
  }

  async function handleDelete(rubrique: RubriqueProfile) {
    if (confirm(`Êtes-vous sûr de vouloir supprimer la rubrique "${rubrique.c_code_rub}" ?`)) {
      try {
        const { error } = await supabase
          .from("t_rubrique_profil")
          .delete()
          .eq("c_code_rub", rubrique.c_code_rub)
          .eq("c_code_prl", rubrique.c_code_prl)
          .eq("c_code_plp", rubrique.c_code_plp);

        if (error) throw error;
        toast({ title: "Rubrique supprimée avec succès" });
        fetchRubriques(selectedPlan!, selectedProfile!);
      } catch (error: any) {
        toast({
          variant: "destructive", 
          title: "Erreur", 
          description: error.message
        });
      }
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-semibold">Rubriques par profil</h2>
          <div className="flex gap-4">
            <Select value={selectedPlan || ""} onValueChange={setSelectedPlan}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Sélectionner un plan" />
              </SelectTrigger>
              <SelectContent>
                {plans.map((plan) => (
                  <SelectItem key={plan.c_code_plp} value={plan.c_code_plp}>
                    {plan.c_libelle_plp}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select 
              value={selectedProfile || ""} 
              onValueChange={setSelectedProfile}
              disabled={!selectedPlan || profiles.length === 0}
            >
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Sélectionner un profil" />
              </SelectTrigger>
              <SelectContent>
                {profiles.map((profile) => (
                  <SelectItem key={profile.c_code_prl} value={profile.c_code_prl}>
                    {profile.c_libelle_prl}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              onClick={() => handleOpenDialog()} 
              className="gap-2"
              disabled={!selectedPlan || !selectedProfile}
            >
              <Plus className="h-4 w-4" />
              Ajouter une rubrique
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {currentRubrique ? "Modifier la rubrique" : "Ajouter une rubrique au profil"}
              </DialogTitle>
              <DialogDescription>
                {currentRubrique 
                  ? "Modifier les paramètres de la rubrique" 
                  : "Ajouter une nouvelle rubrique à ce profil"
                }
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              {!currentRubrique && (
                <div className="space-y-2">
                  <Label htmlFor="code">Code de la rubrique</Label>
                  <Input 
                    id="code" 
                    value={formData.code}
                    onChange={(e) => setFormData({...formData, code: e.target.value})}
                    placeholder="RUB001"
                  />
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="ordre">Ordre d'exécution</Label>
                <Input 
                  id="ordre" 
                  type="number"
                  value={formData.ordre}
                  onChange={(e) => setFormData({...formData, ordre: parseInt(e.target.value)})}
                />
              </div>
              <div className="flex items-center space-x-2">
                <Switch 
                  id="actif" 
                  checked={formData.actif}
                  onCheckedChange={(checked) => setFormData({...formData, actif: checked})}
                />
                <Label htmlFor="actif">Rubrique active</Label>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Annuler</Button>
              <Button onClick={handleSubmit}>Enregistrer</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="text-center py-4">Chargement des rubriques...</div>
      ) : !selectedPlan || !selectedProfile ? (
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground">
              Veuillez sélectionner un plan et un profil pour voir les rubriques associées.
            </p>
          </CardContent>
        </Card>
      ) : rubriques.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground">
              Aucune rubrique trouvée pour ce profil. Ajoutez une rubrique avec le bouton ci-dessus.
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="py-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Code rubrique</TableHead>
                  <TableHead>Ordre</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rubriques.map((rubrique) => (
                  <TableRow key={`${rubrique.c_code_rub}-${rubrique.c_code_prl}-${rubrique.c_code_plp}`}>
                    <TableCell className="font-medium">{rubrique.c_code_rub}</TableCell>
                    <TableCell>{rubrique.ordre || 1}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        rubrique.actif !== false ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {rubrique.actif !== false ? 'Active' : 'Inactive'}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleOpenDialog(rubrique)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(rubrique)}
                        >
                          <Trash className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
