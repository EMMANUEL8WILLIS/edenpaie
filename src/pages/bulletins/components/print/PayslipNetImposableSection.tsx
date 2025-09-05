
import { PayslipRubrique } from "../../types";

interface PayslipNetImposableSectionProps {
  netImposable: PayslipRubrique | undefined;
}

export function PayslipNetImposableSection({ netImposable }: PayslipNetImposableSectionProps) {
  return (
    <>
      {/* Section 4: Net imposable */}
      {netImposable && (
        <tr className="net-imposable-row">
          <td>{netImposable.code}</td>
          <td>{netImposable.libelle}</td>
          <td style={{ textAlign: 'right' }}>-</td>
          <td style={{ textAlign: 'right' }}>-</td>
          <td style={{ textAlign: 'right' }}>
            {netImposable.montant.toLocaleString('fr-FR')}
          </td>
        </tr>
      )}
    </>
  );
}
