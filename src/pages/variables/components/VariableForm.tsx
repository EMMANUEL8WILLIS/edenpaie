
import React from "react";
import { DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export interface VariableFormData {
  code: string;
  libelle: string;
  type: string;
  source: string;
  description: string;
  valeur: string;
}

interface VariableFormProps {
  formData: VariableFormData;
  onClose: () => void;
  onSubmit: () => void;
  onChange: (field: keyof VariableFormData, value: string) => void;
}

export function VariableForm({ formData, onClose, onSubmit, onChange }: VariableFormProps) {
  return (
    <DialogContent className="sm:max-w-[525px]">
      <DialogHeader>
        <DialogTitle>Ajouter une nouvelle variable</DialogTitle>
        <DialogDescription>
          Créez une nouvelle variable pour l'utiliser dans vos formules de calcul.
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col space-y-1.5">
            <Label htmlFor="code">Code</Label>
            <Input 
              id="code" 
              placeholder="TAUX_HOR" 
              value={formData.code}
              onChange={(e) => onChange("code", e.target.value)}
            />
          </div>
          <div className="flex flex-col space-y-1.5">
            <Label htmlFor="type">Type</Label>
            <Select value={formData.type} onValueChange={(value) => onChange("type", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner un type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="monetaire">Monétaire (F CFA)</SelectItem>
                <SelectItem value="numerique">Numérique</SelectItem>
                <SelectItem value="pourcentage">Pourcentage</SelectItem>
                <SelectItem value="date">Date</SelectItem>
                <SelectItem value="texte">Texte</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="libelle">Libellé</Label>
          <Input 
            id="libelle" 
            placeholder="Taux horaire" 
            value={formData.libelle}
            onChange={(e) => onChange("libelle", e.target.value)}
          />
        </div>
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="source">Source</Label>
          <Select value={formData.source} onValueChange={(value) => onChange("source", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Sélectionner une source" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="employe">Employé</SelectItem>
              <SelectItem value="periode">Période</SelectItem>
              <SelectItem value="calcule">Calculé</SelectItem>
              <SelectItem value="constante">Constante</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="description">Description</Label>
          <Input 
            id="description" 
            placeholder="Description de la variable" 
            value={formData.description}
            onChange={(e) => onChange("description", e.target.value)}
          />
        </div>
        {formData.source === "constante" && (
          <div className="flex flex-col space-y-1.5">
            <Label htmlFor="valeur">Valeur par défaut</Label>
            <Input 
              id="valeur" 
              placeholder="Valeur de la constante" 
              value={formData.valeur}
              onChange={(e) => onChange("valeur", e.target.value)}
            />
            {formData.type === "monetaire" && <p className="text-xs text-muted-foreground mt-1">Montant en F CFA</p>}
          </div>
        )}
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={onClose}>Annuler</Button>
        <Button type="submit" onClick={onSubmit}>Enregistrer</Button>
      </DialogFooter>
    </DialogContent>
  );
}
