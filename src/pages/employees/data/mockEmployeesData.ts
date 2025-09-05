
import { Employee } from "../types";

// Données de référence pour la génération
const noms = [
  "Ondo", "Obame", "Nze", "Mba", "Ella", "Nguema", "Ekogha", "Ovono", "Mintsa", "Allogho",
  "Ndong", "Mengue", "Mouloungui", "Akagha", "Nkoghe", "Eyeghé", "Endamne", "Ntoutoume", "Boussougou", "Mekamne",
  "Ngoua", "Engone", "Mbadinga", "Essono", "Ndoutoume", "Mvé", "Nzigou", "Kombila", "Moussounda", "Okome",
  "Bekale", "Mve", "Mintogo", "Nziengui", "Nkene", "Nsobeya", "Makaya", "Moundounga", "Koumba", "Ibinga",
  "Mezui", "Bivigou", "Ngomo", "Nze", "Minko", "Nkogho", "Minkue", "Makosso", "Maganga", "Ndjave",
  "Atsame", "Biveghe", "Akué", "Mba", "Oyane", "Nkoghé", "Nkoghe", "Ndamba", "Mbang", "Moussavou",
  "Ndzié", "Effa", "Makanga", "Mbeng", "Mouketou", "Okoumé", "Engonga", "Ntoutoume", "Bouyou", "Mounguegui",
  "Idiata", "Makita", "Ngouabi", "Okenve", "Matsanga", "Nze", "Ngoma", "Allogho", "Eyeghe", "Ngoua",
  "Mapaga", "Nzamba", "Koumba", "Makosso", "Nkene", "Mintsa", "Moughiou", "Ntoutoume", "Ekogha", "Minko",
  "Nguema", "Obiang", "Nkoghe", "Mba", "Ella", "Ovono", "Akagha", "Mengue", "Boussougou", "Endamne"
];

const prenoms = [
  "Jean-Claude", "Marie-Claire", "Paul-Henri", "Antoinette", "François-Xavier", "Sylvie", "Pierre-Alain", "Georgette",
  "Emmanuel", "Albertine", "Christian", "Paulette", "Michel", "Bernadette", "Alain", "Martine", "André",
  "Célestine", "Bernard", "Marguerite", "Robert", "Brigitte", "Daniel", "Colette", "Joseph", "Odette",
  "Jacques", "Thérèse", "Louis", "Jacqueline", "Marcel", "Denise", "Henri", "Simone", "René", "Monique",
  "Charles", "Nicole", "Antoine", "Françoise", "Vincent", "Catherine", "Maurice", "Véronique", "Raymond", "Isabelle",
  "Serge", "Patricia", "Gérard", "Christine", "Claude", "Dominique", "Roger", "Nathalie", "Pascal", "Sophie",
  "Thierry", "Marie-José", "Philippe", "Annie", "Bruno", "Chantal", "Patrick", "Corinne", "Olivier", "Sandrine",
  "Eric", "Valérie", "Didier", "Nadine", "Jean-Marie", "Elisabeth", "François", "Jocelyne", "Yves", "Murielle",
  "Alain-Marie", "Rose", "Jean-Paul", "Germaine", "Pierre-Marie", "Hortense", "Gaston", "Pierrette", "Lucien", "Yvette",
  "Jean-Baptiste", "Marie-Thérèse", "Guy", "Claudine", "Jean-Pierre", "Ginette", "Gilbert", "Henriette", "Augustin", "Jeannette"
];

const emplois = [
  "Directeur Général", "Directeur Commercial", "Directeur Financier", "Directeur RH",
  "Chef Comptable", "Comptable", "Assistant Comptable", "Contrôleur de Gestion",
  "Responsable Commercial", "Commercial", "Assistant Commercial", "Télévendeur",
  "Responsable Production", "Chef d'Équipe", "Ouvrier Qualifié", "Ouvrier Spécialisé",
  "Technicien", "Assistant Technique", "Responsable Qualité", "Contrôleur Qualité",
  "Responsable Logistique", "Magasinier", "Chauffeur", "Manutentionnaire",
  "Secrétaire Direction", "Secrétaire", "Réceptionniste", "Agent d'Accueil",
  "Responsable Informatique", "Développeur", "Technicien Informatique", "Agent de Sécurité",
  "Agent d'Entretien", "Gardien", "Cuisinier", "Femme de Ménage"
];

const categories = [
  "Direction", "Cadre", "Agent de Maîtrise", "Employé", "Ouvrier"
];

const echelons = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];

const departements = [
  "Direction Générale", "Commercial", "Finance & Comptabilité", "Ressources Humaines",
  "Production", "Qualité", "Logistique", "Informatique", "Administration", "Sécurité"
];

// Photos d'exemple pour quelques employés
const samplePhotos = [
  "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=200&h=200&fit=crop&crop=face"
];

// Fonction utilitaire pour générer une date aléatoire
const getRandomDate = (start: Date, end: Date): string => {
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return date.toISOString().split('T')[0];
};

// Fonction pour générer un salaire cohérent avec l'emploi
const getSalaryByJob = (emploi: string): number => {
  const salaryRanges: { [key: string]: [number, number] } = {
    "Directeur": [800000, 1500000],
    "Chef": [450000, 800000],
    "Responsable": [400000, 700000],
    "Comptable": [300000, 500000],
    "Commercial": [280000, 450000],
    "Technicien": [250000, 400000],
    "Assistant": [200000, 350000],
    "Ouvrier": [180000, 300000],
    "Agent": [150000, 250000],
    "Gardien": [120000, 200000],
    "Femme de Ménage": [100000, 180000]
  };

  for (const [key, range] of Object.entries(salaryRanges)) {
    if (emploi.includes(key)) {
      return Math.floor(Math.random() * (range[1] - range[0] + 1)) + range[0];
    }
  }
  return Math.floor(Math.random() * (400000 - 150000 + 1)) + 150000;
};

// Génération des 100 employés
export const mockEmployeesData: Employee[] = Array.from({ length: 100 }, (_, index) => {
  const nom = noms[Math.floor(Math.random() * noms.length)];
  const prenom = prenoms[Math.floor(Math.random() * prenoms.length)];
  const emploi = emplois[Math.floor(Math.random() * emplois.length)];
  const categorie = categories[Math.floor(Math.random() * categories.length)];
  const matricule = `E${(index + 1).toString().padStart(3, '0')}`;
  
  return {
    c_matric: matricule,
    c_nom: nom,
    c_prenom: prenom,
    d_entree_ctr: getRandomDate(new Date(2015, 0, 1), new Date(2024, 11, 31)),
    c_emploi: emploi,
    c_categorie: categorie,
    c_echelon: echelons[Math.floor(Math.random() * echelons.length)],
    c_departement: departements[Math.floor(Math.random() * departements.length)],
    m_salbas: getSalaryByJob(emploi),
    b_actif: Math.random() > 0.1, // 90% d'employés actifs
    c_email: `${prenom.toLowerCase().replace('-', '').replace(' ', '')}.${nom.toLowerCase()}@entreprise.com`,
    c_telephone: `06 ${Math.floor(Math.random() * 900 + 100)} ${Math.floor(Math.random() * 90 + 10)} ${Math.floor(Math.random() * 90 + 10)}`,
    d_naissance: getRandomDate(new Date(1970, 0, 1), new Date(2000, 11, 31)),
    c_situation_fam: Math.random() > 0.5 ? "Marié(e)" : "Célibataire",
    n_enfants: Math.floor(Math.random() * 5),
    c_cnps: `${Math.floor(Math.random() * 900000 + 100000)}`,
    c_nin: `${Math.floor(Math.random() * 9000000000 + 1000000000)}`,
    c_adresse: `Quartier ${Math.floor(Math.random() * 20 + 1)}, Libreville`,
    // Attribuer une photo à environ 30% des employés pour la démonstration
    c_photo: Math.random() < 0.3 ? samplePhotos[Math.floor(Math.random() * samplePhotos.length)] : undefined,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
});
