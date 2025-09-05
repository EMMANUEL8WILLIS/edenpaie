
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { CompanySettings, Payslip } from "../types";
import { PayslipHeader } from "./print/PayslipHeader";
import { PayslipEmployeeDetails } from "./print/PayslipEmployeeDetails";
import { PayslipTableHeader } from "./print/PayslipTableHeader";
import { PayslipSalarySection } from "./print/PayslipSalarySection";
import { PayslipDeductionsSection } from "./print/PayslipDeductionsSection";
import { PayslipNetImposableSection } from "./print/PayslipNetImposableSection";
import { PayslipTaxSection } from "./print/PayslipTaxSection";
import { PayslipforfaitSection } from "./print/PayslipforfaitSection";
import { PayslipremboursementSection } from "./print/PayslipremboursementSection";
import { PayslipNetSection } from "./print/PayslipNetSection";
import { PayslipSignatures } from "./print/PayslipSignatures";
import { PayslipFooter } from "./print/PayslipFooter";
import { PayslipVerticalLines } from "./print/PayslipVerticalLines";
import { PayslipStyles } from "./print/PayslipStyles";

interface PayslipPrintViewProps {
  payslip: Payslip;
  companySettings: CompanySettings;
}

export function PayslipPrintView({ payslip, companySettings }: PayslipPrintViewProps) {
  // Organisation des rubriques par section
  const salairesEtPrimes = payslip.rubriques.filter(r => 
    ["salaire_base", "prime", "avantage"].includes(r.categorie)
  );
  
  const brut = payslip.rubriques.find(r => r.categorie === "brut");
  
  const cotisations = payslip.rubriques.filter(r => 
    r.categorie === "cotisation"
  );
  
  const netImposable = payslip.rubriques.find(r => r.categorie === "net_imposable");
  
  const impots = payslip.rubriques.filter(r => 
    r.categorie === "impot"
  );

  return (
    <div className="print-container">
      <PayslipHeader companySettings={companySettings} />
      
      <h2 className="text-center mb-4">BULLETIN DE PAIE</h2>
      <p className="text-center mb-6">Période: {payslip.periode} | Date de paiement: {format(new Date(payslip.datePaiement), 'dd MMMM yyyy', { locale: fr })}</p>
      
      <PayslipEmployeeDetails payslip={payslip} />
      
      <div className="section payslip-table-container">
        <table className="payslip-table">
          <PayslipTableHeader />
          <tbody>
            <PayslipSalarySection salairesEtPrimes={salairesEtPrimes} brut={brut} />
            <PayslipDeductionsSection cotisations={cotisations} />
            <PayslipNetImposableSection netImposable={netImposable} />
            <PayslipTaxSection impots={impots} />
            <PayslipforfaitSection payslip={payslip} />
            <PayslipremboursementSection payslip={payslip} />
            <PayslipNetSection payslip={payslip} />
          </tbody>
        </table>
        
        <PayslipVerticalLines />
      </div>
      
      <PayslipSignatures payslip={payslip} />
      <PayslipFooter />
      <PayslipStyles />
    </div>
  );
}
