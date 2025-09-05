
-- D'abord, vérifier et ajouter toutes les colonnes nécessaires
ALTER TABLE public.t_personnel 
ADD COLUMN IF NOT EXISTS c_email VARCHAR,
ADD COLUMN IF NOT EXISTS c_telephone VARCHAR,
ADD COLUMN IF NOT EXISTS c_adresse TEXT,
ADD COLUMN IF NOT EXISTS c_situation_fam VARCHAR,
ADD COLUMN IF NOT EXISTS n_enfants INTEGER,
ADD COLUMN IF NOT EXISTS c_departement VARCHAR,
ADD COLUMN IF NOT EXISTS d_naissance DATE;

-- Supprimer les données existantes pour éviter les doublons
DELETE FROM public.t_personnel;

-- Insérer les employés gabonais avec la structure correcte
DO $$
DECLARE
    i INTEGER;
    noms_gabonais TEXT[] := ARRAY[
        'Mbega', 'Nzamba', 'Obiang', 'Mvé', 'Ella', 'Ondo', 'Ntoutoume', 'Mintsa', 
        'Kombila', 'Nguema', 'Ovono', 'Mba', 'Ekomy', 'Ossa', 'Maganga', 'Moubamba',
        'Ndong', 'Mintogo', 'Boussougou', 'Minkué', 'Owono', 'Nkoghe', 'Mouketou',
        'Tchibanga', 'Idiata', 'Mouendou', 'Nziengui', 'Kassa', 'Itoua', 'Moudouma'
    ];
    prenoms_hommes TEXT[] := ARRAY[
        'Jean-Baptiste', 'Pierre', 'Paul', 'André', 'François', 'Joseph', 'Michel',
        'Daniel', 'Emmanuel', 'Christian', 'Olivier', 'Alain', 'Henri', 'Roger',
        'Bernard', 'Marcel', 'Antoine', 'Nicolas', 'Vincent', 'Serge', 'Didier',
        'Pascal', 'Thierry', 'Claude', 'Eric', 'David', 'Patrick', 'Jean-Claude'
    ];
    prenoms_femmes TEXT[] := ARRAY[
        'Marie', 'Françoise', 'Catherine', 'Sylvie', 'Nicole', 'Monique', 'Christine',
        'Dominique', 'Brigitte', 'Martine', 'Claudine', 'Josephine', 'Henriette',
        'Solange', 'Paulette', 'Georgette', 'Antoinette', 'Bernadette', 'Jeanne',
        'Rose', 'Elisabeth', 'Angélique', 'Véronique', 'Isabelle', 'Nathalie'
    ];
    emplois TEXT[] := ARRAY[
        'Comptable', 'Secrétaire', 'Mécanicien', 'Électricien', 'Chauffeur', 'Gardien',
        'Informaticien', 'Ingénieur', 'Technicien', 'Ouvrier', 'Magasinier', 'Agent d''entretien',
        'Responsable RH', 'Chef de service', 'Directeur', 'Assistant', 'Contrôleur'
    ];
    categories TEXT[] := ARRAY['A', 'B', 'C', 'D', 'E'];
    echelons TEXT[] := ARRAY['1', '2', '3', '4', '5', '6', '7', '8'];
    departements TEXT[] := ARRAY[
        'Administration', 'Comptabilité', 'Ressources Humaines', 'Production', 
        'Maintenance', 'Informatique', 'Commercial', 'Direction'
    ];
    situations TEXT[] := ARRAY['Célibataire', 'Marié(e)', 'Divorcé(e)', 'Veuf(ve)'];
    
    matricule VARCHAR;
    nom VARCHAR;
    prenom VARCHAR;
    emploi VARCHAR;
    categorie VARCHAR;
    echelon VARCHAR;
    departement VARCHAR;
    salaire NUMERIC;
    date_embauche DATE;
    date_naissance DATE;
    situation VARCHAR;
    nb_enfants INTEGER;
    sexe INTEGER;
BEGIN
    FOR i IN 1..50 LOOP
        -- Générer matricule
        matricule := 'EMP' || LPAD(i::TEXT, 4, '0');
        
        -- Choisir nom et prénom
        nom := noms_gabonais[1 + (random() * (array_length(noms_gabonais, 1) - 1))::INTEGER];
        sexe := (random() * 1)::INTEGER;
        
        IF sexe = 0 THEN
            prenom := prenoms_hommes[1 + (random() * (array_length(prenoms_hommes, 1) - 1))::INTEGER];
        ELSE
            prenom := prenoms_femmes[1 + (random() * (array_length(prenoms_femmes, 1) - 1))::INTEGER];
        END IF;
        
        -- Autres données
        emploi := emplois[1 + (random() * (array_length(emplois, 1) - 1))::INTEGER];
        categorie := categories[1 + (random() * (array_length(categories, 1) - 1))::INTEGER];
        echelon := echelons[1 + (random() * (array_length(echelons, 1) - 1))::INTEGER];
        departement := departements[1 + (random() * (array_length(departements, 1) - 1))::INTEGER];
        
        -- Salaire basé sur la catégorie
        CASE categorie
            WHEN 'A' THEN salaire := 800000 + (random() * 500000)::INTEGER;
            WHEN 'B' THEN salaire := 500000 + (random() * 300000)::INTEGER;
            WHEN 'C' THEN salaire := 300000 + (random() * 200000)::INTEGER;
            WHEN 'D' THEN salaire := 200000 + (random() * 100000)::INTEGER;
            ELSE salaire := 150000 + (random() * 50000)::INTEGER;
        END CASE;
        
        -- Dates
        date_embauche := CURRENT_DATE - (random() * 3650)::INTEGER;
        date_naissance := date_embauche - (6570 + random() * 7300)::INTEGER;
        
        -- Situation familiale et enfants
        situation := situations[1 + (random() * (array_length(situations, 1) - 1))::INTEGER];
        IF situation = 'Marié(e)' THEN
            nb_enfants := (random() * 4)::INTEGER;
        ELSE
            nb_enfants := (random() * 2)::INTEGER;
        END IF;
        
        -- Insérer l'employé
        INSERT INTO public.t_personnel (
            c_matric, c_nom, c_prenom, d_entree_ctr, c_emploi, c_categorie, c_echelon,
            c_departement, m_salbas, b_actif, c_email, c_telephone, d_naissance,
            c_situation_fam, n_enfants, c_adresse
        ) VALUES (
            matricule,
            nom,
            prenom,
            date_embauche,
            emploi,
            categorie,
            echelon,
            departement,
            salaire,
            true,
            LOWER(prenom || '.' || nom || '@entreprise.ga'),
            '+241 0' || (1 + random() * 8)::INTEGER || LPAD((random() * 9999999)::INTEGER::TEXT, 7, '0'),
            date_naissance,
            situation,
            nb_enfants,
            'BP ' || (100 + random() * 9900)::INTEGER || ', Libreville, Gabon'
        );
    END LOOP;
END $$;
