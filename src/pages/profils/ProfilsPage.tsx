
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import ProfilsTab from "./components/ProfilsTab";
import RubriqueProfilTab from "./components/RubriqueProfilTab";
import { ProfilsDataTable } from "./components/ProfilsDataTable";

export default function ProfilsPage() {
  const [activeTab, setActiveTab] = useState("profils");

  return (
    <div className="container mx-auto py-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Gestion des Profils</h1>
        <p className="text-muted-foreground mt-2">
          Gérez vos profils de paie et l'association des rubriques aux profils.
        </p>
      </div>

      <Tabs 
        defaultValue="profils" 
        value={activeTab} 
        onValueChange={setActiveTab}
        className="space-y-4"
      >
        <TabsList className="grid w-full grid-cols-3 lg:w-[600px]">
          <TabsTrigger value="profils">Profils</TabsTrigger>
          <TabsTrigger value="profils-grid">Grille intelligente</TabsTrigger>
          <TabsTrigger value="rubriques-profil">Rubriques par profil</TabsTrigger>
        </TabsList>
        
        <Card>
          <CardContent className="pt-6">
            <TabsContent value="profils" className="mt-0">
              <ProfilsTab />
            </TabsContent>
            
            <TabsContent value="profils-grid" className="mt-0">
              <ProfilsDataTable 
                profils={[]} 
                onEdit={() => {}}
                onDelete={() => {}}
                onDuplicate={() => {}}
              />
            </TabsContent>
            
            <TabsContent value="rubriques-profil" className="mt-0">
              <RubriqueProfilTab />
            </TabsContent>
          </CardContent>
        </Card>
      </Tabs>
    </div>
  );
}
