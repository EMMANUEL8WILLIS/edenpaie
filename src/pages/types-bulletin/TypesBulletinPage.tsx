
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { TypeBulletin } from "../bulletins/types";
import { Plus, Edit, Trash, FileText } from "lucide-react";
import { toast } from "@/components/ui/use-toast";

// Données mockées pour les types de bulletin
const mockTypesBulletin: TypeBulletin[] = [
  {
    code: "STANDARD",
    libelle: "Bulletin Standard",
    description: "Affichage standard des informations essentielles du bulletin",
    afficher_enfants: false,
    afficher_anciennete: false,
    afficher_type_contrat: false,
    afficher_parts_fiscales: false,
    afficher_part_patronale: false,
    afficher_date_embauche: true,
    afficher_cumuls: false,
    afficher_billetage: false
  },
  {
    code: "DETAILLE",
    libelle: "Bulletin Détaillé",
    description: "Affiche des informations supplémentaires sur le salarié",
    afficher_enfants: true,
    afficher_anciennete: true,
    afficher_type_contrat: true,
    afficher_parts_fiscales: true,
    afficher_part_patronale: true,
    afficher_date_embauche: true,
    afficher_cumuls: false,
    afficher_billetage: false
  },
  {
    code: "COMPLET",
    libelle: "Bulletin Complet",
    description: "Affiche toutes les informations disponibles",
    afficher_enfants: true,
    afficher_anciennete: true,
    afficher_type_contrat: true,
    afficher_parts_fiscales: true,
    afficher_part_patronale: true,
    afficher_date_embauche: true,
    afficher_cumuls: true,
    afficher_billetage: true
  }
];

export default function TypesBulletinPage() {
  const [typesBulletin, setTypesBulletin] = useState<TypeBulletin[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentType, setCurrentType] = useState<TypeBulletin | null>(null);
  const [formData, setFormData] = useState({
    code: "",
    libelle: "",
    description: "",
    afficher_enfants: false,
    afficher_anciennete: false,
    afficher_type_contrat: false,
    afficher_parts_fiscales: false,
    afficher_part_patronale: false,
    afficher_date_embauche: false,
    afficher_cumuls: false,
    afficher_billetage: false,
  });

  useEffect(() => {
    // Dans une vraie application, nous chargerions les données depuis Supabase
    // Ici, nous utilisons des données mockées
    setTypesBulletin(mockTypesBulletin);
    setIsLoading(false);
  }, []);

  function handleOpenDialog(type: TypeBulletin | null = null) {
    if (type) {
      setCurrentType(type);
      setFormData({
        code: type.code,
        libelle: type.libelle,
        description: type.description || "",
        afficher_enfants: type.afficher_enfants,
        afficher_anciennete: type.afficher_anciennete,
        afficher_type_contrat: type.afficher_type_contrat,
        afficher_parts_fiscales: type.afficher_parts_fiscales,
        afficher_part_patronale: type.afficher_part_patronale,
        afficher_date_embauche: type.afficher_date_embauche,
        afficher_cumuls: type.afficher_cumuls,
        afficher_billetage: type.afficher_billetage,
      });
    } else {
      setCurrentType(null);
      setFormData({
        code: "",
        libelle: "",
        description: "",
        afficher_enfants: false,
        afficher_anciennete: false,
        afficher_type_contrat: false,
        afficher_parts_fiscales: false,
        afficher_part_patronale: false,
        afficher_date_embauche: true,
        afficher_cumuls: false,
        afficher_billetage: false,
      });
    }
    setIsDialogOpen(true);
  }

  function handleSubmit() {
    try {
      const newType = {
        ...formData
      };
      
      if (currentType) {
        // Update
        setTypesBulletin(typesBulletin.map(t => t.code === currentType.code ? newType : t));
        toast({ title: "Type de bulletin mis à jour avec succès" });
      } else {
        // Create
        setTypesBulletin([...typesBulletin, newType]);
        toast({ title: "Type de bulletin créé avec succès" });
      }

      setIsDialogOpen(false);
    } catch (error: any) {
      toast({
        variant: "destructive", 
        title: "Erreur", 
        description: error.message
      });
    }
  }

  function handleDelete(type: TypeBulletin) {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le type de bulletin "${type.libelle}" ?`)) {
      try {
        setTypesBulletin(typesBulletin.filter(t => t.code !== type.code));
        toast({ title: "Type de bulletin supprimé avec succès" });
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
    <div className="container mx-auto py-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Types de Bulletins</h1>
        <p className="text-muted-foreground mt-2">
          Configurez les différents types de bulletins de paie et les informations qu'ils affichent.
        </p>
      </div>

      <div className="flex justify-end mb-4">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()} className="gap-2">
              <Plus className="h-4 w-4" />
              Nouveau type de bulletin
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>{currentType ? "Modifier le type de bulletin" : "Nouveau type de bulletin"}</DialogTitle>
              <DialogDescription>
                {currentType 
                  ? "Modifier les informations du type de bulletin" 
                  : "Créer un nouveau type de bulletin pour contrôler le niveau de détail affiché"
                }
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              {!currentType && (
                <div className="space-y-2">
                  <Label htmlFor="code">Code</Label>
                  <Input 
                    id="code" 
                    value={formData.code}
                    onChange={(e) => setFormData({...formData, code: e.target.value})}
                    placeholder="STD"
                  />
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="libelle">Libellé</Label>
                <Input 
                  id="libelle" 
                  value={formData.libelle}
                  onChange={(e) => setFormData({...formData, libelle: e.target.value})}
                  placeholder="Bulletin standard"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea 
                  id="description" 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Description du type de bulletin"
                  rows={2}
                />
              </div>
              
              <h3 className="font-medium text-sm text-gray-500 mt-2">Informations affichées</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Switch 
                    id="afficher_enfants"
                    checked={formData.afficher_enfants}
                    onCheckedChange={(checked) => setFormData({...formData, afficher_enfants: checked})}
                  />
                  <Label htmlFor="afficher_enfants">Nombre d'enfants</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Switch 
                    id="afficher_anciennete"
                    checked={formData.afficher_anciennete}
                    onCheckedChange={(checked) => setFormData({...formData, afficher_anciennete: checked})}
                  />
                  <Label htmlFor="afficher_anciennete">Ancienneté</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Switch 
                    id="afficher_type_contrat"
                    checked={formData.afficher_type_contrat}
                    onCheckedChange={(checked) => setFormData({...formData, afficher_type_contrat: checked})}
                  />
                  <Label htmlFor="afficher_type_contrat">Type de contrat</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Switch 
                    id="afficher_parts_fiscales"
                    checked={formData.afficher_parts_fiscales}
                    onCheckedChange={(checked) => setFormData({...formData, afficher_parts_fiscales: checked})}
                  />
                  <Label htmlFor="afficher_parts_fiscales">Parts fiscales</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Switch 
                    id="afficher_part_patronale"
                    checked={formData.afficher_part_patronale}
                    onCheckedChange={(checked) => setFormData({...formData, afficher_part_patronale: checked})}
                  />
                  <Label htmlFor="afficher_part_patronale">Part patronale</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Switch 
                    id="afficher_date_embauche"
                    checked={formData.afficher_date_embauche}
                    onCheckedChange={(checked) => setFormData({...formData, afficher_date_embauche: checked})}
                  />
                  <Label htmlFor="afficher_date_embauche">Date d'embauche</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Switch 
                    id="afficher_cumuls"
                    checked={formData.afficher_cumuls}
                    onCheckedChange={(checked) => setFormData({...formData, afficher_cumuls: checked})}
                  />
                  <Label htmlFor="afficher_cumuls">Cumuls</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Switch 
                    id="afficher_billetage"
                    checked={formData.afficher_billetage}
                    onCheckedChange={(checked) => setFormData({...formData, afficher_billetage: checked})}
                  />
                  <Label htmlFor="afficher_billetage">Billetage</Label>
                </div>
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
        <div className="text-center py-4">Chargement des types de bulletin...</div>
      ) : typesBulletin.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground">
              Aucun type de bulletin trouvé. Créez votre premier type avec le bouton ci-dessus.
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
                  <TableHead>Description</TableHead>
                  <TableHead>Niveau de détail</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {typesBulletin.map((type) => {
                  // Calcul du niveau de détail
                  const options = [
                    type.afficher_enfants,
                    type.afficher_anciennete,
                    type.afficher_type_contrat,
                    type.afficher_parts_fiscales,
                    type.afficher_part_patronale,
                    type.afficher_date_embauche,
                    type.afficher_cumuls,
                    type.afficher_billetage
                  ];
                  const detailLevel = options.filter(Boolean).length;
                  const maxDetail = options.length;
                  
                  return (
                    <TableRow key={type.code}>
                      <TableCell className="font-medium">{type.code}</TableCell>
                      <TableCell>{type.libelle}</TableCell>
                      <TableCell className="max-w-xs truncate">{type.description || "-"}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-24 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-blue-500" 
                              style={{ width: `${(detailLevel / maxDetail) * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-gray-500">{detailLevel}/{maxDetail}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleOpenDialog(type)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(type)}
                          >
                            <Trash className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
