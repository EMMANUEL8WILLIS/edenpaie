
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { PlanPaie } from "@/types/supabase";
import { supabase } from "@/integrations/supabase/client";
import { Plus, Edit, Trash } from "lucide-react";
import { toast } from "@/components/ui/use-toast";
import { format } from "date-fns";

export default function PlansTab() {
  const [plans, setPlans] = useState<PlanPaie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentPlan, setCurrentPlan] = useState<PlanPaie | null>(null);
  const [formData, setFormData] = useState({
    code: "",
    societe: "",
    libelle: "",
    estParDefaut: false
  });

  useEffect(() => {
    fetchPlans();
  }, []);

  async function fetchPlans() {
    setIsLoading(true);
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
    } finally {
      setIsLoading(false);
    }
  }

  function handleOpenDialog(plan: PlanPaie | null = null) {
    if (plan) {
      setCurrentPlan(plan);
      setFormData({
        code: plan.c_code_plp,
        societe: plan.c_code_societe,
        libelle: plan.c_libelle_plp || "",
        estParDefaut: plan.b_paie_defaut || false
      });
    } else {
      setCurrentPlan(null);
      setFormData({
        code: "",
        societe: "",
        libelle: "",
        estParDefaut: false
      });
    }
    setIsDialogOpen(true);
  }

  async function handleSubmit() {
    try {
      if (currentPlan) {
        // Update
        const { error } = await supabase
          .from("t_plan_paie")
          .update({
            c_libelle_plp: formData.libelle,
            b_paie_defaut: formData.estParDefaut,
            d_modification_plp: new Date().toISOString()
          })
          .eq("c_code_plp", currentPlan.c_code_plp);

        if (error) throw error;
        toast({ title: "Plan de paie mis à jour avec succès" });
      } else {
        // Create
        const { error } = await supabase
          .from("t_plan_paie")
          .insert({
            c_code_plp: formData.code,
            c_code_societe: formData.societe,
            c_libelle_plp: formData.libelle,
            b_paie_defaut: formData.estParDefaut,
            d_creation_plp: new Date().toISOString()
          });

        if (error) throw error;
        toast({ title: "Plan de paie créé avec succès" });
      }

      setIsDialogOpen(false);
      fetchPlans();
    } catch (error: any) {
      toast({
        variant: "destructive", 
        title: "Erreur", 
        description: error.message
      });
    }
  }

  async function handleDelete(plan: PlanPaie) {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le plan "${plan.c_libelle_plp}" ?`)) {
      try {
        const { error } = await supabase
          .from("t_plan_paie")
          .delete()
          .eq("c_code_plp", plan.c_code_plp);

        if (error) throw error;
        toast({ title: "Plan de paie supprimé avec succès" });
        fetchPlans();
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
        <h2 className="text-xl font-semibold">Plans de paie</h2>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()} className="gap-2">
              <Plus className="h-4 w-4" />
              Nouveau plan
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{currentPlan ? "Modifier le plan" : "Nouveau plan de paie"}</DialogTitle>
              <DialogDescription>
                {currentPlan 
                  ? "Modifier les informations du plan de paie" 
                  : "Créer un nouveau plan de paie pour la gestion de la paie"
                }
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              {!currentPlan && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="code">Code du plan</Label>
                    <Input 
                      id="code" 
                      value={formData.code}
                      onChange={(e) => setFormData({...formData, code: e.target.value})}
                      placeholder="PLP001"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="societe">Code société</Label>
                    <Input 
                      id="societe" 
                      value={formData.societe}
                      onChange={(e) => setFormData({...formData, societe: e.target.value})}
                      placeholder="SOC001"
                    />
                  </div>
                </>
              )}
              <div className="space-y-2">
                <Label htmlFor="libelle">Libellé</Label>
                <Input 
                  id="libelle" 
                  value={formData.libelle}
                  onChange={(e) => setFormData({...formData, libelle: e.target.value})}
                  placeholder="Plan de paie standard"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Switch 
                  id="estParDefaut" 
                  checked={formData.estParDefaut}
                  onCheckedChange={(checked) => setFormData({...formData, estParDefaut: checked})}
                />
                <Label htmlFor="estParDefaut">Plan par défaut</Label>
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
        <div className="text-center py-4">Chargement des plans de paie...</div>
      ) : plans.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground">
              Aucun plan de paie trouvé. Créez votre premier plan avec le bouton ci-dessus.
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
                  <TableHead>Société</TableHead>
                  <TableHead>Libellé</TableHead>
                  <TableHead>Par défaut</TableHead>
                  <TableHead>Date création</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {plans.map((plan) => (
                  <TableRow key={plan.c_code_plp}>
                    <TableCell className="font-medium">{plan.c_code_plp}</TableCell>
                    <TableCell>{plan.c_code_societe}</TableCell>
                    <TableCell>{plan.c_libelle_plp}</TableCell>
                    <TableCell>{plan.b_paie_defaut ? "Oui" : "Non"}</TableCell>
                    <TableCell>
                      {plan.d_creation_plp 
                        ? format(new Date(plan.d_creation_plp), 'dd/MM/yyyy')
                        : "-"
                      }
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleOpenDialog(plan)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(plan)}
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
