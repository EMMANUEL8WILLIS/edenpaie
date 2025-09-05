
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, FileText } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "react-router-dom";
import { samplePayslipData } from "./data/payslipsData";
import { NewPayslipDialog } from "./components/NewPayslipDialog";
import { GenerateSamplePayslipsButton } from "./components/GenerateSamplePayslipsButton";
import { BulletinsSmartGrid } from "./components/BulletinsSmartGrid";
import { BulletinsDataTable } from "./components/BulletinsDataTable";

export default function BulletinsPage() {
  const navigate = useNavigate();
  
  // Dans une application réelle, nous chargerions les données depuis la API
  const storedPayslips = localStorage.getItem("payslips");
  const savedPayslips = storedPayslips ? JSON.parse(storedPayslips) : [];
  
  // Combiner les bulletins d'exemple avec les bulletins sauvegardés
  const bulletins = [samplePayslipData, ...savedPayslips];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Bulletins de paie</h1>
          <p className="text-gray-500 mt-1">Gérez les bulletins de paie de vos employés</p>
        </div>
        <div className="flex gap-2">
          <GenerateSamplePayslipsButton />
          <NewPayslipDialog />
        </div>
      </div>

      <Tabs defaultValue="smart-grid">
        <div className="flex justify-between items-center mb-4">
          <TabsList>
            <TabsTrigger value="smart-grid">Détails Bulletins</TabsTrigger>
            <TabsTrigger value="data-table">Liste des Bulletins</TabsTrigger>
            <TabsTrigger value="calendar">Calendrier</TabsTrigger>
            <TabsTrigger value="stats">Statistiques</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="smart-grid" className="space-y-4">
          <BulletinsSmartGrid bulletins={bulletins} />
        </TabsContent>

        <TabsContent value="data-table" className="space-y-4">
          <BulletinsDataTable bulletins={bulletins} />
        </TabsContent>

        <TabsContent value="calendar">
          <Card>
            <CardContent className="p-8">
              <div className="text-center text-gray-500">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium">Vue calendrier</p>
                <p className="text-sm mt-2">
                  La vue calendrier sera disponible prochainement
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="stats">
          <Card>
            <CardContent className="p-8">
              <div className="text-center text-gray-500">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium">Statistiques</p>
                <p className="text-sm mt-2">
                  Les statistiques seront disponibles prochainement
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
