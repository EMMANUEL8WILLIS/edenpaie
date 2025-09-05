
-- Vérifier et configurer les politiques RLS pour la table t_personnel
-- D'abord, désactiver temporairement RLS pour permettre l'accès aux données
ALTER TABLE public.t_personnel DISABLE ROW LEVEL SECURITY;

-- Ou si vous préférez garder RLS activé, créer une politique permissive
-- ALTER TABLE public.t_personnel ENABLE ROW LEVEL SECURITY;
-- CREATE POLICY "Allow public read access to personnel" ON public.t_personnel FOR SELECT USING (true);
