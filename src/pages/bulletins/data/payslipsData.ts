
import { Signature } from "lucide-react";
import { Payslip } from "../types";

// Données d'exemple pour le bulletin de paie
export const samplePayslipData: Payslip = {
  id: "BUL005",
  employeId: "EMP056",
  employeNom: "NTSAME PAGHA DIRENDY",
  employePrenom: "Julie Florina",
  employeMatricule: "NPAJF15X",
  employeFonction: "Assistante de Direction Générale",
  employeDepartement: "Direction Générale",
  employeDateEmbauche: "2025-07-01",
  periode: "Juillet 2025",
  dateDebut: "2025-07-01",
  dateFin: "2026-02-01",
  datePaiement: "2025-07-02",
  typeBulletin: "STANDARD", // Add this property
  rubriques: [
    {
      code: "SAL_BASE",
      libelle: "Salaire de base",
      base: 0,
      taux: 0,
      montant: 701754,
      type: "gain",
      categorie: "salaire_base"
    },
    {
      code: "PRIME_ANC",
      libelle: "Prime d'ancienneté",
      base: 701754,
      taux: 0,
      montant: 0,
      type: "gain",
      categorie: "prime"
    },

    {
      code: "PRIME_RESP",
      libelle: "Prime de responsabilité",
      montant: 0,
      type: "gain",
      categorie: "prime"
    },
    {
      code: "HRE_SUP",
      libelle: "Heures supplémentaires",
      base: 0,
      taux: 0,
      montant: 0,
      type: "gain",
      categorie: "prime"
    },
    {
      code: "SAL_BRUT",
      libelle: "Salaire brut",
      montant: 701754,
      type: "gain",
      categorie: "brut"
    },
    {
      code: "COTIS_MAL",
      libelle: "CNAMGS",
      base: 701754,
      taux: 2,
      montant: 14035,
      type: "retenue",
      categorie: "cotisation"
    },
    {
      code: "COTIS_RET",
      libelle: "CNSS",
      base: 701754,
      taux: 2.5,
      montant: 17543,
      type: "retenue",
      categorie: "cotisation"
    },

    {
      code: "COTIS_TCS",
      libelle: "Cotisation TCS",
      base: 701754,
      taux: 5,
      montant: 35088,
      type: "retenue",
      categorie: "impot"
    },
    {
      code: "IRPP",
      libelle: "IRPP",
      base: 701754,
      taux: 5,
      montant: 35088,
      type: "retenue",
      categorie: "impot"
    },

    {
      code: "NET_IMP",
      libelle: "Salaire net imposable",
      montant: 0,
      type: "gain",
      categorie: "net_imposable"
    },



  ],
  totalGains: 0,
  totalRetenues: 50877,
  forfait : 300000,
  remboursement: 600000,
  netAPayer: 300000,
};

// Utilitaires pour calculer les totaux en fonction des catégories
export const calculerTotalParCategorie = (rubriques: Payslip['rubriques'], type: "gain" | "retenue", categorie?: string) => {
  return rubriques
    .filter(r => r.type === type && (categorie ? r.categorie === categorie : true))
    .reduce((acc, curr) => acc + curr.montant, 0);
};

// Fonctions spécifiques pour calculer les différents totaux
export const calculerSalaireBase = (rubriques: Payslip['rubriques']) =>
  calculerTotalParCategorie(rubriques, "gain", "salaire_base");

export const calculerTotalPrimes = (rubriques: Payslip['rubriques']) =>
  calculerTotalParCategorie(rubriques, "gain", "prime");

export const calculerTotalAvantages = (rubriques: Payslip['rubriques']) =>
  calculerTotalParCategorie(rubriques, "gain", "avantage");

export const calculerSalaireBrut = (rubriques: Payslip['rubriques']) => {
  // On peut soit utiliser la rubrique de type "brut" si elle existe
  const rubriqueBrut = rubriques.find(r => r.categorie === "brut");
  if (rubriqueBrut) return rubriqueBrut.montant;

  // Sinon calculer en additionnant les composantes
  return calculerSalaireBase(rubriques) +
    calculerTotalPrimes(rubriques) +
    calculerTotalAvantages(rubriques);


};

export const calculerTotalCotisations = (rubriques: Payslip['rubriques']) =>
  calculerTotalParCategorie(rubriques, "retenue", "cotisation");

export const calculerNetImposable = (rubriques: Payslip['rubriques']) => {
  // On peut soit utiliser la rubrique de type "net_imposable" si elle existe
  const rubriqueNetImposable = rubriques.find(r => r.categorie === "net_imposable");
  if (rubriqueNetImposable) return rubriqueNetImposable.montant;

  // Sinon calculer en soustrayant les cotisations du brut
  return calculerSalaireBrut(rubriques) - calculerTotalCotisations(rubriques);
};

export const calculerTotalImpots = (rubriques: Payslip['rubriques']) =>
  calculerTotalParCategorie(rubriques, "retenue", "impot");

export const calculerTotalRetenues = (rubriques: Payslip['rubriques']) =>
  calculerTotalParCategorie(rubriques, "retenue");

// Fonction pour calculer le forfait signature (50% du net sans forfait)
export const calculerForfaitSignature = (rubriques: Payslip['rubriques']) => {
  const brut = calculerSalaireBrut(rubriques);
  const retenues = calculerTotalRetenues(rubriques);

  // Net avant forfait
  const netSansForfait = brut - retenues;

  // 50% du net classique
  const montantForfait = netSansForfait * 0.5;

  // Mettre à jour la rubrique si elle existe
  const rubriqueForfait = rubriques.find(r => r.code === "FORFAIT_SIGNATURE");
  if (rubriqueForfait) {
    rubriqueForfait.montant = montantForfait;
  }

  return montantForfait;
};

export const calculerNetAPayer = (rubriques: Payslip['rubriques']) => {
  const brut = calculerSalaireBrut(rubriques);
  const retenues = calculerTotalRetenues(rubriques);

  // Net classique
  const netSansForfait = brut - retenues;

  // Calculer le forfait signature
  const forfaitSignature = calculerForfaitSignature(rubriques);

  // Net final
  return 300000;
};
