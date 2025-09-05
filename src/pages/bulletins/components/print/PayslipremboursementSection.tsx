
import { Payslip } from "../../types";

interface PayslipremboursementSectionProps {
  payslip: Payslip;
}

export function PayslipremboursementSection ({ payslip }: PayslipremboursementSectionProps) {
  return (
    <tr className="net-pay">
      <td colSpan={4}>Remboursement sur avance</td>
      <td style={{ textAlign: 'right' }}>
        {payslip.remboursement.toLocaleString('fr-FR')} F CFA
      </td>
    </tr>
  );
}
