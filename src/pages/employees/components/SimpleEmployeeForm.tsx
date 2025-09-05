
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Employee } from '../types';

const employeeSchema = z.object({
  c_matric: z.string().min(1, "Le matricule est obligatoire"),
  c_nom: z.string().min(1, "Le nom est obligatoire"),
  c_prenom: z.string().min(1, "Le prénom est obligatoire"),
  c_emploi: z.string().min(1, "L'emploi est obligatoire"),
  c_categorie: z.string().min(1, "La catégorie est obligatoire"),
  c_departement: z.string().min(1, "Le département est obligatoire"),
  c_email: z.string().email("Email invalide").optional().or(z.literal("")),
  c_telephone: z.string().optional(),
  d_entree_ctr: z.string().min(1, "La date d'embauche est obligatoire"),
  d_naissance: z.string().optional(),
  m_salbas: z.number().min(0, "Le salaire doit être positif"),
  c_situation_fam: z.string().optional(),
  n_enfants: z.number().min(0).optional(),
  b_actif: z.boolean().default(true)
});

type EmployeeFormData = z.infer<typeof employeeSchema>;

interface SimpleEmployeeFormProps {
  employee?: Employee;
  onSubmit: (data: EmployeeFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

const categories = ["Direction", "Cadre", "Agent de Maîtrise", "Employé", "Ouvrier"];
const departements = [
  "Direction Générale", "Commercial", "Finance & Comptabilité", "Ressources Humaines",
  "Production", "Qualité", "Logistique", "Informatique", "Administration", "Sécurité"
];
const emplois = [
  "Directeur Général", "Directeur Commercial", "Directeur Financier", "Directeur RH",
  "Chef Comptable", "Comptable", "Assistant Comptable", "Responsable Commercial",
  "Commercial", "Technicien", "Ouvrier", "Assistant", "Agent de Sécurité"
];
const situationsFamiliales = ["Célibataire", "Marié(e)", "Divorcé(e)", "Veuf(ve)"];

export function SimpleEmployeeForm({ 
  employee, 
  onSubmit, 
  onCancel, 
  isLoading = false 
}: SimpleEmployeeFormProps) {
  const form = useForm<EmployeeFormData>({
    resolver: zodResolver(employeeSchema),
    defaultValues: {
      c_matric: employee?.c_matric || '',
      c_nom: employee?.c_nom || '',
      c_prenom: employee?.c_prenom || '',
      c_emploi: employee?.c_emploi || '',
      c_categorie: employee?.c_categorie || '',
      c_departement: employee?.c_departement || '',
      c_email: employee?.c_email || '',
      c_telephone: employee?.c_telephone || '',
      d_entree_ctr: employee?.d_entree_ctr || '',
      d_naissance: employee?.d_naissance || '',
      m_salbas: employee?.m_salbas || 0,
      c_situation_fam: employee?.c_situation_fam || '',
      n_enfants: employee?.n_enfants || 0,
      b_actif: employee?.b_actif ?? true
    }
  });

  const handleSubmit = (data: EmployeeFormData) => {
    onSubmit(data);
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>
          {employee ? 'Modifier l\'employé' : 'Nouvel employé'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            {/* Informations personnelles */}
            <div>
              <h3 className="text-lg font-medium mb-4">Informations personnelles</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="c_matric"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Matricule *</FormLabel>
                      <FormControl>
                        <Input {...field} disabled={!!employee} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="c_nom"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nom *</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="c_prenom"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Prénom *</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="d_naissance"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Date de naissance</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="c_situation_fam"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Situation familiale</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {situationsFamiliales.map(situation => (
                            <SelectItem key={situation} value={situation}>
                              {situation}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="n_enfants"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nombre d'enfants</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          min="0"
                          {...field}
                          onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <Separator />

            {/* Contact */}
            <div>
              <h3 className="text-lg font-medium mb-4">Contact</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="c_email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input type="email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="c_telephone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Téléphone</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <Separator />

            {/* Informations professionnelles */}
            <div>
              <h3 className="text-lg font-medium mb-4">Informations professionnelles</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="c_emploi"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Emploi *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner un emploi" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {emplois.map(emploi => (
                            <SelectItem key={emploi} value={emploi}>
                              {emploi}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="c_categorie"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Catégorie *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner une catégorie" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {categories.map(categorie => (
                            <SelectItem key={categorie} value={categorie}>
                              {categorie}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="c_departement"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Département *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner un département" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {departements.map(dept => (
                            <SelectItem key={dept} value={dept}>
                              {dept}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="d_entree_ctr"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Date d'embauche *</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="m_salbas"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Salaire de base (F CFA) *</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          min="0"
                          {...field}
                          onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <Separator />

            {/* Actions */}
            <div className="flex justify-end gap-4">
              <Button type="button" variant="outline" onClick={onCancel}>
                Annuler
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Enregistrement...' : 'Enregistrer'}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
