
import { Cumul, Billetage } from '../types';

export function calculateCumuls(
  salaireBrut: number,
  totalCotisations: number,
  totalImpots: number,
  netAPayer: number,
  afficherCumuls: boolean
): Cumul[] | undefined {
  if (!afficherCumuls) return undefined;
  
  return [
    {
      code: "BRUT",
      libelle: "Salaire brut",
      periodeCourante: salaireBrut,
      anneeEnCours: salaireBrut * 9 // Exemple: cumul sur l'année
    },
    {
      code: "COTIS",
      libelle: "Cotisations",
      periodeCourante: totalCotisations,
      anneeEnCours: totalCotisations * 9
    },
    {
      code: "IMPOTS",
      libelle: "Impôts",
      periodeCourante: totalImpots,
      anneeEnCours: totalImpots * 9
    },
    {
      code: "NET",
      libelle: "Net à payer",
      periodeCourante: netAPayer,
      anneeEnCours: netAPayer * 9
    }
  ];
}

export function calculateBilletage(netAPayer: number, afficherBilletage: boolean): Billetage[] | undefined {
  if (!afficherBilletage) return undefined;
  
  const valeurs = [10000, 5000, 2000, 1000, 500, 100, 50, 25, 10, 5];
  let reste = netAPayer;
  
  return valeurs.map(valeur => {
    const quantite = Math.floor(reste / valeur);
    const montant = quantite * valeur;
    reste -= montant;
    
    return {
      valeur,
      quantite,
      montant
    };
  }).filter(b => b.quantite > 0); // Ne garder que les billets utilisés
}

export function calculateAnciennete(dateEmbauche: string): string {
  const dateEmb = new Date(dateEmbauche);
  const maintenant = new Date();
  const annees = maintenant.getFullYear() - dateEmb.getFullYear();
  return `${annees} ans`;
}
