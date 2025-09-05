
import { supabase } from "@/integrations/supabase/client";
import { Employee, EmployeeFormData } from "../types";

/**
 * Convertit les dates dans un objet Employee pour qu'elles soient correctement envoyées à l'API
 */
function prepareDatesForAPI(data: Partial<Employee> | EmployeeFormData): Record<string, any> {
  const preparedData: Record<string, any> = {};
  
  // Copie les données de base
  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined) {
      preparedData[key] = value;
    }
  });
  
  // Conversion des dates en format string ISO
  if (data.d_naissance && typeof data.d_naissance === 'string') {
    preparedData.d_naissance = data.d_naissance;
  }
  
  if (data.d_entree_ctr && typeof data.d_entree_ctr === 'string') {
    preparedData.d_entree_ctr = data.d_entree_ctr;
  }
  
  // Vérifier si les propriétés existent avant de les traiter
  if ('d_naiss' in data && data.d_naiss && typeof data.d_naiss === 'string') {
    preparedData.d_naiss = data.d_naiss;
  }
  
  return preparedData;
}

/**
 * Récupère la liste des employés depuis la base de données
 */
export async function fetchEmployees() {
  try {
    console.log("Tentative de récupération des employés depuis t_personnel...");
    
    const { data, error } = await supabase
      .from("t_personnel")
      .select("*")
      .order("c_nom", { ascending: true });

    if (error) {
      console.error("Erreur lors de la récupération des employés:", error);
      return { data: null, error: error.message };
    }

    console.log("Nombre d'employés récupérés:", data?.length || 0);
    console.log("Premier employé (pour vérification):", data?.[0]);
    
    return { data, error: null };
  } catch (error: any) {
    console.error("Exception lors de la récupération des employés:", error);
    return { data: null, error: error.message };
  }
}

/**
 * Récupère un employé par son matricule
 */
export async function fetchEmployeeByMatricule(matricule: string) {
  try {
    const { data, error } = await supabase
      .from("t_personnel")
      .select("*")
      .eq("c_matric", matricule)
      .single();

    if (error) {
      console.error(`Erreur lors de la récupération de l'employé ${matricule}:`, error);
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error: any) {
    console.error(`Exception lors de la récupération de l'employé ${matricule}:`, error);
    return { data: null, error: error.message };
  }
}

/**
 * Ajoute un nouvel employé dans la base de données
 */
export async function addEmployee(employeeData: EmployeeFormData) {
  try {
    // Assurez-vous que b_actif est défini
    if (employeeData.b_actif === undefined) {
      employeeData.b_actif = true;
    }
    
    // Prépare les données avec les dates au bon format
    const preparedData = prepareDatesForAPI(employeeData);
    
    // Le cast 'as any' est nécessaire car le type exact attendu par Supabase 
    // est difficile à satisfaire parfaitement
    const { data, error } = await supabase
      .from("t_personnel")
      .insert(preparedData as any)
      .select("*")
      .single();

    if (error) {
      console.error("Erreur lors de l'ajout de l'employé:", error);
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error: any) {
    console.error("Exception lors de l'ajout de l'employé:", error);
    return { data: null, error: error.message };
  }
}

/**
 * Met à jour un employé existant
 */
export async function updateEmployee(matricule: string, employeeData: Partial<EmployeeFormData>) {
  try {
    // Prépare les données avec les dates au bon format
    const preparedData = prepareDatesForAPI(employeeData);
    
    // Le cast 'as any' est nécessaire pour la même raison que ci-dessus
    const { data, error } = await supabase
      .from("t_personnel")
      .update(preparedData as any)
      .eq("c_matric", matricule)
      .select("*")
      .single();

    if (error) {
      console.error(`Erreur lors de la mise à jour de l'employé ${matricule}:`, error);
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error: any) {
    console.error(`Exception lors de la mise à jour de l'employé ${matricule}:`, error);
    return { data: null, error: error.message };
  }
}

/**
 * Désactive un employé (ne le supprime pas)
 */
export async function deactivateEmployee(matricule: string) {
  try {
    const { data, error } = await supabase
      .from("t_personnel")
      .update({ b_actif: false })
      .eq("c_matric", matricule)
      .select("*")
      .single();

    if (error) {
      console.error(`Erreur lors de la désactivation de l'employé ${matricule}:`, error);
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error: any) {
    console.error(`Exception lors de la désactivation de l'employé ${matricule}:`, error);
    return { data: null, error: error.message };
  }
}

/**
 * Supprime un employé de la base de données
 */
export async function deleteEmployee(matricule: string) {
  try {
    const { data, error } = await supabase
      .from("t_personnel")
      .delete()
      .eq("c_matric", matricule)
      .select("*")
      .single();

    if (error) {
      console.error(`Erreur lors de la suppression de l'employé ${matricule}:`, error);
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error: any) {
    console.error(`Exception lors de la suppression de l'employé ${matricule}:`, error);
    return { data: null, error: error.message };
  }
}
