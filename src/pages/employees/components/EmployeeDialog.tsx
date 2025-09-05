
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Form } from "@/components/ui/form";
import { Employee } from "../types";
import { useEmployeeForm } from "./employee-dialog/useEmployeeForm";
import { GeneralTab } from "./employee-dialog/GeneralTab";
import { PayrollTab } from "./employee-dialog/PayrollTab";
import { AddressTab } from "./employee-dialog/AddressTab";

interface EmployeeDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onEmployeeAdded: (employee: Employee) => void;
  employeeToEdit?: Employee;
}

export function EmployeeDialog({ 
  isOpen, 
  onOpenChange, 
  onEmployeeAdded,
  employeeToEdit 
}: EmployeeDialogProps) {
  const [activeTab, setActiveTab] = useState("general");
  
  const { form, isSubmitting, onSubmit } = useEmployeeForm({
    employeeToEdit,
    onEmployeeAdded,
    onOpenChange
  });

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[725px]">
        <DialogHeader>
          <DialogTitle>
            {employeeToEdit ? "Modifier un employé" : "Ajouter un nouvel employé"}
          </DialogTitle>
          <DialogDescription>
            Saisissez les informations de l'employé dans le formulaire ci-dessous.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="general">Général</TabsTrigger>
                <TabsTrigger value="paie">Paie</TabsTrigger>
                <TabsTrigger value="adresse">Adresse & Contact</TabsTrigger>
              </TabsList>
              
              <TabsContent value="general">
                <GeneralTab control={form.control} />
              </TabsContent>
              
              <TabsContent value="paie">
                <PayrollTab control={form.control} />
              </TabsContent>
              
              <TabsContent value="adresse">
                <AddressTab control={form.control} />
              </TabsContent>
            </Tabs>

            <DialogFooter className="mt-6">
              <Button variant="outline" type="button" onClick={() => onOpenChange(false)}>
                Annuler
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Enregistrement..." : "Enregistrer"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
