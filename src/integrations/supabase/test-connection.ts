
import { supabase } from "./client";

/**
 * Fonction pour tester la connexion à Supabase et ses fonctionnalités
 */
export async function testSupabaseConnection() {
  try {
    console.log("Test de connexion à Supabase...");
    
    // Test simple pour vérifier si la connexion fonctionne
    const { data, error } = await supabase.from("rubriques").select("count");
    
    if (error) {
      console.error("Erreur de connexion à Supabase:", error);
      return { success: false, error: error.message };
    }
    
    console.log("Connexion à Supabase réussie, résultat:", data);
    
    // Vérification des infos du projet
    // Commenté car la fonction RPC n'existe pas encore
    // const { data: projectData } = await supabase.rpc('get_project_ref');
    // console.log("Référence du projet Supabase:", projectData);
    
    return { success: true, data };
  } catch (error: any) {
    console.error("Exception lors du test de connexion Supabase:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Fonction pour vérifier le nombre d'enregistrements dans une table
 */
export async function checkTableRecordsCount(tableName: string) {
  try {
    console.log(`Vérification du nombre d'enregistrements dans ${tableName}...`);
    
    // Utilisation d'une chaîne de caractères littérale pour éviter les erreurs de typage
    const { data, error, count } = await supabase
      .from(tableName as any)
      .select("*", { count: "exact" });
    
    if (error) {
      console.error(`Erreur lors de la requête sur la table ${tableName}:`, error);
      return { success: false, error: error.message };
    }
    
    console.log(`Table ${tableName} - Nombre d'enregistrements:`, count);
    console.log(`Table ${tableName} - Premier enregistrement:`, data?.[0] || null);
    
    return { success: true, count, data };
  } catch (error: any) {
    console.error(`Exception lors de la vérification de la table ${tableName}:`, error);
    return { success: false, error: error.message };
  }
}
