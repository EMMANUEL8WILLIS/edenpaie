
import { Button } from "@/components/ui/button";
import { ArrowLeft, Printer, Download } from "lucide-react";
import { Payslip } from "../types";

interface PayslipHeaderProps {
  payslip: Payslip;
  onPrint: () => void;
  onGoBack: () => void;
}

export function PayslipHeader({ payslip, onPrint, onGoBack }: PayslipHeaderProps) {
  return (
    <div className="flex justify-between items-center">
      <div className="flex items-center space-x-4">
        <Button variant="outline" size="icon" onClick={onGoBack}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Bulletin de paie</h1>
          <p className="text-gray-500">{payslip.periode} - {payslip.employeNom} {payslip.employePrenom}</p>
        </div>
      </div>
      <div className="flex space-x-2">
        <Button variant="outline" className="gap-2" onClick={onPrint}>
          <Printer className="h-4 w-4" />
          Imprimer
        </Button>
        <Button className="gap-2">
          <Download className="h-4 w-4" />
          Télécharger PDF
        </Button>
      </div>
    </div>
  );
}
