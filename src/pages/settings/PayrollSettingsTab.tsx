
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TauxCotisationsForm } from "./components/TauxCotisationsForm";

export function PayrollSettingsTab() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Paramètres de paie</h2>
        <p className="text-muted-foreground">
          Configurez les éléments de calcul pour la paie
        </p>
      </div>
      
      <Tabs defaultValue="taux">
        <TabsList>
          <TabsTrigger value="taux">Taux de cotisations</TabsTrigger>
          <TabsTrigger value="formules">Formules de calcul</TabsTrigger>
          <TabsTrigger value="autres">Autres paramètres</TabsTrigger>
        </TabsList>
        
        <TabsContent value="taux" className="pt-4">
          <TauxCotisationsForm />
        </TabsContent>
        
        <TabsContent value="formules" className="pt-4">
          <div className="text-center py-8 border rounded-md">
            Configuration des formules de calcul à venir
          </div>
        </TabsContent>
        
        <TabsContent value="autres" className="pt-4">
          <div className="text-center py-8 border rounded-md">
            Autres paramètres à venir
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
