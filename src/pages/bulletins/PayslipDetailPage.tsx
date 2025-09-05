
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { PayslipPrintView } from "./components/PayslipPrintView";
import { PayslipScreenView } from "./components/PayslipScreenView";
import { PayslipHeader } from "./components/PayslipHeader";
import { useCompanySettings } from "./hooks/useCompanySettings";
import { printPayslip } from "./utils/printUtils";
import { 
  samplePayslipData, 
  calculerSalaireBrut, 
  calculerTotalRetenues, 
  calculerNetAPayer,
  calculerNetImposable
} from "./data/payslipsData";
import { Payslip } from "./types";
import { useEffect, useState } from "react";

export default function PayslipDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const employeId = searchParams.get("employeId");
  const navigate = useNavigate();
  
  // Dans une application réelle, nous chargerions les données depuis une API
  // Pour l'instant, nous utilisons les données d'exemple
  const [payslipData, setPayslipData] = useState<Payslip | null>(null);
  const { companySettings } = useCompanySettings();
  
  useEffect(() => {
    // Simuler un chargement de données
    if (samplePayslipData) {
      // Recalcul des totaux en fonction des rubriques
      const payslip = {
        ...samplePayslipData,
        totalGains: calculerSalaireBrut(samplePayslipData.rubriques),
        totalRetenues: calculerTotalRetenues(samplePayslipData.rubriques),
        netAPayer: calculerNetAPayer(samplePayslipData.rubriques)
      };
      
      // Vérifier si le net imposable est présent dans les rubriques
      const hasNetImposable = payslip.rubriques.some(r => r.categorie === "net_imposable");
      
      // Si non présent, ajouter une rubrique pour le net imposable
      if (!hasNetImposable) {
        const netImposable = calculerNetImposable(payslip.rubriques);
        const newRubriques = [...payslip.rubriques];
        
        // Trouver la position après la dernière cotisation
        const lastCotisationIndex = newRubriques
          .map((r, i) => r.categorie === "cotisation" ? i : -1)
          .filter(i => i !== -1)
          .pop() || 0;
        
        // Insérer le net imposable après les cotisations et avant les impôts
        newRubriques.splice(lastCotisationIndex + 1, 0, {
          code: "NET_IMP",
          libelle: "Salaire net imposable",
          montant: netImposable,
          type: "gain",
          categorie: "net_imposable"
        });
        
        // Mettre à jour les bases de calcul des impôts pour utiliser le net imposable
        const updatedRubriques = newRubriques.map(r => {
          if (r.categorie === "impot") {
            return { ...r, base: netImposable };
          }
          return r;
        });
        
        payslip.rubriques = updatedRubriques;
      }
      
      setPayslipData(payslip);
    }
  }, [id]);
  
  const handlePrint = () => {
    if (payslipData) {
      printPayslip(payslipData, companySettings);
    }
  };

  const goBack = () => {
    navigate('/bulletins');
  };
  
  if (!payslipData) {
    return <div>Bulletin non trouvé</div>;
  }

  return (
    <div className="space-y-6">
      <PayslipHeader 
        payslip={payslipData} 
        onPrint={handlePrint} 
        onGoBack={goBack} 
      />

      <Card className="mt-6">
        <CardContent className="p-6">
          <div id="payslip-print-container" className="hidden">
            <PayslipPrintView payslip={payslipData} companySettings={companySettings} />
          </div>
          
          {/* Version affichée à l'écran - mêmes données mais formatage différent */}
          <PayslipScreenView payslip={payslipData} companySettings={companySettings} />
        </CardContent>
      </Card>
    </div>
  );
}
