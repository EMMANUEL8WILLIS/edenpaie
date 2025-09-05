
import { Payslip } from "../../types";

interface PayslipnetAPayerSectionProps {
  payslip: Payslip;
}

export function PayslipnetAPayerSection({ payslip }: PayslipnetAPayerSectionProps) {
  return (
    <tr className="net-pay">
      <td colSpan={4}>Reste à payer</td>
      <td style={{ textAlign: 'right' }}>
        {payslip.netAPayer.toLocaleString('fr-FR')} F CFA
      </td>
    </tr>
  );
}
