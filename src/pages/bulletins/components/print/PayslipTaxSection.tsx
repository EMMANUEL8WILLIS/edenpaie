
import { PayslipRubrique } from "../../types";

interface PayslipTaxSectionProps {
  impots: PayslipRubrique[];
}

export function PayslipTaxSection({ impots }: PayslipTaxSectionProps) {
  return (
    <>
      {/* Section 5: Impôts */}
      {impots.map((rubrique, index) => (
        <tr key={`impot-${index}`}>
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
        <td colSpan={4}>Total des impôts</td>
        <td style={{ textAlign: 'right' }}>
          -{impots.reduce((acc, r) => acc + r.montant, 0).toLocaleString('fr-FR')}
        </td>
      </tr>
    </>
  );
}
