
import { useState } from "react";
import { Dialog } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { VariablesHeader } from "./components/VariablesHeader";
import { VariablesContent } from "./components/VariablesContent";
import { VariableForm } from "./components/VariableForm";
import { VariablesDataTable } from "./components/VariablesDataTable";
import { useVariablesData } from "./hooks/useVariablesData";

export default function VariablesPage() {
  const {
    searchTerm,
    setSearchTerm,
    isDialogOpen,
    setIsDialogOpen,
    formData,
    handleChange,
    handleSubmit,
    filteredVariables
  } = useVariablesData();

  const [activeTab, setActiveTab] = useState("variables");

  const toggleDialog = () => {
    setIsDialogOpen(!isDialogOpen);
  };

  return (
    <div className="container mx-auto py-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Gestion des Variables</h1>
        <p className="text-muted-foreground mt-2">
          Gérez vos variables de paie et leurs paramètres.
        </p>
      </div>

      <Tabs 
        defaultValue="variables" 
        value={activeTab} 
        onValueChange={setActiveTab}
        className="space-y-4"
      >
        <TabsList className="grid w-full grid-cols-2 lg:w-[400px]">
          <TabsTrigger value="variables">Variables</TabsTrigger>
          <TabsTrigger value="variables-grid">Grille intelligente</TabsTrigger>
        </TabsList>
        
        <Card>
          <CardContent className="pt-6">
            <TabsContent value="variables" className="mt-0">
              <div className="flex flex-col space-y-6">
                <VariablesHeader 
                  onOpenDialog={toggleDialog} 
                  isDialogOpen={isDialogOpen} 
                />
                
                <VariablesContent 
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                  filteredVariables={filteredVariables}
                />
              </div>
            </TabsContent>
            
            <TabsContent value="variables-grid" className="mt-0">
              <VariablesDataTable 
                variables={filteredVariables} 
                onEdit={() => {}}
                onDelete={() => {}}
                onDuplicate={() => {}}
              />
            </TabsContent>
          </CardContent>
        </Card>
      </Tabs>
      
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <VariableForm 
          formData={formData}
          onClose={() => setIsDialogOpen(false)}
          onSubmit={handleSubmit}
          onChange={handleChange}
        />
      </Dialog>
    </div>
  );
}
