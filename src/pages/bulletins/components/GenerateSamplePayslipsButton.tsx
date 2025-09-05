
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { generatePayslipData } from "../utils/payslipCalculationService";
import { useEmployeeData } from "@/pages/employees/hooks/useEmployeeData";
import { adaptEmployee } from "@/pages/employees/types";
import { Loader2, FileText } from "lucide-react";

export function GenerateSamplePayslipsButton() {
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();
  const { employees, loadEmployees } = useEmployeeData();

  const generateSamplePayslips = async () => {
    try {
      setIsGenerating(true);
      
      // Recharger les employés pour avoir les données les plus récentes
      await loadEmployees();
      
      // Prendre les 5 premiers employés actifs de la base de données
      const activeEmployees = employees
        .filter(emp => emp.b_actif)
        .slice(0, 5)
        .map(adaptEmployee);

      if (activeEmployees.length === 0) {
        toast({
          title: "Aucun employé",
          description: "Aucun employé actif trouvé dans la base de données.",
          variant: "destructive",
        });
        return;
      }

      const payslips = [];
      
      for (const employee of activeEmployees) {
        console.log(`Génération du bulletin pour ${employee.prenom} ${employee.nom}...`);
        
        const payslip = await generatePayslipData(
          {
            id: employee.id,
            matricule: employee.matricule,
            nom: employee.nom,
            prenom: employee.prenom,
            fonction: employee.fonction,
            departement: employee.departement,
            salaire: employee.salaire,
            dateEmbauche: employee.dateEmbauche
          },
          "Janvier 2025",
          "2025-01-01",
          "2025-01-31",
          "2025-02-05"
        );
        
        payslips.push(payslip);
      }

      // Sauvegarder les bulletins générés dans localStorage
      const existingPayslips = JSON.parse(localStorage.getItem("payslips") || "[]");
      const updatedPayslips = [...existingPayslips, ...payslips];
      localStorage.setItem("payslips", JSON.stringify(updatedPayslips));
      
      toast({
        title: "Bulletins générés",
        description: `${payslips.length} bulletins de paie ont été générés avec succès pour les employés de la base de données.`,
      });
      
      // Recharger la page pour afficher les nouveaux bulletins
      window.location.reload();
      
    } catch (error) {
      console.error("Erreur lors de la génération des bulletins:", error);
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de la génération des bulletins.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Button 
      onClick={generateSamplePayslips}
      disabled={isGenerating}
      className="gap-2"
    >
      {isGenerating ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Génération...
        </>
      ) : (
        <>
          <FileText className="h-4 w-4" />
          Générer des bulletins d'exemple
        </>
      )}
    </Button>
  );
}
