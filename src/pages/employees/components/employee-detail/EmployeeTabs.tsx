
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EmployeeInfo } from "./EmployeeInfo";
import { EmployeePayItemsForm } from "../EmployeePayItemsForm";
import { EmployeeBulletins } from "./EmployeeBulletins";
import { Employee, adaptEmployee } from "../../types";

interface EmployeeTabsProps {
  employee: Employee;
}

export function EmployeeTabs({ employee }: EmployeeTabsProps) {
  const [activeTab, setActiveTab] = useState("infos");
  const adaptedEmployee = adaptEmployee(employee);
  
  return (
    <Tabs value={activeTab} onValueChange={setActiveTab}>
      <TabsList className="mb-6">
        <TabsTrigger value="infos">Informations</TabsTrigger>
        <TabsTrigger value="paie">Éléments de paie</TabsTrigger>
        <TabsTrigger value="bulletins">Bulletins de paie</TabsTrigger>
        <TabsTrigger value="conges">Congés</TabsTrigger>
      </TabsList>
      
      <TabsContent value="infos">
        <EmployeeInfo employee={employee} />
      </TabsContent>
      
      <TabsContent value="paie">
        <EmployeePayItemsForm 
          employeId={adaptedEmployee.matricule}
          employeName={`${adaptedEmployee.prenom} ${adaptedEmployee.nom}`}
        />
      </TabsContent>
      
      <TabsContent value="bulletins">
        <EmployeeBulletins employee={employee} />
      </TabsContent>
      
      <TabsContent value="conges">
        <div className="text-center text-muted-foreground py-8">
          Aucun congé enregistré pour cet employé
        </div>
      </TabsContent>
    </Tabs>
  );
}
