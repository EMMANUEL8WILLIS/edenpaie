
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import PlansTab from "./components/PlansTab";
import ProfilesTab from "./components/ProfilesTab";
import RubriqueProfileTab from "./components/RubriqueProfileTab";
import { PlansDataTable } from "./components/PlansDataTable";

export default function PlansPage() {
  const [activeTab, setActiveTab] = useState("plans");

  return (
    <div className="container mx-auto py-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Gestion des Plans de Paie</h1>
        <p className="text-muted-foreground mt-2">
          Gérez vos plans de paie, profils et l'association des rubriques aux profils.
        </p>
      </div>

      <Tabs 
        defaultValue="plans" 
        value={activeTab} 
        onValueChange={setActiveTab}
        className="space-y-4"
      >
        <TabsList className="grid w-full grid-cols-4 lg:w-[800px]">
          <TabsTrigger value="plans">Plans de paie</TabsTrigger>
          <TabsTrigger value="plans-grid">Grille intelligente</TabsTrigger>
          <TabsTrigger value="profiles">Profils</TabsTrigger>
          <TabsTrigger value="rubriques-profile">Rubriques par profil</TabsTrigger>
        </TabsList>
        
        <Card>
          <CardContent className="pt-6">
            <TabsContent value="plans" className="mt-0">
              <PlansTab />
            </TabsContent>
            
            <TabsContent value="plans-grid" className="mt-0">
              <PlansDataTable 
                plans={[]} 
                onEdit={() => {}}
                onDelete={() => {}}
                onDuplicate={() => {}}
              />
            </TabsContent>
            
            <TabsContent value="profiles" className="mt-0">
              <ProfilesTab />
            </TabsContent>
            
            <TabsContent value="rubriques-profile" className="mt-0">
              <RubriqueProfileTab />
            </TabsContent>
          </CardContent>
        </Card>
      </Tabs>
    </div>
  );
}
