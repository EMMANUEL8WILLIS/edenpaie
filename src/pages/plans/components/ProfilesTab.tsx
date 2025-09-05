
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PlanPaie, Profile } from "@/types/supabase";
import { supabase } from "@/integrations/supabase/client";
import { Plus, Edit, Trash } from "lucide-react";
import { toast } from "@/components/ui/use-toast";
import { format } from "date-fns";

export default function ProfilesTab() {
  const [plans, setPlans] = useState<PlanPaie[]>([]);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentProfile, setCurrentProfile] = useState<Profile | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    code: "",
    planCode: "",
    libelle: "",
    codeBulletin: "",
    commentaire: "",
    categorieDucs: "",
    regularisation: ""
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
        if (data.length > 0) {
          setSelectedPlan(data[0].c_code_plp);
        }
      }
    } catch (error) {
      console.error("Exception while fetching plans:", error);
    }
  }

  async function fetchProfiles(planCode: string) {
    setIsLoading(true);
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
      }
    } catch (error) {
      console.error("Exception while fetching profiles:", error);
    } finally {
      setIsLoading(false);
    }
  }

  function handleOpenDialog(profile: Profile | null = null) {
    if (profile) {
      setCurrentProfile(profile);
      setFormData({
        code: profile.c_code_prl,
        planCode: profile.c_code_plp,
        libelle: profile.c_libelle_prl,
        codeBulletin: profile.c_code_tbull || "",
        commentaire: profile.l_com_prl || "",
        categorieDucs: profile.c_categ_ducs || "",
        regularisation: profile.c_regularisation || ""
      });
    } else {
      setCurrentProfile(null);
      setFormData({
        code: "",
        planCode: selectedPlan || "",
        libelle: "",
        codeBulletin: "",
        commentaire: "",
        categorieDucs: "",
        regularisation: ""
      });
    }
    setIsDialogOpen(true);
  }

  async function handleSubmit() {
    try {
      if (currentProfile) {
        // Update
        const { error } = await supabase
          .from("t_profil")
          .update({
            c_libelle_prl: formData.libelle,
            c_code_tbull: formData.codeBulletin,
            l_com_prl: formData.commentaire,
            c_categ_ducs: formData.categorieDucs,
            c_regularisation: formData.regularisation,
            d_modification_prl: new Date().toISOString()
          })
          .eq("c_code_prl", currentProfile.c_code_prl)
          .eq("c_code_plp", currentProfile.c_code_plp);

        if (error) throw error;
        toast({ title: "Profil mis à jour avec succès" });
      } else {
        // Create
        const { error } = await supabase
          .from("t_profil")
          .insert({
            c_code_prl: formData.code,
            c_code_plp: formData.planCode,
            c_libelle_prl: formData.libelle,
            c_code_tbull: formData.codeBulletin,
            l_com_prl: formData.commentaire,
            c_categ_ducs: formData.categorieDucs,
            c_regularisation: formData.regularisation,
            d_creation_prl: new Date().toISOString()
          });

        if (error) throw error;
        toast({ title: "Profil créé avec succès" });
      }

      setIsDialogOpen(false);
      fetchProfiles(selectedPlan!);
    } catch (error: any) {
      toast({
        variant: "destructive", 
        title: "Erreur", 
        description: error.message
      });
    }
  }

  async function handleDelete(profile: Profile) {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le profil "${profile.c_libelle_prl}" ?`)) {
      try {
        const { error } = await supabase
          .from("t_profil")
          .delete()
          .eq("c_code_prl", profile.c_code_prl)
          .eq("c_code_plp", profile.c_code_plp);

        if (error) throw error;
        toast({ title: "Profil supprimé avec succès" });
        fetchProfiles(selectedPlan!);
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
          <h2 className="text-xl font-semibold">Profils</h2>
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
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()} className="gap-2">
              <Plus className="h-4 w-4" />
              Nouveau profil
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[550px]">
            <DialogHeader>
              <DialogTitle>{currentProfile ? "Modifier le profil" : "Nouveau profil"}</DialogTitle>
              <DialogDescription>
                {currentProfile 
                  ? "Modifier les informations du profil" 
                  : "Créer un nouveau profil pour la gestion de la paie"
                }
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              {!currentProfile && (
                <div className="space-y-2">
                  <Label htmlFor="code">Code du profil</Label>
                  <Input 
                    id="code" 
                    value={formData.code}
                    onChange={(e) => setFormData({...formData, code: e.target.value})}
                    placeholder="PRF001"
                  />
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="libelle">Libellé</Label>
                <Input 
                  id="libelle" 
                  value={formData.libelle}
                  onChange={(e) => setFormData({...formData, libelle: e.target.value})}
                  placeholder="Profil standard"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="codeBulletin">Code bulletin</Label>
                <Input 
                  id="codeBulletin" 
                  value={formData.codeBulletin}
                  onChange={(e) => setFormData({...formData, codeBulletin: e.target.value})}
                  placeholder="BULL001"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="categorieDucs">Catégorie DUCS</Label>
                <Input 
                  id="categorieDucs" 
                  value={formData.categorieDucs}
                  onChange={(e) => setFormData({...formData, categorieDucs: e.target.value})}
                  placeholder="DUCS"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="regularisation">Régularisation</Label>
                <Input 
                  id="regularisation" 
                  value={formData.regularisation}
                  onChange={(e) => setFormData({...formData, regularisation: e.target.value})}
                  placeholder="REG"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="commentaire">Commentaire</Label>
                <Textarea 
                  id="commentaire" 
                  value={formData.commentaire}
                  onChange={(e) => setFormData({...formData, commentaire: e.target.value})}
                  placeholder="Commentaire sur le profil"
                  rows={3}
                />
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
        <div className="text-center py-4">Chargement des profils...</div>
      ) : profiles.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground">
              Aucun profil trouvé. Créez votre premier profil avec le bouton ci-dessus.
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="py-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Code</TableHead>
                  <TableHead>Libellé</TableHead>
                  <TableHead>Bulletin</TableHead>
                  <TableHead>DUCS</TableHead>
                  <TableHead>Date création</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {profiles.map((profile) => (
                  <TableRow key={`${profile.c_code_prl}-${profile.c_code_plp}`}>
                    <TableCell className="font-medium">{profile.c_code_prl}</TableCell>
                    <TableCell>{profile.c_libelle_prl}</TableCell>
                    <TableCell>{profile.c_code_tbull || "-"}</TableCell>
                    <TableCell>{profile.c_categ_ducs || "-"}</TableCell>
                    <TableCell>
                      {profile.d_creation_prl 
                        ? format(new Date(profile.d_creation_prl), 'dd/MM/yyyy')
                        : "-"
                      }
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleOpenDialog(profile)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(profile)}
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
