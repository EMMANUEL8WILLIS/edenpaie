
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Edit, Trash } from "lucide-react";
import { toast } from "@/components/ui/use-toast";
import { Profile } from "@/types/supabase";
import { TypeBulletin } from "@/pages/bulletins/types";

const mockTypesBulletin = [
  {
    code: "STANDARD",
    libelle: "Bulletin Standard",
    description: "Affichage standard des informations essentielles du bulletin"
  },
  {
    code: "DETAILLE",
    libelle: "Bulletin Détaillé",
    description: "Affiche des informations supplémentaires comme l'ancienneté et les parts fiscales"
  },
  {
    code: "COMPLET",
    libelle: "Bulletin Complet",
    description: "Affiche toutes les informations disponibles, y compris les cumuls et le billetage"
  }
];

const mockProfils = [
  {
    c_code_prl: "CADRE",
    c_code_plp: "PAIE_STD",
    c_libelle_prl: "Cadres",
    c_code_tbull: "DETAILLE",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    c_code_prl: "OUVRIER",
    c_code_plp: "PAIE_STD",
    c_libelle_prl: "Ouvriers",
    c_code_tbull: "STANDARD",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export default function ProfilsTab() {
  const [profils, setProfils] = useState<Profile[]>([]);
  const [typesBulletin, setTypesBulletin] = useState<TypeBulletin[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentProfil, setCurrentProfil] = useState<Profile | null>(null);
  const [formData, setFormData] = useState({
    code: "",
    libelle: "",
    planPaie: "",
    typeBulletin: ""
  });

  useEffect(() => {
    // Dans une vraie application, nous chargerions les données depuis Supabase
    // Ici, nous utilisons des données mockées
    setTypesBulletin(mockTypesBulletin as TypeBulletin[]);
    setProfils(mockProfils as Profile[]);
    setIsLoading(false);
  }, []);

  const handleOpenDialog = (profil: Profile | null = null) => {
    if (profil) {
      setCurrentProfil(profil);
      setFormData({
        code: profil.c_code_prl,
        libelle: profil.c_libelle_prl,
        planPaie: profil.c_code_plp,
        typeBulletin: profil.c_code_tbull || ""
      });
    } else {
      setCurrentProfil(null);
      setFormData({
        code: "",
        libelle: "",
        planPaie: "PAIE_STD", // Valeur par défaut
        typeBulletin: "STANDARD" // Valeur par défaut
      });
    }
    setIsDialogOpen(true);
  };

  const handleSubmit = () => {
    // Dans une vraie application, nous enregistrerions les données dans Supabase
    // Ici, nous mettons simplement à jour l'état local
    const newProfil = {
      c_code_prl: formData.code,
      c_libelle_prl: formData.libelle,
      c_code_plp: formData.planPaie,
      c_code_tbull: formData.typeBulletin,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    if (currentProfil) {
      // Update
      setProfils(profils.map(p => p.c_code_prl === currentProfil.c_code_prl ? newProfil : p) as Profile[]);
      toast({ title: "Profil mis à jour avec succès" });
    } else {
      // Create
      setProfils([...profils, newProfil] as Profile[]);
      toast({ title: "Profil créé avec succès" });
    }
    setIsDialogOpen(false);
  };

  const handleDelete = (code: string) => {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le profil "${code}" ?`)) {
      setProfils(profils.filter(p => p.c_code_prl !== code) as Profile[]);
      toast({ title: "Profil supprimé avec succès" });
    }
  };

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-lg font-medium">Liste des profils</h2>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()} className="gap-2">
              <Plus className="h-4 w-4" />
              Nouveau profil
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{currentProfil ? "Modifier le profil" : "Nouveau profil"}</DialogTitle>
              <DialogDescription>
                {currentProfil 
                  ? "Modifier les informations du profil" 
                  : "Créer un nouveau profil pour une catégorie de personnel"
                }
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              {!currentProfil && (
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="code" className="text-right">Code</Label>
                  <Input 
                    id="code" 
                    value={formData.code}
                    onChange={(e) => setFormData({...formData, code: e.target.value})}
                    className="col-span-3"
                  />
                </div>
              )}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="libelle" className="text-right">Libellé</Label>
                <Input 
                  id="libelle" 
                  value={formData.libelle}
                  onChange={(e) => setFormData({...formData, libelle: e.target.value})}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="planPaie" className="text-right">Plan de paie</Label>
                <Select 
                  value={formData.planPaie}
                  onValueChange={(value) => setFormData({...formData, planPaie: value})}
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Sélectionner un plan de paie" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PAIE_STD">Plan de paie standard</SelectItem>
                    <SelectItem value="PAIE_CAD">Plan de paie cadres</SelectItem>
                    <SelectItem value="PAIE_TEMP">Plan de paie temporaires</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="typeBulletin" className="text-right">Type de bulletin</Label>
                <Select 
                  value={formData.typeBulletin}
                  onValueChange={(value) => setFormData({...formData, typeBulletin: value})}
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Sélectionner un type de bulletin" />
                  </SelectTrigger>
                  <SelectContent>
                    {typesBulletin.map(type => (
                      <SelectItem key={type.code} value={type.code}>
                        {type.libelle}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Annuler</Button>
              <Button onClick={handleSubmit} disabled={!formData.code || !formData.libelle}>Enregistrer</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="text-center py-4">Chargement des profils...</div>
      ) : profils.length === 0 ? (
        <div className="text-center py-8 border rounded-md bg-gray-50">
          <p className="text-muted-foreground">
            Aucun profil trouvé. Créez votre premier profil avec le bouton ci-dessus.
          </p>
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Code</TableHead>
              <TableHead>Libellé</TableHead>
              <TableHead>Plan de paie</TableHead>
              <TableHead>Type de bulletin</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {profils.map((profil) => (
              <TableRow key={profil.c_code_prl}>
                <TableCell className="font-medium">{profil.c_code_prl}</TableCell>
                <TableCell>{profil.c_libelle_prl}</TableCell>
                <TableCell>{profil.c_code_plp}</TableCell>
                <TableCell>
                  {typesBulletin.find(t => t.code === profil.c_code_tbull)?.libelle || profil.c_code_tbull || "Standard"}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleOpenDialog(profil)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(profil.c_code_prl)}
                    >
                      <Trash className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
