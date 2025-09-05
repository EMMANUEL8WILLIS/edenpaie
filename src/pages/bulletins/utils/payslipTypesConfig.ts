
import { TypeBulletin } from '../types';

export function createTypeBulletin(typeBulletinCode: string): TypeBulletin {
  return {
    code: typeBulletinCode,
    libelle: typeBulletinCode === 'STANDARD' ? 'Bulletin Standard' : 
             typeBulletinCode === 'DETAILLE' ? 'Bulletin Détaillé' : 'Bulletin Complet',
    afficher_enfants: typeBulletinCode !== 'STANDARD',
    afficher_anciennete: typeBulletinCode !== 'STANDARD',
    afficher_type_contrat: typeBulletinCode !== 'STANDARD',
    afficher_parts_fiscales: typeBulletinCode !== 'STANDARD',
    afficher_part_patronale: typeBulletinCode !== 'STANDARD',
    afficher_date_embauche: true,
    afficher_cumuls: typeBulletinCode === 'COMPLET',
    afficher_billetage: typeBulletinCode === 'COMPLET'
  };
}
