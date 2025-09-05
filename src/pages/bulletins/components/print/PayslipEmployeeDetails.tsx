
import { format } from "date-fns";
import { Payslip } from "../../types";

interface PayslipEmployeeDetailsProps {
  payslip: Payslip;
}

export function PayslipEmployeeDetails({ payslip }: PayslipEmployeeDetailsProps) {
  return (
    <div className="section employee-details">
      <div>
        <strong>Nom:</strong> {payslip.employeNom} {payslip.employePrenom}
      </div>
      <div>
        <strong>Matricule:</strong> {payslip.employeMatricule}
      </div>
      <div>
        <strong>Fonction:</strong> {payslip.employeFonction}
      </div>
      <div>
        <strong>Département:</strong> {payslip.employeDepartement}
      </div>
      <div>
        <strong>Date d'embauche:</strong> {format(new Date(payslip.employeDateEmbauche), 'dd/MM/yyyy')}
      </div>
      <div>
        <strong>Jours travaillés:</strong> 22
      </div>
    </div>
  );
}
