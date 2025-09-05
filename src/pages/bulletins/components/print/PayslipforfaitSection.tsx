
import { Payslip } from "../../types";

interface PayslipforfaitSectionProps {
  payslip: Payslip;
}

export function PayslipforfaitSection({ payslip }: PayslipforfaitSectionProps) {
  return (
    <tr className="net-pay">
      <td colSpan={4}>forfait sur signature de contrat</td>
      <td style={{ textAlign: 'right' }}>
        {payslip.forfait.toLocaleString('fr-FR')} F CFA
      </td>
    </tr>
  );
}
