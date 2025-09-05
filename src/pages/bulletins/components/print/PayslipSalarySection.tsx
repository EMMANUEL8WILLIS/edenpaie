
import { PayslipRubrique } from "../../types";

interface PayslipSalarySectionProps {
  salairesEtPrimes: PayslipRubrique[];
  brut: PayslipRubrique | undefined;
}

export function PayslipSalarySection({ salairesEtPrimes, brut }: PayslipSalarySectionProps) {
  return (
    <>
      {/* Section 1: Salaires et primes */}
      {salairesEtPrimes.map((rubrique, index) => (
        <tr key={`gain-${index}`}>
          <td>{rubrique.code}</td>
          <td>{rubrique.libelle}</td>
          <td style={{ textAlign: 'right' }}>
            {rubrique.base ? rubrique.base.toLocaleString('fr-FR') : '-'}
          </td>
          <td style={{ textAlign: 'right' }}>
            {rubrique.taux ? `${rubrique.taux}%` : '-'}
          </td>
          <td style={{ textAlign: 'right' }}>
            {rubrique.montant.toLocaleString('fr-FR')}
          </td>
        </tr>
      ))}
      
      {/* Section 2: Salaire brut */}
      {brut && (
        <tr className="total-row">
          <td>{brut.code}</td>
          <td>{brut.libelle}</td>
          <td style={{ textAlign: 'right' }}>-</td>
          <td style={{ textAlign: 'right' }}>-</td>
          <td style={{ textAlign: 'right' }}>
            {brut.montant.toLocaleString('fr-FR')}
          </td>
        </tr>
      )}
    </>
  );
}
