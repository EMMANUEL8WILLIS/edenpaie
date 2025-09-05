
-- Supprimer les données existantes et créer un jeu d'essai complet
DELETE FROM public.t_personnel;

-- Insérer 100 employés gabonais avec des données plus variées
DO $$
DECLARE
    i INTEGER;
    noms_gabonais TEXT[] := ARRAY[
        'Mbega', 'Nzamba', 'Obiang', 'Mvé', 'Ella', 'Ondo', 'Ntoutoume', 'Mintsa', 
        'Kombila', 'Nguema', 'Ovono', 'Mba', 'Ekomy', 'Ossa', 'Maganga', 'Moubamba',
        'Ndong', 'Mintogo', 'Boussougou', 'Minkué', 'Owono', 'Nkoghe', 'Mouketou',
        'Tchibanga', 'Idiata', 'Mouendou', 'Nziengui', 'Kassa', 'Itoua', 'Moudouma',
        'Nze', 'Akendengue', 'Bongo', 'Eyeghe', 'Fang', 'Koumba', 'Lebigre', 'Manfoumbi',
        'Ngouabi', 'Okome', 'Pambou', 'Ratanga', 'Sima', 'Tonda', 'Vouma', 'Wora',
        'Yembi', 'Zigui', 'Assele', 'Bekale', 'Coco', 'Dikoume', 'Essono', 'Fegue'
    ];
    prenoms_hommes TEXT[] := ARRAY[
        'Jean-Baptiste', 'Pierre', 'Paul', 'André', 'François', 'Joseph', 'Michel',
        'Daniel', 'Emmanuel', 'Christian', 'Olivier', 'Alain', 'Henri', 'Roger',
        'Bernard', 'Marcel', 'Antoine', 'Nicolas', 'Vincent', 'Serge', 'Didier',
        'Pascal', 'Thierry', 'Claude', 'Eric', 'David', 'Patrick', 'Jean-Claude',
        'Yves', 'Louis', 'Raymond', 'Robert', 'Jacques', 'Gaston', 'Albert', 'Léon',
        'Sylvain', 'Fabrice', 'Laurent', 'Julien', 'Stéphane', 'Mathieu', 'Grégoire',
        'Jérôme', 'Cédric', 'Franck', 'Bruno', 'Gérard', 'Maurice'
    ];
    prenoms_femmes TEXT[] := ARRAY[
        'Marie', 'Françoise', 'Catherine', 'Sylvie', 'Nicole', 'Monique', 'Christine',
        'Dominique', 'Brigitte', 'Martine', 'Claudine', 'Josephine', 'Henriette',
        'Solange', 'Paulette', 'Georgette', 'Antoinette', 'Bernadette', 'Jeanne',
        'Rose', 'Elisabeth', 'Angélique', 'Véronique', 'Isabelle', 'Nathalie',
        'Sophie', 'Corinne', 'Chantal', 'Pierrette', 'Sandrine', 'Valérie', 'Céline',
        'Laure', 'Patricia', 'Danielle', 'Jacqueline', 'Odette', 'Michèle', 'Annie',
        'Florence', 'Sabine', 'Agnès', 'Martine', 'Colette', 'Simone', 'Denise'
    ];
    emplois TEXT[] := ARRAY[
        'Directeur Général', 'Directeur Financier', 'Directeur RH', 'Chef Comptable', 'Comptable',
        'Secrétaire de Direction', 'Secrétaire', 'Assistant RH', 'Responsable Commercial',
        'Commercial', 'Chef de Service', 'Superviseur', 'Technicien Supérieur', 'Technicien',
        'Mécanicien', 'Électricien', 'Chauffeur', 'Gardien', 'Agent d''entretien',
        'Informaticien', 'Ingénieur', 'Analyste', 'Contrôleur de Gestion', 'Auditeur',
        'Juriste', 'Conseiller', 'Formateur', 'Archiviste', 'Réceptionniste', 'Standardiste',
        'Magasinier', 'Logisticien', 'Agent de Sécurité', 'Femme de Ménage', 'Cuisinier'
    ];
    categories TEXT[] := ARRAY['A', 'B', 'C', 'D', 'E'];
    echelons TEXT[] := ARRAY['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
    departements TEXT[] := ARRAY[
        'Direction Générale', 'Administration', 'Comptabilité', 'Ressources Humaines', 
        'Production', 'Maintenance', 'Informatique', 'Commercial', 'Juridique',
        'Contrôle de Gestion', 'Audit', 'Formation', 'Logistique', 'Sécurité'
    ];
    situations TEXT[] := ARRAY['Célibataire', 'Marié(e)', 'Divorcé(e)', 'Veuf(ve)', 'Union libre'];
    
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
    FOR i IN 1..100 LOOP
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
        
        -- Salaire basé sur la catégorie et l'emploi
        CASE 
            WHEN emploi LIKE '%Directeur%' THEN salaire := 1500000 + (random() * 1000000)::INTEGER;
            WHEN emploi LIKE '%Chef%' OR emploi LIKE '%Responsable%' THEN salaire := 1000000 + (random() * 500000)::INTEGER;
            WHEN categorie = 'A' THEN salaire := 800000 + (random() * 500000)::INTEGER;
            WHEN categorie = 'B' THEN salaire := 500000 + (random() * 300000)::INTEGER;
            WHEN categorie = 'C' THEN salaire := 300000 + (random() * 200000)::INTEGER;
            WHEN categorie = 'D' THEN salaire := 200000 + (random() * 100000)::INTEGER;
            ELSE salaire := 150000 + (random() * 50000)::INTEGER;
        END CASE;
        
        -- Dates réalistes
        date_embauche := CURRENT_DATE - (random() * 5475)::INTEGER; -- Entre aujourd'hui et 15 ans
        date_naissance := date_embauche - (6570 + random() * 10950)::INTEGER; -- Entre 18 et 48 ans à l'embauche
        
        -- Situation familiale et enfants
        situation := situations[1 + (random() * (array_length(situations, 1) - 1))::INTEGER];
        IF situation IN ('Marié(e)', 'Union libre') THEN
            nb_enfants := (random() * 5)::INTEGER;
        ELSIF situation = 'Divorcé(e)' THEN
            nb_enfants := (random() * 3)::INTEGER;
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
            CASE WHEN random() > 0.05 THEN true ELSE false END, -- 95% actifs
            LOWER(prenom || '.' || nom || '@entreprise.ga'),
            '+241 0' || (1 + random() * 8)::INTEGER || LPAD((random() * 9999999)::INTEGER::TEXT, 7, '0'),
            date_naissance,
            situation,
            nb_enfants,
            'BP ' || (100 + random() * 9900)::INTEGER || ', ' || 
            CASE (random() * 3)::INTEGER 
                WHEN 0 THEN 'Libreville'
                WHEN 1 THEN 'Port-Gentil'
                ELSE 'Franceville'
            END || ', Gabon'
        );
    END LOOP;
END $$;

-- Créer les plans de paie
INSERT INTO public.t_plan_paie (c_code_plp, c_code_societe, c_libelle_plp, b_paie_defaut, b_valid, b_edit, d_creation_plp)
VALUES 
    ('PLAN001', 'SOC001', 'Plan Standard', true, true, false, CURRENT_DATE),
    ('PLAN002', 'SOC001', 'Plan Cadres', false, true, false, CURRENT_DATE),
    ('PLAN003', 'SOC001', 'Plan Direction', false, true, false, CURRENT_DATE);

-- Créer les profils
INSERT INTO public.t_profil (c_code_prl, c_code_plp, c_libelle_prl, c_code_tbull, d_creation_prl)
VALUES 
    ('PRF001', 'PLAN001', 'Employés Standard', 'BULL001', CURRENT_DATE),
    ('PRF002', 'PLAN001', 'Techniciens', 'BULL002', CURRENT_DATE),
    ('PRF003', 'PLAN002', 'Cadres Moyens', 'BULL003', CURRENT_DATE),
    ('PRF004', 'PLAN002', 'Cadres Supérieurs', 'BULL004', CURRENT_DATE),
    ('PRF005', 'PLAN003', 'Direction', 'BULL005', CURRENT_DATE);

-- Assigner des profils aux employés selon leur catégorie et fonction
UPDATE public.t_personnel 
SET c_code_prl = CASE 
    WHEN c_emploi LIKE '%Directeur%' THEN 'PRF005'
    WHEN c_emploi LIKE '%Chef%' OR c_emploi LIKE '%Responsable%' OR c_categorie = 'A' THEN 'PRF004'
    WHEN c_categorie = 'B' THEN 'PRF003'
    WHEN c_emploi LIKE '%Technicien%' OR c_emploi LIKE '%Informaticien%' OR c_emploi LIKE '%Ingénieur%' THEN 'PRF002'
    ELSE 'PRF001'
END;

-- Créer quelques rubriques de base si elles n'existent pas
INSERT INTO public.rubriques (code, libelle, type, mode_saisie, base, formule, devise, imposable, cotisable)
VALUES 
    ('SAL_BASE', 'Salaire de base', 'gain', 'saisie', '', '', 'FCFA', true, true),
    ('PRIME_ANCT', 'Prime d''ancienneté', 'gain', 'calcul', 'SAL_BASE', 'BASE * 0.05', 'FCFA', true, true),
    ('PRIME_TRANS', 'Prime de transport', 'gain', 'saisie', '', '', 'FCFA', false, false),
    ('CNSS_SAL', 'CNSS Salarié', 'retenue', 'calcul', 'SAL_BASE', 'BASE * 0.0375', 'FCFA', false, false),
    ('IMPOT', 'Impôt sur le revenu', 'retenue', 'calcul', 'NET_IMP', 'BASE * 0.15', 'FCFA', false, false)
ON CONFLICT (code) DO NOTHING;

-- Créer des éléments de paie pour certains employés
INSERT INTO public.elements_paie_employe (employe_id, code, libelle, type, montant, debut_validite, recurrence, actif)
SELECT 
    c_matric,
    'PRIME_TRANS',
    'Prime de transport',
    'prime',
    CASE 
        WHEN c_emploi LIKE '%Directeur%' THEN 100000
        WHEN c_emploi LIKE '%Chef%' OR c_emploi LIKE '%Responsable%' THEN 75000
        WHEN c_categorie IN ('A', 'B') THEN 50000
        ELSE 25000
    END,
    d_entree_ctr,
    'mensuel',
    true
FROM public.t_personnel 
WHERE random() > 0.3; -- 70% des employés ont une prime de transport

-- Ajouter des primes de performance aléatoirement
INSERT INTO public.elements_paie_employe (employe_id, code, libelle, type, montant, debut_validite, fin_validite, recurrence, actif)
SELECT 
    c_matric,
    'PRIME_PERF',
    'Prime de performance',
    'prime',
    (random() * 200000 + 50000)::INTEGER,
    CURRENT_DATE - INTERVAL '3 months',
    CURRENT_DATE + INTERVAL '9 months',
    'trimestriel',
    true
FROM public.t_personnel 
WHERE random() > 0.6 AND b_actif = true; -- 40% des employés actifs ont une prime de performance

-- Créer des taux de cotisation de base
INSERT INTO public.taux_cotisations (code, libelle, taux, type, part, actif)
VALUES 
    ('CNSS_SAL', 'CNSS Salarié', 3.75, 'retraite', 'salariale', true),
    ('CNSS_PAT', 'CNSS Patronal', 16.75, 'retraite', 'patronale', true),
    ('IMPOT_REV', 'Impôt sur le revenu', 15.0, 'autre', 'salariale', true),
    ('TAXE_APP', 'Taxe d''apprentissage', 2.0, 'autre', 'patronale', true)
ON CONFLICT (code) DO NOTHING;
