
import { Employe, Payslip } from '../types';
import { fetchEmployeePayElements, fetchTauxCotisations } from './payslipDataFetcher';
import { createTypeBulletin } from './payslipTypesConfig';
import { calculateCumuls, calculateBilletage, calculateAnciennete } from './payslipCalculator';
import {
  buildSalaireBaseRubrique,
  buildElementsPaieRubriques,
  buildSalaireBrutRubrique,
  buildCotisationsRubriques,
  buildNetImposableRubrique,
  buildImpotRubrique
} from './payslipRubriquesBuilder';

export async function generatePayslipData(
  employe: Employe, 
  periode: string, 
  dateDebut: string, 
  dateFin: string, 
  datePaiement: string,
  typeBulletinCode: string = 'STANDARD'
): Promise<Payslip> {
  try {
    console.log(`Génération du bulletin pour l'employé ${employe.matricule}...`);
    
    // 1. Récupérer les données depuis Supabase
    const [elementsPaie, tauxCotisations] = await Promise.all([
      fetchEmployeePayElements(employe.matricule),
      fetchTauxCotisations()
    ]);

    // 2. Configuration du type de bulletin
    const typeBulletin = createTypeBulletin(typeBulletinCode);

    // 3. Construction des rubriques
    const rubriques = [];
    let salaireBrut = 0;

    // 3.1 Salaire de base
    const salaireBaseRubrique = buildSalaireBaseRubrique(employe.salaire);
    rubriques.push(salaireBaseRubrique);
    salaireBrut += employe.salaire;

    // 3.2 Éléments de paie additionnels
    const elementsPaieRubriques = buildElementsPaieRubriques(elementsPaie);
    rubriques.push(...elementsPaieRubriques);
    
    // Calculer les gains additionnels
    elementsPaieRubriques.forEach(rubrique => {
      if (rubrique.type === 'gain') {
        salaireBrut += rubrique.montant;
      }
    });

    // 3.3 Salaire brut
    const salaireBrutRubrique = buildSalaireBrutRubrique(salaireBrut);
    rubriques.push(salaireBrutRubrique);

    // 3.4 Cotisations sociales
    const { rubriques: cotisationsRubriques, totalCotisations } = buildCotisationsRubriques(
      tauxCotisations,
      salaireBrut,
      typeBulletin
    );
    rubriques.push(...cotisationsRubriques);

    // 3.5 Net imposable
    const salaireBrutCotisations = Math.round(salaireBrut - totalCotisations);
    const netImposableRubrique = buildNetImposableRubrique(salaireBrutCotisations);
    rubriques.push(netImposableRubrique);

    // 3.6 Impôts
    const { rubrique: impotRubrique, totalImpots } = buildImpotRubrique(
      tauxCotisations,
      salaireBrutCotisations
    );
    if (impotRubrique) {
      rubriques.push(impotRubrique);
    }

    // 3.7 Net à payer
    const netAPayer = salaireBrutCotisations - totalImpots;
    
    // 4. Calculs additionnels
    const cumuls = calculateCumuls(salaireBrut, totalCotisations, totalImpots, netAPayer, typeBulletin.afficher_cumuls);
    const billetage = calculateBilletage(netAPayer, typeBulletin.afficher_billetage);
    
    // 5. Création du bulletin
    const payslip: Payslip = {
      id: `BUL${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      employeId: employe.id,
      employeNom: employe.nom,
      employePrenom: employe.prenom,
      employeMatricule: employe.matricule,
      employeFonction: employe.fonction,
      employeDepartement: employe.departement,
      employeDateEmbauche: employe.dateEmbauche,
      periode,
      dateDebut,
      dateFin,
      datePaiement,
      typeBulletin: typeBulletinCode,
      rubriques,
      totalGains: salaireBrut,
      totalRetenues: totalCotisations + totalImpots,
      netAPayer,
      cumuls,
      billetage
    };

    // 6. Informations supplémentaires selon le type de bulletin
    if (typeBulletin.afficher_enfants) {
      payslip.employeNbEnfants = 2; // Exemple
    }
    
    if (typeBulletin.afficher_anciennete) {
      payslip.employeAnciennete = calculateAnciennete(employe.dateEmbauche);
    }
    
    if (typeBulletin.afficher_type_contrat) {
      payslip.employeTypeContrat = "CDI"; // Exemple
    }
    
    if (typeBulletin.afficher_parts_fiscales) {
      payslip.employePartsFiscales = 1.5; // Exemple
    }

    console.log(`Bulletin généré avec succès pour ${employe.prenom} ${employe.nom} - Net à payer: ${netAPayer} F CFA`);
    
    return payslip;
  } catch (error) {
    console.error("Erreur lors de la génération du bulletin de paie:", error);
    throw error;
  }
}
