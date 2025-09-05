
export interface CompanySettings {
  name: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  registrationNumber: string;
  taxId: string;
  logo: string;
}

export interface Employe {
  id: string;
  matricule: string;
  nom: string;
  prenom: string;
  fonction: string;
  departement: string;
  salaire: number;
  dateEmbauche: string;
  nbEnfants?: number;
  anciennete?: string;
  typeContrat?: string;
  partsFiscales?: number;
}

export type RubriqueType = "gain" | "retenue";
export type RubriqueCategorie = "salaire_base" | "prime" | "avantage" | "brut" | "cotisation" | "net_imposable" | "impot" | "net" | "autre";

export interface PayslipRubrique {
  code: string;
  libelle: string;
  base?: number; // Base de calcul (optionnel)
  taux?: number; // Taux en pourcentage (optionnel)
  montant: number;
  type: RubriqueType;
  categorie: RubriqueCategorie; // Nouvelle propriété pour catégoriser les rubriques
  partPatronale?: number; // Montant de la part patronale (optionnel)
}

export interface Cumul {
  code: string;
  libelle: string;
  periodeCourante: number;
  anneeEnCours: number;
}

export interface Billetage {
  valeur: number;
  quantite: number;
  montant: number;
}

export interface Payslip {
  id: string;
  employeId: string;
  employeNom: string;
  employePrenom: string;
  employeMatricule: string;
  employeFonction: string;
  employeDepartement: string;
  employeDateEmbauche: string;
  employeNbEnfants?: number;
  employeAnciennete?: string;
  employeTypeContrat?: string;
  employePartsFiscales?: number;
  periode: string;
  dateDebut: string;
  dateFin: string;
  datePaiement: string;
  typeBulletin: string; // Type de bulletin (standard, détaillé, complet)
  rubriques: PayslipRubrique[];
  cumuls?: Cumul[]; // Cumuls du salarié (optionnel)
  billetage?: Billetage[]; // Billetage du Net à Payer (optionnel)
  totalGains: number;
  totalRetenues: number;
  forfait: number;
  remboursement: number;
  netAPayer: number;
  signatureEmploye?: string; // Optionnel: URL ou données base64 de la signature
  signatureAdmin?: string; // Optionnel: URL ou données base64 de la signature
}

export interface TypeBulletin {
  code: string;
  libelle: string;
  description?: string;
  afficher_enfants: boolean;
  afficher_anciennete: boolean;
  afficher_type_contrat: boolean;
  afficher_parts_fiscales: boolean;
  afficher_part_patronale: boolean;
  afficher_date_embauche: boolean;
  afficher_cumuls: boolean;
  afficher_billetage: boolean;
}
