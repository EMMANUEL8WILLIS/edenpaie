
export interface Employee {
  c_matric: string;
  c_nom: string;
  c_prenom?: string;
  d_entree_ctr?: string;
  c_emploi?: string;
  c_categorie?: string;
  c_echelon?: string;
  c_departement?: string;
  m_salbas?: number;
  b_actif: boolean;
  c_email?: string;
  c_telephone?: string;
  d_naissance?: string;
  c_situation_fam?: string;
  n_enfants?: number;
  c_cnps?: string;
  c_nin?: string;
  c_adresse?: string;
  c_photo?: string; // URL de la photo de l'employé
  created_at?: string;
  updated_at?: string;
  // Propriétés supplémentaires pour compatibilité
  d_naiss?: string;
  c_adresse_emp?: string;
  c_ville_emp?: string;
  c_cp_emp?: string;
  c_tel?: string;
  l_mail?: string;
  c_sitfam?: string;
}

export interface EmployeeFormData {
  c_matric: string;
  c_nom: string;
  c_prenom: string;
  c_emploi: string;
  c_categorie: string;
  c_echelon?: string;
  c_departement: string;
  c_email?: string;
  c_telephone?: string;
  d_entree_ctr: string;
  d_naissance?: string;
  m_salbas: number;
  c_situation_fam?: string;
  n_enfants?: number;
  b_actif: boolean;
  c_photo?: string; // URL de la photo de l'employé
  // Propriétés supplémentaires pour compatibilité
  d_naiss?: string | null;
  c_adresse_emp?: string;
  c_ville_emp?: string;
  c_cp_emp?: string;
  c_tel?: string;
  l_mail?: string;
  c_sitfam?: string;
}

// Interface pour l'adaptateur
export interface AdaptedEmployee {
  id: string;
  matricule: string;
  nom: string;
  prenom: string;
  fonction: string;
  departement: string;
  salaire: number;
  dateEmbauche: string;
  statut: "actif" | "inactif" | "conge" | "suspendu";
}

// Fonction adaptEmployee
export function adaptEmployee(employee: Employee): AdaptedEmployee {
  return {
    id: employee.c_matric,
    matricule: employee.c_matric,
    nom: employee.c_nom,
    prenom: employee.c_prenom || '',
    fonction: employee.c_emploi || 'Non défini',
    departement: employee.c_departement || 'Non défini',
    salaire: employee.m_salbas || 0,
    dateEmbauche: employee.d_entree_ctr || '',
    statut: employee.b_actif ? "actif" : "inactif"
  };
}
