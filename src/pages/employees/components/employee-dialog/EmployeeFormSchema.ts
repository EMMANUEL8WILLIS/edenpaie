
import { z } from "zod";

export const employeeSchema = z.object({
  c_matric: z.string().min(1, "Le matricule est requis"),
  c_nom: z.string().min(1, "Le nom est requis"),
  c_prenom: z.string().optional(),
  c_emploi: z.string().optional(),
  c_categorie: z.string().optional(),
  c_echelon: z.string().optional(),
  c_departement: z.string().optional(),
  d_naiss: z.string().optional(),
  c_adresse_emp: z.string().optional(),
  c_ville_emp: z.string().optional(),
  c_cp_emp: z.string().optional(),
  c_tel: z.string().optional(),
  l_mail: z.string().email("Email invalide").optional().or(z.literal("")),
  c_sitfam: z.string().optional(),
  d_entree_ctr: z.string().optional(),
  m_salbas: z.number().positive("Le salaire doit être positif").optional(),
  b_actif: z.boolean().default(true),
});

export type EmployeeSchemaType = z.infer<typeof employeeSchema>;
