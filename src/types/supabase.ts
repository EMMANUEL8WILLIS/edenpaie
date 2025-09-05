// Types pour la gestion des taux de cotisations
export type CotisationType = 'maladie' | 'retraite' | 'chomage' | 'famille' | 'accident' | 'autre';
export type CotisationPart = 'salariale' | 'patronale' | 'mixte';

export interface TauxCotisation {
  id: string;
  code: string;
  libelle: string;
  taux: number;
  plafond?: number;
  type: CotisationType;
  part: CotisationPart;
  actif: boolean;
  created_at: string;
  updated_at: string;
}

// Types pour les éléments de paie des employés
export type ElementPaieType = 'prime' | 'indemnite' | 'avantage' | 'retenue' | 'autre';
export type RecurrenceType = 'mensuel' | 'trimestriel' | 'annuel' | 'ponctuel';

export interface ElementPaieEmploye {
  id: string;
  employe_id: string;
  code: string;
  libelle: string;
  type: ElementPaieType;
  montant: number;
  debut_validite: string;
  fin_validite?: string;
  recurrence: RecurrenceType;
  actif: boolean;
  created_at: string;
  updated_at: string;
}

// Type pour les rubriques de paie
export interface Rubrique {
  id: string;
  code: string;
  libelle: string;
  type: string;
  mode_saisie: string;  // Ajout du champ mode_saisie
  base: string;
  formule: string;
  devise: string;
  imposable: boolean;
  cotisable: boolean;
  created_at: string;
  updated_at: string;
}

// Types pour les plans de paie et profils
export interface PlanPaie {
  c_code_plp: string;
  c_code_societe: string;
  c_libelle_plp: string;
  b_paie_defaut: boolean;
  b_valid: boolean;
  b_edit: boolean;
  d_creation_plp: string;
  d_modification_plp?: string;
  m_rub?: string;
  m_cum?: string;
  m_num?: string;
  created_at: string;
  updated_at: string;
}

export interface Profile {
  c_code_prl: string;
  c_code_plp: string;
  c_libelle_prl: string;
  c_code_tbull?: string;
  l_com_prl?: string;
  c_categ_ducs?: string;
  c_regularisation?: string;
  d_creation_prl: string;
  d_modification_prl?: string;
  created_at: string;
  updated_at: string;
}

export interface RubriqueProfile {
  c_code_plp: string;
  c_code_prl: string;
  c_code_rub: string;
  ordre?: number;
  actif: boolean;
  created_at: string;
  updated_at: string;
}

// Types pour les types de bulletins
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
  created_at: string;
  updated_at: string;
}

// Type pour les variables
export interface Variable {
  id: string;
  code: string;
  libelle?: string;
  type?: string;
  source?: string;
  description?: string;
  devise?: string;
  n_niveau?: number;
  l_formule_var?: string;
  c_nature?: string;
  d_creation_var?: string;
  d_modification_var?: string;
  created_at: string;
  updated_at: string;
}
