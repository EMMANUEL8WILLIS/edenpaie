
import { Payslip } from "../../types";

interface PayslipSignaturesProps {
  payslip: Payslip;
}

export function PayslipSignatures({ payslip }: PayslipSignaturesProps) {
  return (
    <div className="signatures-section">
      <div className="signature-block">
        <p className="signature-title">Signature de l'employé</p>
        <div className="signature-box">
          {payslip.signatureEmploye ? (
            <img src={payslip.signatureEmploye} alt="Signature employé" className="signature-image" />
          ) : (
            <div className="signature-placeholder"></div>
          )}
        </div>
        <p className="signature-name">{payslip.employeNom} {payslip.employePrenom}</p>
      </div>
      
      <div className="signature-block">
        <p className="signature-title">Signature du responsable</p>
        <div className="signature-box">
          {payslip.signatureAdmin ? (
            <img src={payslip.signatureAdmin} alt="Signature admin" className="signature-image" />
          ) : (
            <div className="signature-placeholder"></div>
          )}
        </div>
        <p className="signature-name">Le Responsable Administratif</p>
      </div>
    </div>
  );
}
