
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCompanySettings } from "@/pages/bulletins/hooks/useCompanySettings";
import { useToast } from "@/components/ui/use-toast";
import { PayrollSettingsTab } from "./PayrollSettingsTab";

export default function SettingsPage() {
  const { companySettings, setCompanySettings } = useCompanySettings();
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(companySettings.logo || null);
  const { toast } = useToast();

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setLogoFile(file);
      
      // Créer un aperçu du logo
      const reader = new FileReader();
      reader.onload = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSettingsChange = (key: keyof typeof companySettings, value: string) => {
    setCompanySettings({
      ...companySettings,
      [key]: value
    });
  };

  const saveSettings = () => {
    // Enregistrer les paramètres dans localStorage
    if (logoPreview) {
      companySettings.logo = logoPreview;
    }
    
    localStorage.setItem('companySettings', JSON.stringify(companySettings));
    
    toast({
      title: "Paramètres enregistrés",
      description: "Les paramètres de l'entreprise ont été enregistrés avec succès."
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Paramètres</h1>
        <p className="text-gray-500 mt-1">Configurez les paramètres de l'application</p>
      </div>
      
      <Tabs defaultValue="company">
        <TabsList>
          <TabsTrigger value="company">Entreprise</TabsTrigger>
          <TabsTrigger value="users">Utilisateurs</TabsTrigger>
          <TabsTrigger value="payroll">Paie</TabsTrigger>
          <TabsTrigger value="system">Système</TabsTrigger>
        </TabsList>
        
        <TabsContent value="company">
          <Card>
            <CardHeader>
              <CardTitle>Paramètres de l'entreprise</CardTitle>
              <CardDescription>
                Configurez les informations de votre entreprise qui apparaîtront sur les documents officiels
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="company-name">Nom de l'entreprise</Label>
                  <Input 
                    id="company-name" 
                    value={companySettings.name}
                    onChange={(e) => handleSettingsChange('name', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company-phone">Téléphone</Label>
                  <Input 
                    id="company-phone" 
                    value={companySettings.phone}
                    onChange={(e) => handleSettingsChange('phone', e.target.value)}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="company-address">Adresse</Label>
                <Input 
                  id="company-address" 
                  value={companySettings.address}
                  onChange={(e) => handleSettingsChange('address', e.target.value)}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="company-email">Email</Label>
                  <Input 
                    id="company-email" 
                    type="email"
                    value={companySettings.email}
                    onChange={(e) => handleSettingsChange('email', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company-website">Site web</Label>
                  <Input 
                    id="company-website" 
                    value={companySettings.website}
                    onChange={(e) => handleSettingsChange('website', e.target.value)}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="company-tax-id">N° d'identification fiscale</Label>
                  <Input 
                    id="company-tax-id" 
                    value={companySettings.taxId}
                    onChange={(e) => handleSettingsChange('taxId', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company-reg-number">N° d'immatriculation</Label>
                  <Input 
                    id="company-reg-number" 
                    value={companySettings.registrationNumber}
                    onChange={(e) => handleSettingsChange('registrationNumber', e.target.value)}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="company-logo">Logo de l'entreprise</Label>
                <div className="flex items-center gap-4">
                  <Input 
                    id="company-logo" 
                    type="file" 
                    accept="image/*"
                    onChange={handleLogoChange}
                  />
                  {logoPreview && (
                    <div className="h-16 w-32 border rounded p-1 flex items-center justify-center">
                      <img 
                        src={logoPreview} 
                        alt="Aperçu du logo" 
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex justify-end mt-4">
                <Button onClick={saveSettings}>
                  Enregistrer les paramètres
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle>Gestion des utilisateurs</CardTitle>
              <CardDescription>
                Ajoutez et gérez les utilisateurs du système
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center py-8 text-muted-foreground">
                La gestion des utilisateurs sera disponible prochainement
              </p>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="payroll">
          <PayrollSettingsTab />
        </TabsContent>
        
        <TabsContent value="system">
          <Card>
            <CardHeader>
              <CardTitle>Paramètres système</CardTitle>
              <CardDescription>
                Configurez les paramètres techniques de l'application
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center py-8 text-muted-foreground">
                Les paramètres système seront disponibles prochainement
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
