
import { TauxCotisation, ElementPaieEmploye } from '@/types/supabase';
import { PayslipRubrique, RubriqueCategorie, TypeBulletin } from '../types';

export function buildSalaireBaseRubrique(salaire: number): PayslipRubrique {
  return {
    code: "SALAIRE",
    libelle: "Salaire de base",
    base: 0,
    montant: salaire,
    type: "gain",
    categorie: "salaire_base"
  };
}

export function buildElementsPaieRubriques(elementsPaie: ElementPaieEmploye[]): PayslipRubrique[] {
  const rubriques: PayslipRubrique[] = [];
  
  elementsPaie.forEach(element => {
    if (element.type === 'prime' || element.type === 'indemnite' || element.type === 'avantage') {
      const rubrique: PayslipRubrique = {
        code: element.code,
        libelle: element.libelle,
        montant: Number(element.montant),
        type: "gain",
        categorie: element.type === 'prime' ? 'prime' : 
                   element.type === 'indemnite' ? 'prime' : 'avantage'
      };
      rubriques.push(rubrique);
    } else if (element.type === 'retenue') {
      const rubrique: PayslipRubrique = {
        code: element.code,
        libelle: element.libelle,
        montant: Number(element.montant),
        type: "retenue",
        categorie: "autre" as RubriqueCategorie
      };
      rubriques.push(rubrique);
    }
  });
  
  return rubriques;
}

export function buildSalaireBrutRubrique(salaireBrut: number): PayslipRubrique {
  return {
    code: "BRUT",
    libelle: "Salaire brut",
    montant: salaireBrut,
    type: "gain",
    categorie: "brut"
  };
}

export function buildCotisationsRubriques(
  tauxCotisations: TauxCotisation[],
  salaireBrut: number,
  typeBulletin: TypeBulletin
): { rubriques: PayslipRubrique[]; totalCotisations: number } {
  const rubriques: PayslipRubrique[] = [];
  let totalCotisations = 0;
  
  const cotisationsSalariales = tauxCotisations.filter(t => t.part === 'salariale' || t.part === 'mixte');
  
  cotisationsSalariales.forEach(taux => {
    const base = taux.plafond && taux.plafond < salaireBrut ? taux.plafond : salaireBrut;
    const montant = Math.round((base * Number(taux.taux)) / 100);
    
    // Calculer la part patronale si on doit l'afficher
    let partPatronale;
    if (typeBulletin.afficher_part_patronale && taux.part === 'mixte') {
      // Chercher la part patronale correspondante
      const tauxPatronal = tauxCotisations.find(t => t.code === `${taux.code}_PAT` || (t.type === taux.type && t.part === 'patronale'));
      if (tauxPatronal) {
        partPatronale = Math.round((base * Number(tauxPatronal.taux)) / 100);
      }
    }
    
    const rubrique: PayslipRubrique = {
      code: taux.code,
      libelle: taux.libelle,
      base,
      taux: Number(taux.taux),
      montant,
      partPatronale,
      type: "retenue",
      categorie: "cotisation"
    };
    
    rubriques.push(rubrique);
    totalCotisations += montant;
  });
  
  return { rubriques, totalCotisations };
}

export function buildNetImposableRubrique(salaireBrutCotisations: number): PayslipRubrique {
  return {
    code: "NET_IMP",
    libelle: "Salaire net imposable",
    montant: salaireBrutCotisations,
    type: "gain",
    categorie: "net_imposable"
  };
}

export function buildImpotRubrique(
  tauxCotisations: TauxCotisation[],
  salaireBrutCotisations: number
): { rubrique: PayslipRubrique | null; totalImpots: number } {
  const tauxImpot = tauxCotisations.find(t => t.code === 'IMPOT');
  
  if (!tauxImpot || Number(tauxImpot.taux) <= 0) {
    return { rubrique: null, totalImpots: 0 };
  }
  
  const montantImpot = Math.round((salaireBrutCotisations * Number(tauxImpot.taux)) / 100);
  
  const rubrique: PayslipRubrique = {
    code: "IMPOT",
    libelle: "Impôt sur le revenu",
    base: salaireBrutCotisations,
    taux: Number(tauxImpot.taux),
    montant: montantImpot,
    type: "retenue",
    categorie: "impot"
  };
  
  return { rubrique, totalImpots: montantImpot };
}
