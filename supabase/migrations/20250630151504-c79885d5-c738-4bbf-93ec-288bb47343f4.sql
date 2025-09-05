
-- Insérer des taux de cotisations de base pour le Gabon
INSERT INTO public.taux_cotisations (code, libelle, taux, type, part, actif) VALUES
('CNSS', 'Caisse Nationale de Sécurité Sociale', 3.5, 'retraite', 'salariale', true),
('CNSS_PAT', 'CNSS - Part patronale', 16.0, 'retraite', 'patronale', true),
('CNAMGS', 'Caisse Nationale d''Assurance Maladie', 2.5, 'maladie', 'salariale', true),
('CNAMGS_PAT', 'CNAMGS - Part patronale', 7.5, 'maladie', 'patronale', true),
('IMPOT', 'Impôt sur le revenu', 0.0, 'autre', 'salariale', true),
('ACCIDENT', 'Assurance accident du travail', 0.0, 'accident', 'salariale', true),
('ACCIDENT_PAT', 'Assurance accident - Part patronale', 2.0, 'accident', 'patronale', true)
ON CONFLICT (code) DO NOTHING;

-- Mise à jour des taux d'impôt selon les tranches gabonaises
UPDATE public.taux_cotisations 
SET taux = 5.0 
WHERE code = 'IMPOT';

-- Insérer des éléments de paie pour quelques employés (primes, indemnités, etc.)
INSERT INTO public.elements_paie_employe (employe_id, code, libelle, type, montant, debut_validite, actif) VALUES
-- Employé EMP0001
('EMP0001', 'PRIME_TRANSPORT', 'Prime de transport', 'prime', 25000, CURRENT_DATE, true),
('EMP0001', 'PRIME_ANCIENNETE', 'Prime d''ancienneté', 'prime', 15000, CURRENT_DATE, true),
('EMP0001', 'INDEMNITE_LOGEMENT', 'Indemnité de logement', 'indemnite', 50000, CURRENT_DATE, true),

-- Employé EMP0002
('EMP0002', 'PRIME_TRANSPORT', 'Prime de transport', 'prime', 25000, CURRENT_DATE, true),
('EMP0002', 'PRIME_RESPONSABILITE', 'Prime de responsabilité', 'prime', 30000, CURRENT_DATE, true),

-- Employé EMP0003
('EMP0003', 'PRIME_TRANSPORT', 'Prime de transport', 'prime', 25000, CURRENT_DATE, true),
('EMP0003', 'PRIME_TECHNICITE', 'Prime de technicité', 'prime', 20000, CURRENT_DATE, true),
('EMP0003', 'AVANTAGE_NATURE', 'Avantage en nature', 'avantage', 15000, CURRENT_DATE, true),

-- Employé EMP0004
('EMP0004', 'PRIME_TRANSPORT', 'Prime de transport', 'prime', 25000, CURRENT_DATE, true),
('EMP0004', 'PRIME_PRODUCTION', 'Prime de production', 'prime', 40000, CURRENT_DATE, true),

-- Employé EMP0005
('EMP0005', 'PRIME_TRANSPORT', 'Prime de transport', 'prime', 25000, CURRENT_DATE, true),
('EMP0005', 'PRIME_HIERARCHIQUE', 'Prime hiérarchique', 'prime', 35000, CURRENT_DATE, true),
('EMP0005', 'INDEMNITE_FONCTION', 'Indemnité de fonction', 'indemnite', 25000, CURRENT_DATE, true),

-- Employé EMP0006
('EMP0006', 'PRIME_TRANSPORT', 'Prime de transport', 'prime', 25000, CURRENT_DATE, true),
('EMP0006', 'PRIME_ASSIDUITÉ', 'Prime d''assiduité', 'prime', 10000, CURRENT_DATE, true),

-- Employé EMP0007
('EMP0007', 'PRIME_TRANSPORT', 'Prime de transport', 'prime', 25000, CURRENT_DATE, true),
('EMP0007', 'PRIME_INFORMATIQUE', 'Prime informatique', 'prime', 45000, CURRENT_DATE, true),
('EMP0007', 'INDEMNITE_MISSION', 'Indemnité de mission', 'indemnite', 20000, CURRENT_DATE, true),

-- Employé EMP0008
('EMP0008', 'PRIME_TRANSPORT', 'Prime de transport', 'prime', 25000, CURRENT_DATE, true),
('EMP0008', 'PRIME_DIRECTION', 'Prime de direction', 'prime', 75000, CURRENT_DATE, true),
('EMP0008', 'INDEMNITE_REPRESENTATION', 'Indemnité de représentation', 'indemnite', 40000, CURRENT_DATE, true),

-- Employé EMP0009
('EMP0009', 'PRIME_TRANSPORT', 'Prime de transport', 'prime', 25000, CURRENT_DATE, true),
('EMP0009', 'PRIME_COMMERCIAL', 'Prime commerciale', 'prime', 35000, CURRENT_DATE, true),

-- Employé EMP0010
('EMP0010', 'PRIME_TRANSPORT', 'Prime de transport', 'prime', 25000, CURRENT_DATE, true),
('EMP0010', 'PRIME_MAINTENANCE', 'Prime de maintenance', 'prime', 30000, CURRENT_DATE, true),
('EMP0010', 'RETENUE_AVANCE', 'Retenue sur avance', 'retenue', 15000, CURRENT_DATE, true)
ON CONFLICT (employe_id, code) DO NOTHING;
