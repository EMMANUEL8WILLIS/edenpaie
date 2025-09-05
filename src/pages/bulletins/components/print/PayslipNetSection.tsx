
import { Payslip } from "../../types";

interface PayslipNetSectionProps {
  payslip: Payslip;
}

export function PayslipNetSection({ payslip }: PayslipNetSectionProps) {
  return (
    <tr className="net-pay">
      <td colSpan={4}>Net à payer</td>
      <td style={{ textAlign: 'right' }}>
        {payslip.netAPayer.toLocaleString('fr-FR')} F CFA
      </td>
    </tr>
  );
}
