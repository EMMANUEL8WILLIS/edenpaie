
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import RubriquesTab from "./components/RubriquesTab";
import { RubriquesDataTable } from "./components/RubriquesDataTable";

export default function RubriquesPage() {
  const [activeTab, setActiveTab] = useState("rubriques");

  return (
    <div className="container mx-auto py-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Gestion des Rubriques</h1>
        <p className="text-muted-foreground mt-2">
          Gérez vos rubriques de paie et leurs paramètres de calcul.
        </p>
      </div>

      <Tabs 
        defaultValue="rubriques" 
        value={activeTab} 
        onValueChange={setActiveTab}
        className="space-y-4"
      >
        <TabsList className="grid w-full grid-cols-2 lg:w-[400px]">
          <TabsTrigger value="rubriques">Rubriques</TabsTrigger>
          <TabsTrigger value="rubriques-grid">Grille intelligente</TabsTrigger>
        </TabsList>
        
        <Card>
          <CardContent className="pt-6">
            <TabsContent value="rubriques" className="mt-0">
              <RubriquesTab />
            </TabsContent>
            
            <TabsContent value="rubriques-grid" className="mt-0">
              <RubriquesDataTable 
                rubriques={[]} 
                onEdit={() => {}}
                onDelete={() => {}}
                onDuplicate={() => {}}
              />
            </TabsContent>
          </CardContent>
        </Card>
      </Tabs>
    </div>
  );
}
