
import { PayslipRubrique } from "../../types";

interface PayslipDeductionsSectionProps {
  cotisations: PayslipRubrique[];
}

export function PayslipDeductionsSection({ cotisations }: PayslipDeductionsSectionProps) {
  return (
    <>
      {/* Section 3: Cotisations */}
      {cotisations.map((rubrique, index) => (
        <tr key={`cotisation-${index}`}>
          <td>{rubrique.code}</td>
          <td>{rubrique.libelle}</td>
          <td style={{ textAlign: 'right' }}>
            {rubrique.base ? rubrique.base.toLocaleString('fr-FR') : '-'}
          </td>
          <td style={{ textAlign: 'right' }}>
            {rubrique.taux ? `${rubrique.taux}%` : '-'}
          </td>
          <td style={{ textAlign: 'right' }}>
            -{rubrique.montant.toLocaleString('fr-FR')}
          </td>
        </tr>
      ))}
      
      <tr className="total-row">
        <td colSpan={4}>Total des cotisations</td>
        <td style={{ textAlign: 'right' }}>
          -{cotisations.reduce((acc, r) => acc + r.montant, 0).toLocaleString('fr-FR')}
        </td>
      </tr>
    </>
  );
}
