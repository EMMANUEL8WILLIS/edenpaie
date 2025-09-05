export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      abonnements: {
        Row: {
          created_at: string | null
          date_debut: string | null
          date_fin: string | null
          essai_gratuit: boolean | null
          id: string
          plan: string
          statut: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          date_debut?: string | null
          date_fin?: string | null
          essai_gratuit?: boolean | null
          id?: string
          plan: string
          statut?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          date_debut?: string | null
          date_fin?: string | null
          essai_gratuit?: boolean | null
          id?: string
          plan?: string
          statut?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      acteur_programme: {
        Row: {
          acteur_id: string
          created_at: string | null
          programme_id: string
          updated_at: string | null
        }
        Insert: {
          acteur_id: string
          created_at?: string | null
          programme_id: string
          updated_at?: string | null
        }
        Update: {
          acteur_id?: string
          created_at?: string | null
          programme_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "acteur_programme_acteur_id_fkey"
            columns: ["acteur_id"]
            isOneToOne: false
            referencedRelation: "acteurs_bop"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "acteur_programme_programme_id_fkey"
            columns: ["programme_id"]
            isOneToOne: false
            referencedRelation: "programme"
            referencedColumns: ["id"]
          },
        ]
      }
      acteurs_bop: {
        Row: {
          created_at: string | null
          id: string
          nom_acteur: string
          role: Database["public"]["Enums"]["acteur_role"] | null
          unite_operationnelle: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          nom_acteur: string
          role?: Database["public"]["Enums"]["acteur_role"] | null
          unite_operationnelle?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          nom_acteur?: string
          role?: Database["public"]["Enums"]["acteur_role"] | null
          unite_operationnelle?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      acteurs_performance: {
        Row: {
          acteur_id: string
          created_at: string | null
          id: string
          performance_id: string
          updated_at: string | null
        }
        Insert: {
          acteur_id: string
          created_at?: string | null
          id?: string
          performance_id: string
          updated_at?: string | null
        }
        Update: {
          acteur_id?: string
          created_at?: string | null
          id?: string
          performance_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "acteurs_performance_acteur_id_fkey"
            columns: ["acteur_id"]
            isOneToOne: false
            referencedRelation: "acteurs_bop"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "acteurs_performance_performance_id_fkey"
            columns: ["performance_id"]
            isOneToOne: false
            referencedRelation: "performance_bop"
            referencedColumns: ["id"]
          },
        ]
      }
      activites_principales: {
        Row: {
          created_at: string | null
          echeance: string
          fiche_bop_id: string
          id: string
          indicateur_realisation: string
          intitule: string
          numero: string
          uo_responsable: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          echeance: string
          fiche_bop_id: string
          id?: string
          indicateur_realisation: string
          intitule: string
          numero: string
          uo_responsable: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          echeance?: string
          fiche_bop_id?: string
          id?: string
          indicateur_realisation?: string
          intitule?: string
          numero?: string
          uo_responsable?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "activites_principales_fiche_bop_id_fkey"
            columns: ["fiche_bop_id"]
            isOneToOne: false
            referencedRelation: "fiche_bop"
            referencedColumns: ["id"]
          },
        ]
      }
      activity_logs: {
        Row: {
          action: string
          details: Json | null
          id: string
          ip: string | null
          module: string
          timestamp: string | null
          user_id: string | null
        }
        Insert: {
          action: string
          details?: Json | null
          id?: string
          ip?: string | null
          module: string
          timestamp?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          details?: Json | null
          id?: string
          ip?: string | null
          module?: string
          timestamp?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "activity_logs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "utilisateurs"
            referencedColumns: ["id"]
          },
        ]
      }
      applications: {
        Row: {
          applied_at: string | null
          candidate_id: string
          cover_letter: string | null
          cv_url: string | null
          id: string
          job_offer_id: string
          status: string | null
          updated_at: string | null
        }
        Insert: {
          applied_at?: string | null
          candidate_id: string
          cover_letter?: string | null
          cv_url?: string | null
          id?: string
          job_offer_id: string
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          applied_at?: string | null
          candidate_id?: string
          cover_letter?: string | null
          cv_url?: string | null
          id?: string
          job_offer_id?: string
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "applications_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "applications_job_offer_id_fkey"
            columns: ["job_offer_id"]
            isOneToOne: false
            referencedRelation: "job_offers"
            referencedColumns: ["id"]
          },
        ]
      }
      approvisionnements: {
        Row: {
          budget_id: number
          created_at: string | null
          date_prevision: string
          date_realisation: string | null
          id: number
          montant: number
          statut: Database["public"]["Enums"]["approvisionnement_statut"]
          updated_at: string | null
          user_id: string
        }
        Insert: {
          budget_id: number
          created_at?: string | null
          date_prevision: string
          date_realisation?: string | null
          id?: number
          montant: number
          statut?: Database["public"]["Enums"]["approvisionnement_statut"]
          updated_at?: string | null
          user_id?: string
        }
        Update: {
          budget_id?: number
          created_at?: string | null
          date_prevision?: string
          date_realisation?: string | null
          id?: number
          montant?: number
          statut?: Database["public"]["Enums"]["approvisionnement_statut"]
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "approvisionnements_budget_id_fkey"
            columns: ["budget_id"]
            isOneToOne: false
            referencedRelation: "budget"
            referencedColumns: ["id_budget"]
          },
        ]
      }
      avenants: {
        Row: {
          created_at: string | null
          date_creation: string | null
          description: string | null
          id: string
          marche_id: string
          montant_modification: number
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          date_creation?: string | null
          description?: string | null
          id?: string
          marche_id: string
          montant_modification: number
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          date_creation?: string | null
          description?: string | null
          id?: string
          marche_id?: string
          montant_modification?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "avenants_marche_id_fkey"
            columns: ["marche_id"]
            isOneToOne: false
            referencedRelation: "marches"
            referencedColumns: ["id"]
          },
        ]
      }
      budget: {
        Row: {
          approvisionnement: number | null
          credit_disponible: number | null
          date_creation: string | null
          date_mise_a_jour: string | null
          id_budget: number
          ligne_budgetaire: string | null
          mise_a_disposition: number | null
          mission: string | null
          programme: string | null
        }
        Insert: {
          approvisionnement?: number | null
          credit_disponible?: number | null
          date_creation?: string | null
          date_mise_a_jour?: string | null
          id_budget: number
          ligne_budgetaire?: string | null
          mise_a_disposition?: number | null
          mission?: string | null
          programme?: string | null
        }
        Update: {
          approvisionnement?: number | null
          credit_disponible?: number | null
          date_creation?: string | null
          date_mise_a_jour?: string | null
          id_budget?: number
          ligne_budgetaire?: string | null
          mise_a_disposition?: number | null
          mission?: string | null
          programme?: string | null
        }
        Relationships: []
      }
      budget_alloue: {
        Row: {
          created_at: string | null
          fiche_bop_id: string
          id: string
          mode_financement: string
          montant: number
          nature_depense: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          fiche_bop_id: string
          id?: string
          mode_financement: string
          montant: number
          nature_depense: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          fiche_bop_id?: string
          id?: string
          mode_financement?: string
          montant?: number
          nature_depense?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "budget_alloue_fiche_bop_id_fkey"
            columns: ["fiche_bop_id"]
            isOneToOne: false
            referencedRelation: "fiche_bop"
            referencedColumns: ["id"]
          },
        ]
      }
      budget_bop: {
        Row: {
          approvisionnement: number | null
          created_at: string | null
          credit_disponible: number | null
          date_creation: string | null
          date_mise_a_jour: string | null
          id: string
          ligne_budgetaire: string | null
          mise_a_disposition: number | null
          mission: string | null
          programme: string | null
          updated_at: string | null
        }
        Insert: {
          approvisionnement?: number | null
          created_at?: string | null
          credit_disponible?: number | null
          date_creation?: string | null
          date_mise_a_jour?: string | null
          id?: string
          ligne_budgetaire?: string | null
          mise_a_disposition?: number | null
          mission?: string | null
          programme?: string | null
          updated_at?: string | null
        }
        Update: {
          approvisionnement?: number | null
          created_at?: string | null
          credit_disponible?: number | null
          date_creation?: string | null
          date_mise_a_jour?: string | null
          id?: string
          ligne_budgetaire?: string | null
          mise_a_disposition?: number | null
          mission?: string | null
          programme?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      budget_nomenclature: {
        Row: {
          attribution_produits_adp: number | null
          budget_n_avec_adp: number | null
          budget_n_hors_adp: number | null
          budget_n_minus_1: number | null
          created_at: string | null
          ecart: number | null
          id: string
          libelle: string
          mission_code: number | null
          mission_libelle: string | null
          nomenclature: string
          programme_code: string | null
          programme_libelle: string | null
          titre_code: number | null
          titre_libelle: string | null
          unite_operationnelle_code: string | null
          unite_operationnelle_libelle: string | null
          updated_at: string | null
        }
        Insert: {
          attribution_produits_adp?: number | null
          budget_n_avec_adp?: number | null
          budget_n_hors_adp?: number | null
          budget_n_minus_1?: number | null
          created_at?: string | null
          ecart?: number | null
          id?: string
          libelle: string
          mission_code?: number | null
          mission_libelle?: string | null
          nomenclature: string
          programme_code?: string | null
          programme_libelle?: string | null
          titre_code?: number | null
          titre_libelle?: string | null
          unite_operationnelle_code?: string | null
          unite_operationnelle_libelle?: string | null
          updated_at?: string | null
        }
        Update: {
          attribution_produits_adp?: number | null
          budget_n_avec_adp?: number | null
          budget_n_hors_adp?: number | null
          budget_n_minus_1?: number | null
          created_at?: string | null
          ecart?: number | null
          id?: string
          libelle?: string
          mission_code?: number | null
          mission_libelle?: string | null
          nomenclature?: string
          programme_code?: string | null
          programme_libelle?: string | null
          titre_code?: number | null
          titre_libelle?: string | null
          unite_operationnelle_code?: string | null
          unite_operationnelle_libelle?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      calculs_fiscaux: {
        Row: {
          base_imposable: number
          created_at: string | null
          date_calcul: string | null
          exercice_id: string | null
          id: string
          montant_impot: number
          taux_applique: number
          type_impot: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          base_imposable: number
          created_at?: string | null
          date_calcul?: string | null
          exercice_id?: string | null
          id?: string
          montant_impot: number
          taux_applique: number
          type_impot: string
          updated_at?: string | null
          user_id?: string
        }
        Update: {
          base_imposable?: number
          created_at?: string | null
          date_calcul?: string | null
          exercice_id?: string | null
          id?: string
          montant_impot?: number
          taux_applique?: number
          type_impot?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "calculs_fiscaux_exercice_id_fkey"
            columns: ["exercice_id"]
            isOneToOne: false
            referencedRelation: "exercices"
            referencedColumns: ["id"]
          },
        ]
      }
      candidats: {
        Row: {
          created_at: string | null
          cv_url: string | null
          email: string
          id: string
          lettre_motivation: string | null
          nom: string
          prenom: string
          recrutement_id: string
          statut: Database["public"]["Enums"]["candidat_statut"]
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          cv_url?: string | null
          email: string
          id?: string
          lettre_motivation?: string | null
          nom: string
          prenom: string
          recrutement_id: string
          statut?: Database["public"]["Enums"]["candidat_statut"]
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          cv_url?: string | null
          email?: string
          id?: string
          lettre_motivation?: string | null
          nom?: string
          prenom?: string
          recrutement_id?: string
          statut?: Database["public"]["Enums"]["candidat_statut"]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "candidats_recrutement_id_fkey"
            columns: ["recrutement_id"]
            isOneToOne: false
            referencedRelation: "recrutements"
            referencedColumns: ["id"]
          },
        ]
      }
      candidats_recrutement: {
        Row: {
          applied_date: string | null
          created_at: string | null
          cv_url: string | null
          email: string
          experience: string | null
          id: string
          location: string | null
          name: string
          notes: string | null
          phone: string | null
          position: string
          processus_id: string
          score: number | null
          status: string
          tags: string[] | null
          updated_at: string | null
        }
        Insert: {
          applied_date?: string | null
          created_at?: string | null
          cv_url?: string | null
          email: string
          experience?: string | null
          id?: string
          location?: string | null
          name: string
          notes?: string | null
          phone?: string | null
          position: string
          processus_id: string
          score?: number | null
          status: string
          tags?: string[] | null
          updated_at?: string | null
        }
        Update: {
          applied_date?: string | null
          created_at?: string | null
          cv_url?: string | null
          email?: string
          experience?: string | null
          id?: string
          location?: string | null
          name?: string
          notes?: string | null
          phone?: string | null
          position?: string
          processus_id?: string
          score?: number | null
          status?: string
          tags?: string[] | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "candidats_recrutement_processus_id_fkey"
            columns: ["processus_id"]
            isOneToOne: false
            referencedRelation: "processus_recrutement"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          adresse: string | null
          compte_id: string | null
          created_at: string | null
          id: string
          nom: string
          solde: number | null
          updated_at: string | null
        }
        Insert: {
          adresse?: string | null
          compte_id?: string | null
          created_at?: string | null
          id?: string
          nom: string
          solde?: number | null
          updated_at?: string | null
        }
        Update: {
          adresse?: string | null
          compte_id?: string | null
          created_at?: string | null
          id?: string
          nom?: string
          solde?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "clients_compte_id_fkey"
            columns: ["compte_id"]
            isOneToOne: false
            referencedRelation: "comptes"
            referencedColumns: ["id"]
          },
        ]
      }
      collaborateurs: {
        Row: {
          adresse: string | null
          created_at: string
          date_embauche: string
          date_naissance: string | null
          departement: string | null
          email: string
          id: string
          manager_id: string | null
          nom: string
          notes: string | null
          numero_securite_sociale: string | null
          poste: string | null
          prenom: string
          salaire: number | null
          statut: string
          telephone: string | null
          type_contrat: string
          updated_at: string
        }
        Insert: {
          adresse?: string | null
          created_at?: string
          date_embauche: string
          date_naissance?: string | null
          departement?: string | null
          email: string
          id?: string
          manager_id?: string | null
          nom: string
          notes?: string | null
          numero_securite_sociale?: string | null
          poste?: string | null
          prenom: string
          salaire?: number | null
          statut?: string
          telephone?: string | null
          type_contrat?: string
          updated_at?: string
        }
        Update: {
          adresse?: string | null
          created_at?: string
          date_embauche?: string
          date_naissance?: string | null
          departement?: string | null
          email?: string
          id?: string
          manager_id?: string | null
          nom?: string
          notes?: string | null
          numero_securite_sociale?: string | null
          poste?: string | null
          prenom?: string
          salaire?: number | null
          statut?: string
          telephone?: string | null
          type_contrat?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "collaborateurs_manager_id_fkey"
            columns: ["manager_id"]
            isOneToOne: false
            referencedRelation: "collaborateurs"
            referencedColumns: ["id"]
          },
        ]
      }
      company_metrics: {
        Row: {
          company_id: string
          created_at: string
          id: string
          metric_type: string
          metric_value: number
          period_end: string
          period_start: string
        }
        Insert: {
          company_id: string
          created_at?: string
          id?: string
          metric_type: string
          metric_value: number
          period_end: string
          period_start: string
        }
        Update: {
          company_id?: string
          created_at?: string
          id?: string
          metric_type?: string
          metric_value?: number
          period_end?: string
          period_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_metrics_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      company_profiles: {
        Row: {
          company_name: string
          created_at: string
          description: string | null
          founded_year: number
          headquarters_address: string
          headquarters_city: string
          headquarters_country: string
          headquarters_postal_code: string
          id: string
          industry: string
          legal_form: string
          legal_name: string
          registration_number: string
          siret: string
          size_category: string
          updated_at: string
          user_id: string
          verification_documents: Json | null
          verification_status: string | null
          website_url: string | null
        }
        Insert: {
          company_name: string
          created_at?: string
          description?: string | null
          founded_year: number
          headquarters_address: string
          headquarters_city: string
          headquarters_country?: string
          headquarters_postal_code: string
          id?: string
          industry: string
          legal_form: string
          legal_name: string
          registration_number: string
          siret: string
          size_category: string
          updated_at?: string
          user_id: string
          verification_documents?: Json | null
          verification_status?: string | null
          website_url?: string | null
        }
        Update: {
          company_name?: string
          created_at?: string
          description?: string | null
          founded_year?: number
          headquarters_address?: string
          headquarters_city?: string
          headquarters_country?: string
          headquarters_postal_code?: string
          id?: string
          industry?: string
          legal_form?: string
          legal_name?: string
          registration_number?: string
          siret?: string
          size_category?: string
          updated_at?: string
          user_id?: string
          verification_documents?: Json | null
          verification_status?: string | null
          website_url?: string | null
        }
        Relationships: []
      }
      company_reviews: {
        Row: {
          anonymous: boolean | null
          comment: string | null
          company_id: string
          created_at: string
          id: string
          rating: number
          reviewer_id: string
          title: string
          updated_at: string
          verified_experience: boolean | null
        }
        Insert: {
          anonymous?: boolean | null
          comment?: string | null
          company_id: string
          created_at?: string
          id?: string
          rating: number
          reviewer_id: string
          title: string
          updated_at?: string
          verified_experience?: boolean | null
        }
        Update: {
          anonymous?: boolean | null
          comment?: string | null
          company_id?: string
          created_at?: string
          id?: string
          rating?: number
          reviewer_id?: string
          title?: string
          updated_at?: string
          verified_experience?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "company_reviews_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      comptes: {
        Row: {
          classe: Database["public"]["Enums"]["compte_classe"]
          compte_centralisateur_id: string | null
          created_at: string | null
          id: string
          intitule: string
          mode_enregistrement: string | null
          numero: string
          rattachement: Database["public"]["Enums"]["rattachement_type"]
          sens_fonctionnement: Database["public"]["Enums"]["compte_sens"]
          solde: number | null
          type: Database["public"]["Enums"]["compte_type"]
          type_bilan: boolean | null
          type_gestion: boolean | null
          type_ordre: boolean | null
          type_tiers: boolean | null
          type_tresorerie: boolean | null
          updated_at: string | null
        }
        Insert: {
          classe: Database["public"]["Enums"]["compte_classe"]
          compte_centralisateur_id?: string | null
          created_at?: string | null
          id?: string
          intitule: string
          mode_enregistrement?: string | null
          numero: string
          rattachement: Database["public"]["Enums"]["rattachement_type"]
          sens_fonctionnement: Database["public"]["Enums"]["compte_sens"]
          solde?: number | null
          type: Database["public"]["Enums"]["compte_type"]
          type_bilan?: boolean | null
          type_gestion?: boolean | null
          type_ordre?: boolean | null
          type_tiers?: boolean | null
          type_tresorerie?: boolean | null
          updated_at?: string | null
        }
        Update: {
          classe?: Database["public"]["Enums"]["compte_classe"]
          compte_centralisateur_id?: string | null
          created_at?: string | null
          id?: string
          intitule?: string
          mode_enregistrement?: string | null
          numero?: string
          rattachement?: Database["public"]["Enums"]["rattachement_type"]
          sens_fonctionnement?: Database["public"]["Enums"]["compte_sens"]
          solde?: number | null
          type?: Database["public"]["Enums"]["compte_type"]
          type_bilan?: boolean | null
          type_gestion?: boolean | null
          type_ordre?: boolean | null
          type_tiers?: boolean | null
          type_tresorerie?: boolean | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "comptes_compte_centralisateur_id_fkey"
            columns: ["compte_centralisateur_id"]
            isOneToOne: false
            referencedRelation: "comptes"
            referencedColumns: ["id"]
          },
        ]
      }
      credits: {
        Row: {
          budget_id: string
          created_at: string | null
          date_attribution: string
          id: number
          montant: number
          statut: Database["public"]["Enums"]["credit_statut"]
          type_credit: Database["public"]["Enums"]["credit_type"]
          updated_at: string | null
        }
        Insert: {
          budget_id: string
          created_at?: string | null
          date_attribution: string
          id?: number
          montant: number
          statut?: Database["public"]["Enums"]["credit_statut"]
          type_credit: Database["public"]["Enums"]["credit_type"]
          updated_at?: string | null
        }
        Update: {
          budget_id?: string
          created_at?: string | null
          date_attribution?: string
          id?: number
          montant?: number
          statut?: Database["public"]["Enums"]["credit_statut"]
          type_credit?: Database["public"]["Enums"]["credit_type"]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "credits_budget_id_fkey"
            columns: ["budget_id"]
            isOneToOne: false
            referencedRelation: "budget_bop"
            referencedColumns: ["id"]
          },
        ]
      }
      depenses: {
        Row: {
          beneficiaire: string | null
          budget_id: string | null
          created_at: string | null
          date_engagement: string | null
          date_liquidation: string | null
          date_reglement: string | null
          description: string | null
          id: string
          montant: number
          reference: string
          statut: Database["public"]["Enums"]["depense_statut"]
          type_depense: Database["public"]["Enums"]["depense_type"]
          updated_at: string | null
        }
        Insert: {
          beneficiaire?: string | null
          budget_id?: string | null
          created_at?: string | null
          date_engagement?: string | null
          date_liquidation?: string | null
          date_reglement?: string | null
          description?: string | null
          id?: string
          montant: number
          reference: string
          statut: Database["public"]["Enums"]["depense_statut"]
          type_depense: Database["public"]["Enums"]["depense_type"]
          updated_at?: string | null
        }
        Update: {
          beneficiaire?: string | null
          budget_id?: string | null
          created_at?: string | null
          date_engagement?: string | null
          date_liquidation?: string | null
          date_reglement?: string | null
          description?: string | null
          id?: string
          montant?: number
          reference?: string
          statut?: Database["public"]["Enums"]["depense_statut"]
          type_depense?: Database["public"]["Enums"]["depense_type"]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_depense_budget"
            columns: ["budget_id"]
            isOneToOne: false
            referencedRelation: "budget_bop"
            referencedColumns: ["id"]
          },
        ]
      }
      deployments: {
        Row: {
          admin_email: string
          company_address: string | null
          company_name: string
          company_phone: string | null
          company_website: string | null
          created_at: string | null
          features: Json | null
          id: string
          last_access: string | null
          last_update: string | null
          logo_url: string | null
          name: string
          plan: string | null
          platform: string | null
          status: string
          subdomain: string | null
          type: string
          updated_at: string | null
          users_count: number | null
          version: string | null
        }
        Insert: {
          admin_email: string
          company_address?: string | null
          company_name: string
          company_phone?: string | null
          company_website?: string | null
          created_at?: string | null
          features?: Json | null
          id?: string
          last_access?: string | null
          last_update?: string | null
          logo_url?: string | null
          name: string
          plan?: string | null
          platform?: string | null
          status?: string
          subdomain?: string | null
          type: string
          updated_at?: string | null
          users_count?: number | null
          version?: string | null
        }
        Update: {
          admin_email?: string
          company_address?: string | null
          company_name?: string
          company_phone?: string | null
          company_website?: string | null
          created_at?: string | null
          features?: Json | null
          id?: string
          last_access?: string | null
          last_update?: string | null
          logo_url?: string | null
          name?: string
          plan?: string | null
          platform?: string | null
          status?: string
          subdomain?: string | null
          type?: string
          updated_at?: string | null
          users_count?: number | null
          version?: string | null
        }
        Relationships: []
      }
      ecritures_comptables: {
        Row: {
          compte_id: string
          created_at: string | null
          credit: number | null
          date: string
          debit: number | null
          id: string
          journal_id: string | null
          libelle: string
          periode_id: string
          piece_id: string
          sens: string | null
          updated_at: string | null
        }
        Insert: {
          compte_id: string
          created_at?: string | null
          credit?: number | null
          date: string
          debit?: number | null
          id?: string
          journal_id?: string | null
          libelle: string
          periode_id: string
          piece_id: string
          sens?: string | null
          updated_at?: string | null
        }
        Update: {
          compte_id?: string
          created_at?: string | null
          credit?: number | null
          date?: string
          debit?: number | null
          id?: string
          journal_id?: string | null
          libelle?: string
          periode_id?: string
          piece_id?: string
          sens?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ecritures_comptables_compte_id_fkey"
            columns: ["compte_id"]
            isOneToOne: false
            referencedRelation: "comptes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ecritures_comptables_journal_id_fkey"
            columns: ["journal_id"]
            isOneToOne: false
            referencedRelation: "journaux"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ecritures_comptables_periode_id_fkey"
            columns: ["periode_id"]
            isOneToOne: false
            referencedRelation: "periodes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ecritures_comptables_piece_id_fkey"
            columns: ["piece_id"]
            isOneToOne: false
            referencedRelation: "pieces_comptables"
            referencedColumns: ["id"]
          },
        ]
      }
      elements_paie_employe: {
        Row: {
          actif: boolean | null
          code: string
          created_at: string | null
          debut_validite: string | null
          employe_id: string
          fin_validite: string | null
          id: string
          libelle: string
          montant: number
          recurrence: string | null
          type: string
          updated_at: string | null
        }
        Insert: {
          actif?: boolean | null
          code: string
          created_at?: string | null
          debut_validite?: string | null
          employe_id: string
          fin_validite?: string | null
          id?: string
          libelle: string
          montant: number
          recurrence?: string | null
          type: string
          updated_at?: string | null
        }
        Update: {
          actif?: boolean | null
          code?: string
          created_at?: string | null
          debut_validite?: string | null
          employe_id?: string
          fin_validite?: string | null
          id?: string
          libelle?: string
          montant?: number
          recurrence?: string | null
          type?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      entites: {
        Row: {
          created_at: string | null
          id: string
          nom: string
          organisation_id: string
          parent_id: string | null
          type: Database["public"]["Enums"]["entite_type"]
        }
        Insert: {
          created_at?: string | null
          id?: string
          nom: string
          organisation_id: string
          parent_id?: string | null
          type: Database["public"]["Enums"]["entite_type"]
        }
        Update: {
          created_at?: string | null
          id?: string
          nom?: string
          organisation_id?: string
          parent_id?: string | null
          type?: Database["public"]["Enums"]["entite_type"]
        }
        Relationships: [
          {
            foreignKeyName: "entites_organisation_id_fkey"
            columns: ["organisation_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entites_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "entites"
            referencedColumns: ["id"]
          },
        ]
      }
      espaces_clients: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          nom: string
          schema_name: string
          statut: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          nom: string
          schema_name: string
          statut?: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          nom?: string
          schema_name?: string
          statut?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      etapes_recrutement: {
        Row: {
          assigned_to: string | null
          completed_at: string | null
          created_at: string | null
          description: string | null
          due_date: string | null
          id: string
          name: string
          order_index: number
          processus_id: string
          status: string
          updated_at: string | null
        }
        Insert: {
          assigned_to?: string | null
          completed_at?: string | null
          created_at?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          name: string
          order_index: number
          processus_id: string
          status: string
          updated_at?: string | null
        }
        Update: {
          assigned_to?: string | null
          completed_at?: string | null
          created_at?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          name?: string
          order_index?: number
          processus_id?: string
          status?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "etapes_recrutement_processus_id_fkey"
            columns: ["processus_id"]
            isOneToOne: false
            referencedRelation: "processus_recrutement"
            referencedColumns: ["id"]
          },
        ]
      }
      evaluations_performance: {
        Row: {
          collaborateur_id: string
          commentaires: string | null
          created_at: string | null
          id: string
          periode: string
          score_global: number | null
          updated_at: string | null
        }
        Insert: {
          collaborateur_id: string
          commentaires?: string | null
          created_at?: string | null
          id?: string
          periode: string
          score_global?: number | null
          updated_at?: string | null
        }
        Update: {
          collaborateur_id?: string
          commentaires?: string | null
          created_at?: string | null
          id?: string
          periode?: string
          score_global?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "evaluations_performance_collaborateur_id_fkey"
            columns: ["collaborateur_id"]
            isOneToOne: false
            referencedRelation: "utilisateurs"
            referencedColumns: ["id"]
          },
        ]
      }
      exercices: {
        Row: {
          annee: string
          cloture: boolean | null
          created_at: string | null
          date_debut: string
          date_fin: string
          etat: string | null
          id: string
          updated_at: string | null
        }
        Insert: {
          annee: string
          cloture?: boolean | null
          created_at?: string | null
          date_debut: string
          date_fin: string
          etat?: string | null
          id?: string
          updated_at?: string | null
        }
        Update: {
          annee?: string
          cloture?: boolean | null
          created_at?: string | null
          date_debut?: string
          date_fin?: string
          etat?: string | null
          id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      fiche_bop: {
        Row: {
          budget_allocation: number | null
          cible_annuelle: number | null
          commentaires: string | null
          created_at: string | null
          date_creation: string
          evaluations_prevues: string | null
          finalite_programme: string | null
          id: string
          indicateur_performance: string
          mecanisme_suivi: string | null
          ministere_institution: string | null
          objectif: string
          outils_suivi: string | null
          programme_id: string
          statut: string | null
          updated_at: string | null
        }
        Insert: {
          budget_allocation?: number | null
          cible_annuelle?: number | null
          commentaires?: string | null
          created_at?: string | null
          date_creation?: string
          evaluations_prevues?: string | null
          finalite_programme?: string | null
          id?: string
          indicateur_performance: string
          mecanisme_suivi?: string | null
          ministere_institution?: string | null
          objectif: string
          outils_suivi?: string | null
          programme_id: string
          statut?: string | null
          updated_at?: string | null
        }
        Update: {
          budget_allocation?: number | null
          cible_annuelle?: number | null
          commentaires?: string | null
          created_at?: string | null
          date_creation?: string
          evaluations_prevues?: string | null
          finalite_programme?: string | null
          id?: string
          indicateur_performance?: string
          mecanisme_suivi?: string | null
          ministere_institution?: string | null
          objectif?: string
          outils_suivi?: string | null
          programme_id?: string
          statut?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fiche_bop_programme_id_fkey"
            columns: ["programme_id"]
            isOneToOne: false
            referencedRelation: "programme"
            referencedColumns: ["id"]
          },
        ]
      }
      field_values: {
        Row: {
          created_at: string | null
          field_id: string
          id: string
          submission_id: string
          updated_at: string | null
          value: string | null
        }
        Insert: {
          created_at?: string | null
          field_id: string
          id?: string
          submission_id: string
          updated_at?: string | null
          value?: string | null
        }
        Update: {
          created_at?: string | null
          field_id?: string
          id?: string
          submission_id?: string
          updated_at?: string | null
          value?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "field_values_field_id_fkey"
            columns: ["field_id"]
            isOneToOne: false
            referencedRelation: "form_fields"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "field_values_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "form_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      form_fields: {
        Row: {
          created_at: string | null
          default_value: string | null
          field_order: number
          field_type: string
          help_text: string | null
          id: string
          label: string
          options: Json | null
          placeholder: string | null
          required: boolean | null
          section_id: string
          updated_at: string | null
          validation_rules: Json | null
        }
        Insert: {
          created_at?: string | null
          default_value?: string | null
          field_order: number
          field_type: string
          help_text?: string | null
          id?: string
          label: string
          options?: Json | null
          placeholder?: string | null
          required?: boolean | null
          section_id: string
          updated_at?: string | null
          validation_rules?: Json | null
        }
        Update: {
          created_at?: string | null
          default_value?: string | null
          field_order?: number
          field_type?: string
          help_text?: string | null
          id?: string
          label?: string
          options?: Json | null
          placeholder?: string | null
          required?: boolean | null
          section_id?: string
          updated_at?: string | null
          validation_rules?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "form_fields_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "form_sections"
            referencedColumns: ["id"]
          },
        ]
      }
      form_sections: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          section_order: number
          tax_form_id: string
          title: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          section_order: number
          tax_form_id: string
          title: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          section_order?: number
          tax_form_id?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "form_sections_tax_form_id_fkey"
            columns: ["tax_form_id"]
            isOneToOne: false
            referencedRelation: "tax_forms"
            referencedColumns: ["id"]
          },
        ]
      }
      form_submissions: {
        Row: {
          created_at: string | null
          id: string
          status: string
          submitted_at: string | null
          tax_form_id: string
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          status?: string
          submitted_at?: string | null
          tax_form_id: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          status?: string
          submitted_at?: string | null
          tax_form_id?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "form_submissions_tax_form_id_fkey"
            columns: ["tax_form_id"]
            isOneToOne: false
            referencedRelation: "tax_forms"
            referencedColumns: ["id"]
          },
        ]
      }
      formations: {
        Row: {
          certifiante: boolean | null
          cout: number | null
          created_at: string | null
          description: string | null
          duree: number
          id: string
          titre: string
          type: Database["public"]["Enums"]["formation_type"]
          updated_at: string | null
        }
        Insert: {
          certifiante?: boolean | null
          cout?: number | null
          created_at?: string | null
          description?: string | null
          duree: number
          id?: string
          titre: string
          type?: Database["public"]["Enums"]["formation_type"]
          updated_at?: string | null
        }
        Update: {
          certifiante?: boolean | null
          cout?: number | null
          created_at?: string | null
          description?: string | null
          duree?: number
          id?: string
          titre?: string
          type?: Database["public"]["Enums"]["formation_type"]
          updated_at?: string | null
        }
        Relationships: []
      }
      fournisseurs: {
        Row: {
          adresse: string | null
          contact: string | null
          created_at: string | null
          iban: string | null
          id: string
          nom: string
          updated_at: string | null
        }
        Insert: {
          adresse?: string | null
          contact?: string | null
          created_at?: string | null
          iban?: string | null
          id?: string
          nom: string
          updated_at?: string | null
        }
        Update: {
          adresse?: string | null
          contact?: string | null
          created_at?: string | null
          iban?: string | null
          id?: string
          nom?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      fournisseurs_old: {
        Row: {
          adresse: string | null
          compte_id: string | null
          created_at: string | null
          id: string
          nom: string
          solde: number | null
          updated_at: string | null
        }
        Insert: {
          adresse?: string | null
          compte_id?: string | null
          created_at?: string | null
          id?: string
          nom: string
          solde?: number | null
          updated_at?: string | null
        }
        Update: {
          adresse?: string | null
          compte_id?: string | null
          created_at?: string | null
          id?: string
          nom?: string
          solde?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fournisseurs_compte_id_fkey"
            columns: ["compte_id"]
            isOneToOne: false
            referencedRelation: "comptes"
            referencedColumns: ["id"]
          },
        ]
      }
      immobilisations: {
        Row: {
          amortissement_annuel: number
          compte_id: string | null
          created_at: string | null
          date_acquisition: string
          designation: string
          id: string
          updated_at: string | null
          valeur_initiale: number
        }
        Insert: {
          amortissement_annuel: number
          compte_id?: string | null
          created_at?: string | null
          date_acquisition: string
          designation: string
          id?: string
          updated_at?: string | null
          valeur_initiale: number
        }
        Update: {
          amortissement_annuel?: number
          compte_id?: string | null
          created_at?: string | null
          date_acquisition?: string
          designation?: string
          id?: string
          updated_at?: string | null
          valeur_initiale?: number
        }
        Relationships: [
          {
            foreignKeyName: "immobilisations_compte_id_fkey"
            columns: ["compte_id"]
            isOneToOne: false
            referencedRelation: "comptes"
            referencedColumns: ["id"]
          },
        ]
      }
      job_offers: {
        Row: {
          application_deadline: string | null
          benefits: string | null
          company_id: string
          contract_type: string
          created_at: string | null
          currency: string | null
          description: string
          education_required: string | null
          experience_required: string | null
          id: string
          location: string
          published_at: string | null
          remote_work: string | null
          requirements: string | null
          salary_max: number | null
          salary_min: number | null
          skills_required: string[] | null
          status: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          application_deadline?: string | null
          benefits?: string | null
          company_id: string
          contract_type: string
          created_at?: string | null
          currency?: string | null
          description: string
          education_required?: string | null
          experience_required?: string | null
          id?: string
          location: string
          published_at?: string | null
          remote_work?: string | null
          requirements?: string | null
          salary_max?: number | null
          salary_min?: number | null
          skills_required?: string[] | null
          status?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          application_deadline?: string | null
          benefits?: string | null
          company_id?: string
          contract_type?: string
          created_at?: string | null
          currency?: string | null
          description?: string
          education_required?: string | null
          experience_required?: string | null
          id?: string
          location?: string
          published_at?: string | null
          remote_work?: string | null
          requirements?: string | null
          salary_max?: number | null
          salary_min?: number | null
          skills_required?: string[] | null
          status?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "job_offers_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      job_seekers: {
        Row: {
          availability:
            | Database["public"]["Enums"]["contract_type_enum"][]
            | null
          available_from: string | null
          created_at: string | null
          currency: string | null
          cv_url: string | null
          desired_salary_max: number | null
          desired_salary_min: number | null
          education_level:
            | Database["public"]["Enums"]["education_level_enum"]
            | null
          entrepreneurial_status:
            | Database["public"]["Enums"]["entrepreneurial_status_enum"]
            | null
          experience_years: number | null
          github_url: string | null
          job_seeker_id: number
          linkedin_url: string | null
          max_commute_distance: number | null
          motivation_letter: string | null
          portfolio_url: string | null
          professional_summary: string | null
          skills_description: string | null
          status_updated_at: string | null
          updated_at: string | null
          user_id: number
          willing_to_relocate: boolean | null
        }
        Insert: {
          availability?:
            | Database["public"]["Enums"]["contract_type_enum"][]
            | null
          available_from?: string | null
          created_at?: string | null
          currency?: string | null
          cv_url?: string | null
          desired_salary_max?: number | null
          desired_salary_min?: number | null
          education_level?:
            | Database["public"]["Enums"]["education_level_enum"]
            | null
          entrepreneurial_status?:
            | Database["public"]["Enums"]["entrepreneurial_status_enum"]
            | null
          experience_years?: number | null
          github_url?: string | null
          job_seeker_id?: number
          linkedin_url?: string | null
          max_commute_distance?: number | null
          motivation_letter?: string | null
          portfolio_url?: string | null
          professional_summary?: string | null
          skills_description?: string | null
          status_updated_at?: string | null
          updated_at?: string | null
          user_id: number
          willing_to_relocate?: boolean | null
        }
        Update: {
          availability?:
            | Database["public"]["Enums"]["contract_type_enum"][]
            | null
          available_from?: string | null
          created_at?: string | null
          currency?: string | null
          cv_url?: string | null
          desired_salary_max?: number | null
          desired_salary_min?: number | null
          education_level?:
            | Database["public"]["Enums"]["education_level_enum"]
            | null
          entrepreneurial_status?:
            | Database["public"]["Enums"]["entrepreneurial_status_enum"]
            | null
          experience_years?: number | null
          github_url?: string | null
          job_seeker_id?: number
          linkedin_url?: string | null
          max_commute_distance?: number | null
          motivation_letter?: string | null
          portfolio_url?: string | null
          professional_summary?: string | null
          skills_description?: string | null
          status_updated_at?: string | null
          updated_at?: string | null
          user_id?: number
          willing_to_relocate?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "job_seekers_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "platform_users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      journaux: {
        Row: {
          code: string
          created_at: string | null
          id: string
          libelle: string
          type_journal: string | null
          updated_at: string | null
        }
        Insert: {
          code: string
          created_at?: string | null
          id?: string
          libelle: string
          type_journal?: string | null
          updated_at?: string | null
        }
        Update: {
          code?: string
          created_at?: string | null
          id?: string
          libelle?: string
          type_journal?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      kpi_objectifs: {
        Row: {
          created_at: string | null
          entite_id: string | null
          id: string
          kpi_id: string
          periode: string
          valeur_cible: number
          valeur_seuil_max: number | null
          valeur_seuil_min: number | null
        }
        Insert: {
          created_at?: string | null
          entite_id?: string | null
          id?: string
          kpi_id: string
          periode: string
          valeur_cible: number
          valeur_seuil_max?: number | null
          valeur_seuil_min?: number | null
        }
        Update: {
          created_at?: string | null
          entite_id?: string | null
          id?: string
          kpi_id?: string
          periode?: string
          valeur_cible?: number
          valeur_seuil_max?: number | null
          valeur_seuil_min?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "kpi_objectifs_entite_id_fkey"
            columns: ["entite_id"]
            isOneToOne: false
            referencedRelation: "entites"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kpi_objectifs_kpi_id_fkey"
            columns: ["kpi_id"]
            isOneToOne: false
            referencedRelation: "kpis"
            referencedColumns: ["id"]
          },
        ]
      }
      kpi_values: {
        Row: {
          commentaire: string | null
          created_at: string | null
          date_mesure: string
          entite_id: string | null
          id: string
          kpi_id: string
          periode: string
          saisie_par: string | null
          updated_at: string | null
          valeur: number
        }
        Insert: {
          commentaire?: string | null
          created_at?: string | null
          date_mesure: string
          entite_id?: string | null
          id?: string
          kpi_id: string
          periode: string
          saisie_par?: string | null
          updated_at?: string | null
          valeur: number
        }
        Update: {
          commentaire?: string | null
          created_at?: string | null
          date_mesure?: string
          entite_id?: string | null
          id?: string
          kpi_id?: string
          periode?: string
          saisie_par?: string | null
          updated_at?: string | null
          valeur?: number
        }
        Relationships: [
          {
            foreignKeyName: "kpi_values_entite_id_fkey"
            columns: ["entite_id"]
            isOneToOne: false
            referencedRelation: "entites"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kpi_values_kpi_id_fkey"
            columns: ["kpi_id"]
            isOneToOne: false
            referencedRelation: "kpis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kpi_values_saisie_par_fkey"
            columns: ["saisie_par"]
            isOneToOne: false
            referencedRelation: "utilisateurs"
            referencedColumns: ["id"]
          },
        ]
      }
      kpis: {
        Row: {
          actif: boolean | null
          categorie: Database["public"]["Enums"]["kpi_categorie"]
          created_at: string | null
          description: string | null
          formule_calcul: string | null
          id: string
          nom: string
          unite: string
          updated_at: string | null
        }
        Insert: {
          actif?: boolean | null
          categorie: Database["public"]["Enums"]["kpi_categorie"]
          created_at?: string | null
          description?: string | null
          formule_calcul?: string | null
          id?: string
          nom: string
          unite: string
          updated_at?: string | null
        }
        Update: {
          actif?: boolean | null
          categorie?: Database["public"]["Enums"]["kpi_categorie"]
          created_at?: string | null
          description?: string | null
          formule_calcul?: string | null
          id?: string
          nom?: string
          unite?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      lots: {
        Row: {
          created_at: string | null
          date_creation: string
          id: string
          id_centre_responsabilite: string | null
          id_devise: string | null
          id_site: string | null
          libelle: string
          periode_id: string
          remarques: string | null
          statut: Database["public"]["Enums"]["lot_statut"]
          updated_at: string | null
          utilisateur_id: string | null
        }
        Insert: {
          created_at?: string | null
          date_creation: string
          id?: string
          id_centre_responsabilite?: string | null
          id_devise?: string | null
          id_site?: string | null
          libelle: string
          periode_id: string
          remarques?: string | null
          statut?: Database["public"]["Enums"]["lot_statut"]
          updated_at?: string | null
          utilisateur_id?: string | null
        }
        Update: {
          created_at?: string | null
          date_creation?: string
          id?: string
          id_centre_responsabilite?: string | null
          id_devise?: string | null
          id_site?: string | null
          libelle?: string
          periode_id?: string
          remarques?: string | null
          statut?: Database["public"]["Enums"]["lot_statut"]
          updated_at?: string | null
          utilisateur_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lots_periode_id_fkey"
            columns: ["periode_id"]
            isOneToOne: false
            referencedRelation: "periodes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lots_utilisateur_id_fkey"
            columns: ["utilisateur_id"]
            isOneToOne: false
            referencedRelation: "utilisateurs"
            referencedColumns: ["id"]
          },
        ]
      }
      marches: {
        Row: {
          budget_id: string | null
          created_at: string | null
          date_debut: string | null
          date_fin: string | null
          devise: string | null
          id: string
          montant_contrat: number
          numero_marche: string
          objet_marche: string | null
          statut: string | null
          updated_at: string | null
        }
        Insert: {
          budget_id?: string | null
          created_at?: string | null
          date_debut?: string | null
          date_fin?: string | null
          devise?: string | null
          id?: string
          montant_contrat: number
          numero_marche: string
          objet_marche?: string | null
          statut?: string | null
          updated_at?: string | null
        }
        Update: {
          budget_id?: string | null
          created_at?: string | null
          date_debut?: string | null
          date_fin?: string | null
          devise?: string | null
          id?: string
          montant_contrat?: number
          numero_marche?: string
          objet_marche?: string | null
          statut?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "marches_budget_id_fkey"
            columns: ["budget_id"]
            isOneToOne: false
            referencedRelation: "budget_bop"
            referencedColumns: ["id"]
          },
        ]
      }
      mises_a_disposition: {
        Row: {
          beneficiaire: string
          budget_id: string
          created_at: string | null
          date_validation: string
          id: number
          montant: number
          statut: Database["public"]["Enums"]["mise_a_disposition_statut"]
          updated_at: string | null
        }
        Insert: {
          beneficiaire: string
          budget_id: string
          created_at?: string | null
          date_validation: string
          id?: number
          montant: number
          statut?: Database["public"]["Enums"]["mise_a_disposition_statut"]
          updated_at?: string | null
        }
        Update: {
          beneficiaire?: string
          budget_id?: string
          created_at?: string | null
          date_validation?: string
          id?: number
          montant?: number
          statut?: Database["public"]["Enums"]["mise_a_disposition_statut"]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mises_a_disposition_budget_id_fkey"
            columns: ["budget_id"]
            isOneToOne: false
            referencedRelation: "budget_bop"
            referencedColumns: ["id"]
          },
        ]
      }
      mission: {
        Row: {
          created_at: string | null
          date_creation: string
          description: string | null
          id: string
          nom_mission: string
          responsable: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          date_creation?: string
          description?: string | null
          id?: string
          nom_mission: string
          responsable?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Update: {
          created_at?: string | null
          date_creation?: string
          description?: string | null
          id?: string
          nom_mission?: string
          responsable?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      objectifs_strategiques: {
        Row: {
          cible_annuelle: string
          created_at: string | null
          fiche_bop_id: string
          id: string
          indicateur_performance: string
          intitule: string
          numero: number
          updated_at: string | null
        }
        Insert: {
          cible_annuelle: string
          created_at?: string | null
          fiche_bop_id: string
          id?: string
          indicateur_performance: string
          intitule: string
          numero: number
          updated_at?: string | null
        }
        Update: {
          cible_annuelle?: string
          created_at?: string | null
          fiche_bop_id?: string
          id?: string
          indicateur_performance?: string
          intitule?: string
          numero?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "objectifs_strategiques_fiche_bop_id_fkey"
            columns: ["fiche_bop_id"]
            isOneToOne: false
            referencedRelation: "fiche_bop"
            referencedColumns: ["id"]
          },
        ]
      }
      onboardings: {
        Row: {
          collaborateur_id: string
          created_at: string | null
          date_arrivee: string
          id: string
          parcours_id: string | null
          statut: Database["public"]["Enums"]["onboarding_statut"]
          updated_at: string | null
        }
        Insert: {
          collaborateur_id: string
          created_at?: string | null
          date_arrivee: string
          id?: string
          parcours_id?: string | null
          statut?: Database["public"]["Enums"]["onboarding_statut"]
          updated_at?: string | null
        }
        Update: {
          collaborateur_id?: string
          created_at?: string | null
          date_arrivee?: string
          id?: string
          parcours_id?: string | null
          statut?: Database["public"]["Enums"]["onboarding_statut"]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "onboardings_collaborateur_id_fkey"
            columns: ["collaborateur_id"]
            isOneToOne: false
            referencedRelation: "utilisateurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboardings_parcours_id_fkey"
            columns: ["parcours_id"]
            isOneToOne: false
            referencedRelation: "parcours"
            referencedColumns: ["id"]
          },
        ]
      }
      organisations: {
        Row: {
          created_at: string | null
          id: string
          logo_url: string | null
          nom: string
          secteur: Database["public"]["Enums"]["secteur_type"]
          type: Database["public"]["Enums"]["organisation_type"]
        }
        Insert: {
          created_at?: string | null
          id?: string
          logo_url?: string | null
          nom: string
          secteur: Database["public"]["Enums"]["secteur_type"]
          type: Database["public"]["Enums"]["organisation_type"]
        }
        Update: {
          created_at?: string | null
          id?: string
          logo_url?: string | null
          nom?: string
          secteur?: Database["public"]["Enums"]["secteur_type"]
          type?: Database["public"]["Enums"]["organisation_type"]
        }
        Relationships: []
      }
      parcours: {
        Row: {
          created_at: string | null
          description: string | null
          duree_jours: number | null
          id: string
          nom: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          duree_jours?: number | null
          id?: string
          nom: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          duree_jours?: number | null
          id?: string
          nom?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      performance_bop: {
        Row: {
          created_at: string | null
          date_suivi: string | null
          id: string
          indicateur: string | null
          mission: string | null
          objectif: string | null
          programme: string | null
          quitus: string | null
          score: number | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          date_suivi?: string | null
          id?: string
          indicateur?: string | null
          mission?: string | null
          objectif?: string | null
          programme?: string | null
          quitus?: string | null
          score?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          date_suivi?: string | null
          id?: string
          indicateur?: string | null
          mission?: string | null
          objectif?: string | null
          programme?: string | null
          quitus?: string | null
          score?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      periodes: {
        Row: {
          cloture: boolean | null
          created_at: string | null
          date_debut: string
          date_fin: string
          exercice_id: string
          id: string
          libelle: string
          updated_at: string | null
        }
        Insert: {
          cloture?: boolean | null
          created_at?: string | null
          date_debut: string
          date_fin: string
          exercice_id: string
          id?: string
          libelle: string
          updated_at?: string | null
        }
        Update: {
          cloture?: boolean | null
          created_at?: string | null
          date_debut?: string
          date_fin?: string
          exercice_id?: string
          id?: string
          libelle?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "periodes_exercice_id_fkey"
            columns: ["exercice_id"]
            isOneToOne: false
            referencedRelation: "exercices"
            referencedColumns: ["id"]
          },
        ]
      }
      permissions: {
        Row: {
          created_at: string | null
          ecriture: boolean | null
          export: boolean | null
          id: string
          lecture: boolean | null
          module: string
          nom: string
        }
        Insert: {
          created_at?: string | null
          ecriture?: boolean | null
          export?: boolean | null
          id?: string
          lecture?: boolean | null
          module: string
          nom: string
        }
        Update: {
          created_at?: string | null
          ecriture?: boolean | null
          export?: boolean | null
          id?: string
          lecture?: boolean | null
          module?: string
          nom?: string
        }
        Relationships: []
      }
      pieces_comptables: {
        Row: {
          created_at: string | null
          date_creation: string
          id: string
          journal_id: string
          lot_id: string | null
          numero: string
          statut: string | null
          updated_at: string | null
          utilisateur_id: string | null
        }
        Insert: {
          created_at?: string | null
          date_creation: string
          id?: string
          journal_id: string
          lot_id?: string | null
          numero: string
          statut?: string | null
          updated_at?: string | null
          utilisateur_id?: string | null
        }
        Update: {
          created_at?: string | null
          date_creation?: string
          id?: string
          journal_id?: string
          lot_id?: string | null
          numero?: string
          statut?: string | null
          updated_at?: string | null
          utilisateur_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pieces_comptables_journal_id_fkey"
            columns: ["journal_id"]
            isOneToOne: false
            referencedRelation: "journaux"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pieces_comptables_lot_id_fkey"
            columns: ["lot_id"]
            isOneToOne: false
            referencedRelation: "lots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pieces_comptables_utilisateur_id_fkey"
            columns: ["utilisateur_id"]
            isOneToOne: false
            referencedRelation: "utilisateurs"
            referencedColumns: ["id"]
          },
        ]
      }
      plans_action: {
        Row: {
          created_at: string | null
          date_debut: string | null
          date_fin: string | null
          description_action: string | null
          id: string
          performance_id: string
          responsable: string | null
          statut: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          date_debut?: string | null
          date_fin?: string | null
          description_action?: string | null
          id?: string
          performance_id: string
          responsable?: string | null
          statut?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          date_debut?: string | null
          date_fin?: string | null
          description_action?: string | null
          id?: string
          performance_id?: string
          responsable?: string | null
          statut?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "plans_action_performance_id_fkey"
            columns: ["performance_id"]
            isOneToOne: false
            referencedRelation: "performance_bop"
            referencedColumns: ["id"]
          },
        ]
      }
      plans_comptables: {
        Row: {
          created_at: string | null
          date_creation: string
          id: string
          libelle: string
          norme_comptable: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          date_creation: string
          id?: string
          libelle: string
          norme_comptable: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          date_creation?: string
          id?: string
          libelle?: string
          norme_comptable?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      platform_skills: {
        Row: {
          category: string | null
          created_at: string | null
          description: string | null
          is_verified: boolean | null
          name: string
          skill_id: number
          skill_type: string | null
        }
        Insert: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          is_verified?: boolean | null
          name: string
          skill_id?: number
          skill_type?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          is_verified?: boolean | null
          name?: string
          skill_id?: number
          skill_type?: string | null
        }
        Relationships: []
      }
      platform_users: {
        Row: {
          address: string | null
          avatar_url: string | null
          birth_date: string | null
          city: string | null
          country: string | null
          created_at: string | null
          deleted_at: string | null
          email: string
          email_verified: boolean | null
          failed_login_attempts: number | null
          first_name: string
          language: string | null
          last_login: string | null
          last_name: string
          locked_until: string | null
          login_count: number | null
          password_hash: string | null
          phone: string | null
          phone_verified: boolean | null
          postal_code: string | null
          status: Database["public"]["Enums"]["user_status_enum"] | null
          timezone: string | null
          updated_at: string | null
          user_id: number
          user_type: Database["public"]["Enums"]["user_type_enum"]
          user_uuid: string | null
        }
        Insert: {
          address?: string | null
          avatar_url?: string | null
          birth_date?: string | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          deleted_at?: string | null
          email: string
          email_verified?: boolean | null
          failed_login_attempts?: number | null
          first_name: string
          language?: string | null
          last_login?: string | null
          last_name: string
          locked_until?: string | null
          login_count?: number | null
          password_hash?: string | null
          phone?: string | null
          phone_verified?: boolean | null
          postal_code?: string | null
          status?: Database["public"]["Enums"]["user_status_enum"] | null
          timezone?: string | null
          updated_at?: string | null
          user_id?: number
          user_type: Database["public"]["Enums"]["user_type_enum"]
          user_uuid?: string | null
        }
        Update: {
          address?: string | null
          avatar_url?: string | null
          birth_date?: string | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          deleted_at?: string | null
          email?: string
          email_verified?: boolean | null
          failed_login_attempts?: number | null
          first_name?: string
          language?: string | null
          last_login?: string | null
          last_name?: string
          locked_until?: string | null
          login_count?: number | null
          password_hash?: string | null
          phone?: string | null
          phone_verified?: boolean | null
          postal_code?: string | null
          status?: Database["public"]["Enums"]["user_status_enum"] | null
          timezone?: string | null
          updated_at?: string | null
          user_id?: number
          user_type?: Database["public"]["Enums"]["user_type_enum"]
          user_uuid?: string | null
        }
        Relationships: []
      }
      postes: {
        Row: {
          created_at: string | null
          departement: string | null
          description: string | null
          id: string
          salaire_max: number | null
          salaire_min: number | null
          titre: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          departement?: string | null
          description?: string | null
          id?: string
          salaire_max?: number | null
          salaire_min?: number | null
          titre: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          departement?: string | null
          description?: string | null
          id?: string
          salaire_max?: number | null
          salaire_min?: number | null
          titre?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      processus_onboarding: {
        Row: {
          collaborateur_name: string
          created_at: string
          date_arrivee: string
          departement: string
          id: string
          manager: string
          parcours_type: string
          poste: string
          progress: number
          responsable_rh: string
          statut: string
          updated_at: string
        }
        Insert: {
          collaborateur_name: string
          created_at?: string
          date_arrivee: string
          departement: string
          id?: string
          manager: string
          parcours_type: string
          poste: string
          progress?: number
          responsable_rh: string
          statut?: string
          updated_at?: string
        }
        Update: {
          collaborateur_name?: string
          created_at?: string
          date_arrivee?: string
          departement?: string
          id?: string
          manager?: string
          parcours_type?: string
          poste?: string
          progress?: number
          responsable_rh?: string
          statut?: string
          updated_at?: string
        }
        Relationships: []
      }
      processus_recrutement: {
        Row: {
          budget_alloue: number | null
          candidate_name: string | null
          competences_requises: string[] | null
          created_at: string | null
          department: string
          description: string | null
          id: string
          poste_title: string
          priority: string
          progress: number | null
          status: string
          updated_at: string | null
        }
        Insert: {
          budget_alloue?: number | null
          candidate_name?: string | null
          competences_requises?: string[] | null
          created_at?: string | null
          department: string
          description?: string | null
          id?: string
          poste_title: string
          priority: string
          progress?: number | null
          status: string
          updated_at?: string | null
        }
        Update: {
          budget_alloue?: number | null
          candidate_name?: string | null
          competences_requises?: string[] | null
          created_at?: string | null
          department?: string
          description?: string | null
          id?: string
          poste_title?: string
          priority?: string
          progress?: number | null
          status?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      processus_workflows: {
        Row: {
          collaborateur_id: string | null
          created_at: string
          date_debut: string
          date_fin_prevue: string | null
          date_fin_reelle: string | null
          id: string
          notes: string | null
          progression: number | null
          statut: string
          updated_at: string
          workflow_id: string | null
        }
        Insert: {
          collaborateur_id?: string | null
          created_at?: string
          date_debut?: string
          date_fin_prevue?: string | null
          date_fin_reelle?: string | null
          id?: string
          notes?: string | null
          progression?: number | null
          statut?: string
          updated_at?: string
          workflow_id?: string | null
        }
        Update: {
          collaborateur_id?: string | null
          created_at?: string
          date_debut?: string
          date_fin_prevue?: string | null
          date_fin_reelle?: string | null
          id?: string
          notes?: string | null
          progression?: number | null
          statut?: string
          updated_at?: string
          workflow_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "processus_workflows_collaborateur_id_fkey"
            columns: ["collaborateur_id"]
            isOneToOne: false
            referencedRelation: "collaborateurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "processus_workflows_workflow_id_fkey"
            columns: ["workflow_id"]
            isOneToOne: false
            referencedRelation: "workflows"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          address: string | null
          avatar_url: string | null
          city: string | null
          company_name: string | null
          company_sector: string | null
          company_size: string | null
          country: string | null
          created_at: string | null
          first_name: string | null
          id: string
          last_name: string | null
          phone: string | null
          postal_code: string | null
          updated_at: string | null
          user_type: string | null
        }
        Insert: {
          address?: string | null
          avatar_url?: string | null
          city?: string | null
          company_name?: string | null
          company_sector?: string | null
          company_size?: string | null
          country?: string | null
          created_at?: string | null
          first_name?: string | null
          id: string
          last_name?: string | null
          phone?: string | null
          postal_code?: string | null
          updated_at?: string | null
          user_type?: string | null
        }
        Update: {
          address?: string | null
          avatar_url?: string | null
          city?: string | null
          company_name?: string | null
          company_sector?: string | null
          company_size?: string | null
          country?: string | null
          created_at?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          phone?: string | null
          postal_code?: string | null
          updated_at?: string | null
          user_type?: string | null
        }
        Relationships: []
      }
      programme: {
        Row: {
          code_programme: string
          created_at: string | null
          exercice_budgetaire: number
          finalite: string | null
          id: string
          mission_id: string
          nom_programme: string
          updated_at: string | null
        }
        Insert: {
          code_programme: string
          created_at?: string | null
          exercice_budgetaire: number
          finalite?: string | null
          id?: string
          mission_id: string
          nom_programme: string
          updated_at?: string | null
        }
        Update: {
          code_programme?: string
          created_at?: string | null
          exercice_budgetaire?: number
          finalite?: string | null
          id?: string
          mission_id?: string
          nom_programme?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "programme_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "mission"
            referencedColumns: ["id"]
          },
        ]
      }
      recruitment_history: {
        Row: {
          candidate_hired: boolean | null
          company_id: string
          created_at: string
          feedback: string | null
          hiring_date: string | null
          id: string
          job_offer_id: string
          satisfaction_score: number | null
          updated_at: string
        }
        Insert: {
          candidate_hired?: boolean | null
          company_id: string
          created_at?: string
          feedback?: string | null
          hiring_date?: string | null
          id?: string
          job_offer_id: string
          satisfaction_score?: number | null
          updated_at?: string
        }
        Update: {
          candidate_hired?: boolean | null
          company_id?: string
          created_at?: string
          feedback?: string | null
          hiring_date?: string | null
          id?: string
          job_offer_id?: string
          satisfaction_score?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "recruitment_history_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "company_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recruitment_history_job_offer_id_fkey"
            columns: ["job_offer_id"]
            isOneToOne: false
            referencedRelation: "job_offers"
            referencedColumns: ["id"]
          },
        ]
      }
      recrutements: {
        Row: {
          created_at: string | null
          demandeur_id: string | null
          id: string
          organisation_id: string | null
          poste_id: string | null
          statut: Database["public"]["Enums"]["recrutement_statut"]
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          demandeur_id?: string | null
          id?: string
          organisation_id?: string | null
          poste_id?: string | null
          statut?: Database["public"]["Enums"]["recrutement_statut"]
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          demandeur_id?: string | null
          id?: string
          organisation_id?: string | null
          poste_id?: string | null
          statut?: Database["public"]["Enums"]["recrutement_statut"]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "recrutements_demandeur_id_fkey"
            columns: ["demandeur_id"]
            isOneToOne: false
            referencedRelation: "utilisateurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recrutements_organisation_id_fkey"
            columns: ["organisation_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recrutements_poste_id_fkey"
            columns: ["poste_id"]
            isOneToOne: false
            referencedRelation: "postes"
            referencedColumns: ["id"]
          },
        ]
      }
      role_permissions: {
        Row: {
          created_at: string | null
          id: string
          permission_id: string
          role_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          permission_id: string
          role_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          permission_id?: string
          role_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "role_permissions_permission_id_fkey"
            columns: ["permission_id"]
            isOneToOne: false
            referencedRelation: "permissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "role_permissions_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["id"]
          },
        ]
      }
      roles: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          nom: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          nom: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          nom?: string
        }
        Relationships: []
      }
      rubriques: {
        Row: {
          b_abat: boolean | null
          b_conges_payes: boolean | null
          b_csg_crds: boolean | null
          b_cumul: boolean | null
          b_edit: boolean | null
          b_fraispro: boolean | null
          b_imp_jour: boolean | null
          b_impbull: boolean | null
          b_imposable: boolean | null
          b_impres_code: boolean | null
          b_maskbase: boolean | null
          b_maskres: boolean | null
          b_masktaux: boolean | null
          b_montnull: boolean | null
          b_nscotisa: boolean | null
          b_plafond: boolean | null
          b_raz1: boolean | null
          b_raz2: boolean | null
          b_report: boolean | null
          b_show_montant: boolean | null
          b_total: boolean | null
          b_ventil: boolean | null
          base: string
          c_anouveau: string | null
          c_assiette: string | null
          c_atstxpat: string | null
          c_atstxsal: string | null
          c_ccpph: string | null
          c_ccppm: string | null
          c_ccpsh: string | null
          c_ccpsm: string | null
          c_cdpph: string | null
          c_cdppm: string | null
          c_cdpsh: string | null
          c_cdpsm: string | null
          c_clerep: string | null
          c_code_cum: string | null
          c_code_cumul: string | null
          c_code_oss: string | null
          c_code_plp: string | null
          c_code_var: string | null
          c_codelong: string | null
          c_col_part_pat: string | null
          c_col_part_sal: string | null
          c_colonne_res: string | null
          c_compte_c: string | null
          c_compte_d: string | null
          c_enreghist: string | null
          c_formatbase: string | null
          c_formatres: string | null
          c_formattaux: string | null
          c_formulepat: string | null
          c_impr_bull: string | null
          c_modeval: string | null
          c_mont_patronal: string | null
          c_mont_salarial: string | null
          c_nature_rub: string | null
          c_nombre_rub: string | null
          c_plafond: string | null
          c_plancher: string | null
          c_qualite_rub: string | null
          c_rapportta: number | null
          c_rapporttb: number | null
          c_rapporttc: number | null
          c_rapporttd: number | null
          c_res_cum: string | null
          c_sequence: string | null
          c_tx_patronal: string | null
          c_tx_salarial: string | null
          c_valcum: string | null
          c_validite_rubp: string | null
          code: string
          cotisable: boolean
          created_at: string | null
          d_creation_rub: string | null
          d_modification_rub: string | null
          d_mont_patronal: number | null
          d_mont_salarial: number | null
          d_numero: number | null
          devise: string
          formule: string
          id: string
          imposable: boolean
          libelle: string
          mode_saisie: string | null
          tx_patronal: string | null
          tx_salarial: string | null
          type: string
          updated_at: string | null
        }
        Insert: {
          b_abat?: boolean | null
          b_conges_payes?: boolean | null
          b_csg_crds?: boolean | null
          b_cumul?: boolean | null
          b_edit?: boolean | null
          b_fraispro?: boolean | null
          b_imp_jour?: boolean | null
          b_impbull?: boolean | null
          b_imposable?: boolean | null
          b_impres_code?: boolean | null
          b_maskbase?: boolean | null
          b_maskres?: boolean | null
          b_masktaux?: boolean | null
          b_montnull?: boolean | null
          b_nscotisa?: boolean | null
          b_plafond?: boolean | null
          b_raz1?: boolean | null
          b_raz2?: boolean | null
          b_report?: boolean | null
          b_show_montant?: boolean | null
          b_total?: boolean | null
          b_ventil?: boolean | null
          base: string
          c_anouveau?: string | null
          c_assiette?: string | null
          c_atstxpat?: string | null
          c_atstxsal?: string | null
          c_ccpph?: string | null
          c_ccppm?: string | null
          c_ccpsh?: string | null
          c_ccpsm?: string | null
          c_cdpph?: string | null
          c_cdppm?: string | null
          c_cdpsh?: string | null
          c_cdpsm?: string | null
          c_clerep?: string | null
          c_code_cum?: string | null
          c_code_cumul?: string | null
          c_code_oss?: string | null
          c_code_plp?: string | null
          c_code_var?: string | null
          c_codelong?: string | null
          c_col_part_pat?: string | null
          c_col_part_sal?: string | null
          c_colonne_res?: string | null
          c_compte_c?: string | null
          c_compte_d?: string | null
          c_enreghist?: string | null
          c_formatbase?: string | null
          c_formatres?: string | null
          c_formattaux?: string | null
          c_formulepat?: string | null
          c_impr_bull?: string | null
          c_modeval?: string | null
          c_mont_patronal?: string | null
          c_mont_salarial?: string | null
          c_nature_rub?: string | null
          c_nombre_rub?: string | null
          c_plafond?: string | null
          c_plancher?: string | null
          c_qualite_rub?: string | null
          c_rapportta?: number | null
          c_rapporttb?: number | null
          c_rapporttc?: number | null
          c_rapporttd?: number | null
          c_res_cum?: string | null
          c_sequence?: string | null
          c_tx_patronal?: string | null
          c_tx_salarial?: string | null
          c_valcum?: string | null
          c_validite_rubp?: string | null
          code: string
          cotisable?: boolean
          created_at?: string | null
          d_creation_rub?: string | null
          d_modification_rub?: string | null
          d_mont_patronal?: number | null
          d_mont_salarial?: number | null
          d_numero?: number | null
          devise?: string
          formule: string
          id?: string
          imposable?: boolean
          libelle: string
          mode_saisie?: string | null
          tx_patronal?: string | null
          tx_salarial?: string | null
          type: string
          updated_at?: string | null
        }
        Update: {
          b_abat?: boolean | null
          b_conges_payes?: boolean | null
          b_csg_crds?: boolean | null
          b_cumul?: boolean | null
          b_edit?: boolean | null
          b_fraispro?: boolean | null
          b_imp_jour?: boolean | null
          b_impbull?: boolean | null
          b_imposable?: boolean | null
          b_impres_code?: boolean | null
          b_maskbase?: boolean | null
          b_maskres?: boolean | null
          b_masktaux?: boolean | null
          b_montnull?: boolean | null
          b_nscotisa?: boolean | null
          b_plafond?: boolean | null
          b_raz1?: boolean | null
          b_raz2?: boolean | null
          b_report?: boolean | null
          b_show_montant?: boolean | null
          b_total?: boolean | null
          b_ventil?: boolean | null
          base?: string
          c_anouveau?: string | null
          c_assiette?: string | null
          c_atstxpat?: string | null
          c_atstxsal?: string | null
          c_ccpph?: string | null
          c_ccppm?: string | null
          c_ccpsh?: string | null
          c_ccpsm?: string | null
          c_cdpph?: string | null
          c_cdppm?: string | null
          c_cdpsh?: string | null
          c_cdpsm?: string | null
          c_clerep?: string | null
          c_code_cum?: string | null
          c_code_cumul?: string | null
          c_code_oss?: string | null
          c_code_plp?: string | null
          c_code_var?: string | null
          c_codelong?: string | null
          c_col_part_pat?: string | null
          c_col_part_sal?: string | null
          c_colonne_res?: string | null
          c_compte_c?: string | null
          c_compte_d?: string | null
          c_enreghist?: string | null
          c_formatbase?: string | null
          c_formatres?: string | null
          c_formattaux?: string | null
          c_formulepat?: string | null
          c_impr_bull?: string | null
          c_modeval?: string | null
          c_mont_patronal?: string | null
          c_mont_salarial?: string | null
          c_nature_rub?: string | null
          c_nombre_rub?: string | null
          c_plafond?: string | null
          c_plancher?: string | null
          c_qualite_rub?: string | null
          c_rapportta?: number | null
          c_rapporttb?: number | null
          c_rapporttc?: number | null
          c_rapporttd?: number | null
          c_res_cum?: string | null
          c_sequence?: string | null
          c_tx_patronal?: string | null
          c_tx_salarial?: string | null
          c_valcum?: string | null
          c_validite_rubp?: string | null
          code?: string
          cotisable?: boolean
          created_at?: string | null
          d_creation_rub?: string | null
          d_modification_rub?: string | null
          d_mont_patronal?: number | null
          d_mont_salarial?: number | null
          d_numero?: number | null
          devise?: string
          formule?: string
          id?: string
          imposable?: boolean
          libelle?: string
          mode_saisie?: string | null
          tx_patronal?: string | null
          tx_salarial?: string | null
          type?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      rubriques_backup: {
        Row: {
          base: string | null
          code: string | null
          cotisable: boolean | null
          created_at: string | null
          devise: string | null
          formule: string | null
          id: string | null
          imposable: boolean | null
          libelle: string | null
          mode_saisie: string | null
          type: string | null
          updated_at: string | null
        }
        Insert: {
          base?: string | null
          code?: string | null
          cotisable?: boolean | null
          created_at?: string | null
          devise?: string | null
          formule?: string | null
          id?: string | null
          imposable?: boolean | null
          libelle?: string | null
          mode_saisie?: string | null
          type?: string | null
          updated_at?: string | null
        }
        Update: {
          base?: string | null
          code?: string | null
          cotisable?: boolean | null
          created_at?: string | null
          devise?: string | null
          formule?: string | null
          id?: string | null
          imposable?: boolean | null
          libelle?: string | null
          mode_saisie?: string | null
          type?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      subscribers: {
        Row: {
          email: string
          id: string
          last_payment: string | null
          name: string
          plan: string
          signup_date: string
          status: string
          user_id: string
        }
        Insert: {
          email: string
          id?: string
          last_payment?: string | null
          name: string
          plan: string
          signup_date: string
          status: string
          user_id: string
        }
        Update: {
          email?: string
          id?: string
          last_payment?: string | null
          name?: string
          plan?: string
          signup_date?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      t_personnel: {
        Row: {
          b_actif: boolean | null
          b_calcul: boolean | null
          b_edit_varmens: boolean | null
          b_employeur: boolean | null
          b_hors_eff: boolean | null
          b_logement: boolean | null
          b_mutuelle: boolean | null
          b_nourriture: boolean | null
          b_payer_heure: boolean | null
          b_payer_point: boolean | null
          b_vacataire: boolean | null
          b_vehicule: boolean | null
          c_adresse: string | null
          c_adresse_emp: string | null
          c_adresse_emp2: string | null
          c_affil_ss: string | null
          c_bur_ss: string | null
          c_carte_emp: string | null
          c_cartesign: string | null
          c_categorie: string | null
          c_cipdz: string | null
          c_cnss_key: string | null
          c_cnss1: string | null
          c_code_oss: string | null
          c_code_prl: string | null
          c_code_str1: string | null
          c_code_str2: string | null
          c_code_tbull: string | null
          c_convention: string | null
          c_cp_emp: string | null
          c_departement: string | null
          c_echelon: string | null
          c_email: string | null
          c_emploi: string | null
          c_entree_ctr: string | null
          c_lieu_tr: string | null
          c_matric: string
          c_modepaie: string | null
          c_nat_emp: string | null
          c_nature_ctr: string | null
          c_no_compte: string | null
          c_no_tiers_pers: string | null
          c_nom: string
          c_nom_abrege_ep: string | null
          c_nom_jf: string | null
          c_pays_naiss: string | null
          c_prenom: string | null
          c_qualite: string | null
          c_region_naiss: string | null
          c_reprise_ctr: string | null
          c_sitfam: string | null
          c_situation_fam: string | null
          c_sortie_ctr: string | null
          c_suspens_ctr: string | null
          c_tel: string | null
          c_tel2: string | null
          c_telephone: string | null
          c_type_piece: string | null
          c_ville_emp: string | null
          c_ville_naiss: string | null
          created_at: string | null
          d_anciennete: string | null
          d_creation_pers: string | null
          d_entree_ctr: string | null
          d_expiration: string | null
          d_modification_pers: string | null
          d_naiss: string | null
          d_naissance: string | null
          d_reprise_ctr: string | null
          d_sortie_ctr: string | null
          d_suspens_ctr: string | null
          l_hormen: string | null
          l_mail: string | null
          l_notes: string | null
          l_qualification: string | null
          l_serv: string | null
          m_13mois: number | null
          m_assiduite: number | null
          m_autre: number | null
          m_caisse: number | null
          m_except: number | null
          m_expat: number | null
          m_gratification: number | null
          m_hs100: number | null
          m_hs15: number | null
          m_hs25: number | null
          m_hs55: number | null
          m_logement: number | null
          m_mutuelle: number | null
          m_preavis: number | null
          m_rappel: number | null
          m_rendement: number | null
          m_salbas: number | null
          m_sursal: number | null
          m_transport: number | null
          m_vehicule: number | null
          n_adulte_ss: number | null
          n_avantage: number | null
          n_coefficient: number | null
          n_conge_paye: number | null
          n_days: number | null
          n_duree_trav_a: number | null
          n_duree_trav_h: number | null
          n_enf: number | null
          n_enf_ss: number | null
          n_enfants: number | null
          n_enfcns: number | null
          n_hours: number | null
          n_insee: number | null
          n_niv_int_pers: number | null
          n_part: number | null
          n_tx_at: number | null
          p_photo: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          b_actif?: boolean | null
          b_calcul?: boolean | null
          b_edit_varmens?: boolean | null
          b_employeur?: boolean | null
          b_hors_eff?: boolean | null
          b_logement?: boolean | null
          b_mutuelle?: boolean | null
          b_nourriture?: boolean | null
          b_payer_heure?: boolean | null
          b_payer_point?: boolean | null
          b_vacataire?: boolean | null
          b_vehicule?: boolean | null
          c_adresse?: string | null
          c_adresse_emp?: string | null
          c_adresse_emp2?: string | null
          c_affil_ss?: string | null
          c_bur_ss?: string | null
          c_carte_emp?: string | null
          c_cartesign?: string | null
          c_categorie?: string | null
          c_cipdz?: string | null
          c_cnss_key?: string | null
          c_cnss1?: string | null
          c_code_oss?: string | null
          c_code_prl?: string | null
          c_code_str1?: string | null
          c_code_str2?: string | null
          c_code_tbull?: string | null
          c_convention?: string | null
          c_cp_emp?: string | null
          c_departement?: string | null
          c_echelon?: string | null
          c_email?: string | null
          c_emploi?: string | null
          c_entree_ctr?: string | null
          c_lieu_tr?: string | null
          c_matric: string
          c_modepaie?: string | null
          c_nat_emp?: string | null
          c_nature_ctr?: string | null
          c_no_compte?: string | null
          c_no_tiers_pers?: string | null
          c_nom: string
          c_nom_abrege_ep?: string | null
          c_nom_jf?: string | null
          c_pays_naiss?: string | null
          c_prenom?: string | null
          c_qualite?: string | null
          c_region_naiss?: string | null
          c_reprise_ctr?: string | null
          c_sitfam?: string | null
          c_situation_fam?: string | null
          c_sortie_ctr?: string | null
          c_suspens_ctr?: string | null
          c_tel?: string | null
          c_tel2?: string | null
          c_telephone?: string | null
          c_type_piece?: string | null
          c_ville_emp?: string | null
          c_ville_naiss?: string | null
          created_at?: string | null
          d_anciennete?: string | null
          d_creation_pers?: string | null
          d_entree_ctr?: string | null
          d_expiration?: string | null
          d_modification_pers?: string | null
          d_naiss?: string | null
          d_naissance?: string | null
          d_reprise_ctr?: string | null
          d_sortie_ctr?: string | null
          d_suspens_ctr?: string | null
          l_hormen?: string | null
          l_mail?: string | null
          l_notes?: string | null
          l_qualification?: string | null
          l_serv?: string | null
          m_13mois?: number | null
          m_assiduite?: number | null
          m_autre?: number | null
          m_caisse?: number | null
          m_except?: number | null
          m_expat?: number | null
          m_gratification?: number | null
          m_hs100?: number | null
          m_hs15?: number | null
          m_hs25?: number | null
          m_hs55?: number | null
          m_logement?: number | null
          m_mutuelle?: number | null
          m_preavis?: number | null
          m_rappel?: number | null
          m_rendement?: number | null
          m_salbas?: number | null
          m_sursal?: number | null
          m_transport?: number | null
          m_vehicule?: number | null
          n_adulte_ss?: number | null
          n_avantage?: number | null
          n_coefficient?: number | null
          n_conge_paye?: number | null
          n_days?: number | null
          n_duree_trav_a?: number | null
          n_duree_trav_h?: number | null
          n_enf?: number | null
          n_enf_ss?: number | null
          n_enfants?: number | null
          n_enfcns?: number | null
          n_hours?: number | null
          n_insee?: number | null
          n_niv_int_pers?: number | null
          n_part?: number | null
          n_tx_at?: number | null
          p_photo?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          b_actif?: boolean | null
          b_calcul?: boolean | null
          b_edit_varmens?: boolean | null
          b_employeur?: boolean | null
          b_hors_eff?: boolean | null
          b_logement?: boolean | null
          b_mutuelle?: boolean | null
          b_nourriture?: boolean | null
          b_payer_heure?: boolean | null
          b_payer_point?: boolean | null
          b_vacataire?: boolean | null
          b_vehicule?: boolean | null
          c_adresse?: string | null
          c_adresse_emp?: string | null
          c_adresse_emp2?: string | null
          c_affil_ss?: string | null
          c_bur_ss?: string | null
          c_carte_emp?: string | null
          c_cartesign?: string | null
          c_categorie?: string | null
          c_cipdz?: string | null
          c_cnss_key?: string | null
          c_cnss1?: string | null
          c_code_oss?: string | null
          c_code_prl?: string | null
          c_code_str1?: string | null
          c_code_str2?: string | null
          c_code_tbull?: string | null
          c_convention?: string | null
          c_cp_emp?: string | null
          c_departement?: string | null
          c_echelon?: string | null
          c_email?: string | null
          c_emploi?: string | null
          c_entree_ctr?: string | null
          c_lieu_tr?: string | null
          c_matric?: string
          c_modepaie?: string | null
          c_nat_emp?: string | null
          c_nature_ctr?: string | null
          c_no_compte?: string | null
          c_no_tiers_pers?: string | null
          c_nom?: string
          c_nom_abrege_ep?: string | null
          c_nom_jf?: string | null
          c_pays_naiss?: string | null
          c_prenom?: string | null
          c_qualite?: string | null
          c_region_naiss?: string | null
          c_reprise_ctr?: string | null
          c_sitfam?: string | null
          c_situation_fam?: string | null
          c_sortie_ctr?: string | null
          c_suspens_ctr?: string | null
          c_tel?: string | null
          c_tel2?: string | null
          c_telephone?: string | null
          c_type_piece?: string | null
          c_ville_emp?: string | null
          c_ville_naiss?: string | null
          created_at?: string | null
          d_anciennete?: string | null
          d_creation_pers?: string | null
          d_entree_ctr?: string | null
          d_expiration?: string | null
          d_modification_pers?: string | null
          d_naiss?: string | null
          d_naissance?: string | null
          d_reprise_ctr?: string | null
          d_sortie_ctr?: string | null
          d_suspens_ctr?: string | null
          l_hormen?: string | null
          l_mail?: string | null
          l_notes?: string | null
          l_qualification?: string | null
          l_serv?: string | null
          m_13mois?: number | null
          m_assiduite?: number | null
          m_autre?: number | null
          m_caisse?: number | null
          m_except?: number | null
          m_expat?: number | null
          m_gratification?: number | null
          m_hs100?: number | null
          m_hs15?: number | null
          m_hs25?: number | null
          m_hs55?: number | null
          m_logement?: number | null
          m_mutuelle?: number | null
          m_preavis?: number | null
          m_rappel?: number | null
          m_rendement?: number | null
          m_salbas?: number | null
          m_sursal?: number | null
          m_transport?: number | null
          m_vehicule?: number | null
          n_adulte_ss?: number | null
          n_avantage?: number | null
          n_coefficient?: number | null
          n_conge_paye?: number | null
          n_days?: number | null
          n_duree_trav_a?: number | null
          n_duree_trav_h?: number | null
          n_enf?: number | null
          n_enf_ss?: number | null
          n_enfants?: number | null
          n_enfcns?: number | null
          n_hours?: number | null
          n_insee?: number | null
          n_niv_int_pers?: number | null
          n_part?: number | null
          n_tx_at?: number | null
          p_photo?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      t_plan_paie: {
        Row: {
          b_edit: boolean | null
          b_paie_defaut: boolean | null
          b_valid: boolean | null
          c_code_plp: string
          c_code_societe: string
          c_libelle_plp: string | null
          created_at: string | null
          d_creation_plp: string | null
          d_modification_plp: string | null
          m_cum: string | null
          m_num: string | null
          m_rub: string | null
          updated_at: string | null
        }
        Insert: {
          b_edit?: boolean | null
          b_paie_defaut?: boolean | null
          b_valid?: boolean | null
          c_code_plp: string
          c_code_societe: string
          c_libelle_plp?: string | null
          created_at?: string | null
          d_creation_plp?: string | null
          d_modification_plp?: string | null
          m_cum?: string | null
          m_num?: string | null
          m_rub?: string | null
          updated_at?: string | null
        }
        Update: {
          b_edit?: boolean | null
          b_paie_defaut?: boolean | null
          b_valid?: boolean | null
          c_code_plp?: string
          c_code_societe?: string
          c_libelle_plp?: string | null
          created_at?: string | null
          d_creation_plp?: string | null
          d_modification_plp?: string | null
          m_cum?: string | null
          m_num?: string | null
          m_rub?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      t_profil: {
        Row: {
          c_categ_ducs: string | null
          c_code_plp: string
          c_code_prl: string
          c_code_tbull: string | null
          c_libelle_prl: string
          c_regularisation: string | null
          created_at: string | null
          d_creation_prl: string | null
          d_modification_prl: string | null
          l_com_prl: string | null
          updated_at: string | null
        }
        Insert: {
          c_categ_ducs?: string | null
          c_code_plp: string
          c_code_prl: string
          c_code_tbull?: string | null
          c_libelle_prl: string
          c_regularisation?: string | null
          created_at?: string | null
          d_creation_prl?: string | null
          d_modification_prl?: string | null
          l_com_prl?: string | null
          updated_at?: string | null
        }
        Update: {
          c_categ_ducs?: string | null
          c_code_plp?: string
          c_code_prl?: string
          c_code_tbull?: string | null
          c_libelle_prl?: string
          c_regularisation?: string | null
          created_at?: string | null
          d_creation_prl?: string | null
          d_modification_prl?: string | null
          l_com_prl?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_profil_plan_paie"
            columns: ["c_code_plp"]
            isOneToOne: false
            referencedRelation: "t_plan_paie"
            referencedColumns: ["c_code_plp"]
          },
        ]
      }
      t_rubrique_profil: {
        Row: {
          actif: boolean | null
          c_code_plp: string
          c_code_prl: string
          c_code_rub: string
          created_at: string | null
          ordre: number | null
          updated_at: string | null
        }
        Insert: {
          actif?: boolean | null
          c_code_plp: string
          c_code_prl: string
          c_code_rub: string
          created_at?: string | null
          ordre?: number | null
          updated_at?: string | null
        }
        Update: {
          actif?: boolean | null
          c_code_plp?: string
          c_code_prl?: string
          c_code_rub?: string
          created_at?: string | null
          ordre?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      t_variable: {
        Row: {
          b_acumuler: string | null
          b_edit: string | null
          b_protection: string | null
          b_report_m_cst: string | null
          c_base_test: string | null
          c_champindex: string | null
          c_champvaleur: string | null
          c_cheminbdd: string | null
          c_code: string
          c_defaultval: string | null
          c_intitule: string | null
          c_nature: string | null
          c_nomtable: string | null
          c_oper1: string | null
          c_oper2: string | null
          c_oper3: string | null
          c_sens: string | null
          c_sequence_cst: string | null
          c_test_res1: string | null
          c_test_res2: string | null
          c_test_va2: string | null
          c_test_va3: string | null
          c_test_va4: string | null
          c_test_val1: string | null
          c_type: string | null
          c_type_renvoi: string | null
          c_unite: string | null
          c_valindex: string | null
          created_at: string | null
          d_creation_var: string | null
          d_fin: string | null
          d_modification_var: string | null
          d_origine: string | null
          id: string
          l_formule_var: string | null
          n_jour: number | null
          n_niveau: number | null
          updated_at: string | null
        }
        Insert: {
          b_acumuler?: string | null
          b_edit?: string | null
          b_protection?: string | null
          b_report_m_cst?: string | null
          c_base_test?: string | null
          c_champindex?: string | null
          c_champvaleur?: string | null
          c_cheminbdd?: string | null
          c_code: string
          c_defaultval?: string | null
          c_intitule?: string | null
          c_nature?: string | null
          c_nomtable?: string | null
          c_oper1?: string | null
          c_oper2?: string | null
          c_oper3?: string | null
          c_sens?: string | null
          c_sequence_cst?: string | null
          c_test_res1?: string | null
          c_test_res2?: string | null
          c_test_va2?: string | null
          c_test_va3?: string | null
          c_test_va4?: string | null
          c_test_val1?: string | null
          c_type?: string | null
          c_type_renvoi?: string | null
          c_unite?: string | null
          c_valindex?: string | null
          created_at?: string | null
          d_creation_var?: string | null
          d_fin?: string | null
          d_modification_var?: string | null
          d_origine?: string | null
          id?: string
          l_formule_var?: string | null
          n_jour?: number | null
          n_niveau?: number | null
          updated_at?: string | null
        }
        Update: {
          b_acumuler?: string | null
          b_edit?: string | null
          b_protection?: string | null
          b_report_m_cst?: string | null
          c_base_test?: string | null
          c_champindex?: string | null
          c_champvaleur?: string | null
          c_cheminbdd?: string | null
          c_code?: string
          c_defaultval?: string | null
          c_intitule?: string | null
          c_nature?: string | null
          c_nomtable?: string | null
          c_oper1?: string | null
          c_oper2?: string | null
          c_oper3?: string | null
          c_sens?: string | null
          c_sequence_cst?: string | null
          c_test_res1?: string | null
          c_test_res2?: string | null
          c_test_va2?: string | null
          c_test_va3?: string | null
          c_test_va4?: string | null
          c_test_val1?: string | null
          c_type?: string | null
          c_type_renvoi?: string | null
          c_unite?: string | null
          c_valindex?: string | null
          created_at?: string | null
          d_creation_var?: string | null
          d_fin?: string | null
          d_modification_var?: string | null
          d_origine?: string | null
          id?: string
          l_formule_var?: string | null
          n_jour?: number | null
          n_niveau?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      taux_cotisations: {
        Row: {
          actif: boolean | null
          code: string
          created_at: string | null
          id: string
          libelle: string
          part: string
          plafond: number | null
          taux: number
          type: string
          updated_at: string | null
        }
        Insert: {
          actif?: boolean | null
          code: string
          created_at?: string | null
          id?: string
          libelle: string
          part: string
          plafond?: number | null
          taux: number
          type: string
          updated_at?: string | null
        }
        Update: {
          actif?: boolean | null
          code?: string
          created_at?: string | null
          id?: string
          libelle?: string
          part?: string
          plafond?: number | null
          taux?: number
          type?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      taux_imposition: {
        Row: {
          created_at: string | null
          date_debut: string
          date_fin: string | null
          id: string
          pays: string
          taux: number
          type: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          date_debut: string
          date_fin?: string | null
          id?: string
          pays: string
          taux: number
          type: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          date_debut?: string
          date_fin?: string | null
          id?: string
          pays?: string
          taux?: number
          type?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      tax_forms: {
        Row: {
          code: string
          created_at: string | null
          description: string | null
          due_date: string
          exercice_id: string | null
          form_type: string
          id: string
          name: string
          status: string
          updated_at: string | null
        }
        Insert: {
          code: string
          created_at?: string | null
          description?: string | null
          due_date: string
          exercice_id?: string | null
          form_type: string
          id?: string
          name: string
          status?: string
          updated_at?: string | null
        }
        Update: {
          code?: string
          created_at?: string | null
          description?: string | null
          due_date?: string
          exercice_id?: string | null
          form_type?: string
          id?: string
          name?: string
          status?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tax_forms_exercice_id_fkey"
            columns: ["exercice_id"]
            isOneToOne: false
            referencedRelation: "exercices"
            referencedColumns: ["id"]
          },
        ]
      }
      unite_operationnelle: {
        Row: {
          created_at: string | null
          id: string
          nom_unite: string
          programme_id: string
          region_geographique: string | null
          responsable: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          nom_unite: string
          programme_id: string
          region_geographique?: string | null
          responsable?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Update: {
          created_at?: string | null
          id?: string
          nom_unite?: string
          programme_id?: string
          region_geographique?: string | null
          responsable?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "unite_operationnelle_programme_id_fkey"
            columns: ["programme_id"]
            isOneToOne: false
            referencedRelation: "programme"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role_id: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          role_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "utilisateurs"
            referencedColumns: ["id"]
          },
        ]
      }
      user_skills: {
        Row: {
          acquired_date: string | null
          certification_url: string | null
          created_at: string | null
          is_verified: boolean | null
          proficiency_level: string
          skill_id: number
          user_id: number
          user_skill_id: number
          verified_by_user_id: number | null
          verified_date: string | null
          years_experience: number | null
        }
        Insert: {
          acquired_date?: string | null
          certification_url?: string | null
          created_at?: string | null
          is_verified?: boolean | null
          proficiency_level: string
          skill_id: number
          user_id: number
          user_skill_id?: number
          verified_by_user_id?: number | null
          verified_date?: string | null
          years_experience?: number | null
        }
        Update: {
          acquired_date?: string | null
          certification_url?: string | null
          created_at?: string | null
          is_verified?: boolean | null
          proficiency_level?: string
          skill_id?: number
          user_id?: number
          user_skill_id?: number
          verified_by_user_id?: number | null
          verified_date?: string | null
          years_experience?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "user_skills_skill_id_fkey"
            columns: ["skill_id"]
            isOneToOne: false
            referencedRelation: "platform_skills"
            referencedColumns: ["skill_id"]
          },
          {
            foreignKeyName: "user_skills_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "platform_users"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "user_skills_verified_by_user_id_fkey"
            columns: ["verified_by_user_id"]
            isOneToOne: false
            referencedRelation: "platform_users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      utilisateurs: {
        Row: {
          admin: boolean | null
          created_at: string | null
          email: string
          entite_id: string | null
          id: string
          is_2fa_enabled: boolean | null
          mot_de_passe_hash: string | null
          nom: string
          organisation_id: string | null
          prenom: string
          profil: Database["public"]["Enums"]["profil_type"] | null
          role: string
          updated_at: string | null
        }
        Insert: {
          admin?: boolean | null
          created_at?: string | null
          email: string
          entite_id?: string | null
          id: string
          is_2fa_enabled?: boolean | null
          mot_de_passe_hash?: string | null
          nom: string
          organisation_id?: string | null
          prenom: string
          profil?: Database["public"]["Enums"]["profil_type"] | null
          role?: string
          updated_at?: string | null
        }
        Update: {
          admin?: boolean | null
          created_at?: string | null
          email?: string
          entite_id?: string | null
          id?: string
          is_2fa_enabled?: boolean | null
          mot_de_passe_hash?: string | null
          nom?: string
          organisation_id?: string | null
          prenom?: string
          profil?: Database["public"]["Enums"]["profil_type"] | null
          role?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "utilisateurs_entite_id_fkey"
            columns: ["entite_id"]
            isOneToOne: false
            referencedRelation: "entites"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "utilisateurs_organisation_id_fkey"
            columns: ["organisation_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
        ]
      }
      utilisateurs_espaces: {
        Row: {
          created_at: string | null
          espace_client_id: string
          id: string
          role: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          espace_client_id: string
          id?: string
          role?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          espace_client_id?: string
          id?: string
          role?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "utilisateurs_espaces_espace_client_id_fkey"
            columns: ["espace_client_id"]
            isOneToOne: false
            referencedRelation: "espaces_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      workflow_action_users: {
        Row: {
          created_at: string | null
          id: string
          is_notifiable: boolean | null
          role: string
          user_id: string | null
          workflow_action_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_notifiable?: boolean | null
          role: string
          user_id?: string | null
          workflow_action_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          is_notifiable?: boolean | null
          role?: string
          user_id?: string | null
          workflow_action_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "workflow_action_users_workflow_action_id_fkey"
            columns: ["workflow_action_id"]
            isOneToOne: false
            referencedRelation: "workflow_actions"
            referencedColumns: ["id"]
          },
        ]
      }
      workflow_actions: {
        Row: {
          action_description: string | null
          action_name: string
          created_at: string | null
          id: string
          is_active: boolean | null
          order_index: number
          updated_at: string | null
          workflow_type: string
        }
        Insert: {
          action_description?: string | null
          action_name: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          order_index: number
          updated_at?: string | null
          workflow_type: string
        }
        Update: {
          action_description?: string | null
          action_name?: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          order_index?: number
          updated_at?: string | null
          workflow_type?: string
        }
        Relationships: []
      }
      workflow_notifications: {
        Row: {
          created_at: string | null
          id: string
          is_read: boolean | null
          message: string | null
          notification_type: string
          read_at: string | null
          sent_at: string | null
          task_id: string | null
          title: string
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          message?: string | null
          notification_type: string
          read_at?: string | null
          sent_at?: string | null
          task_id?: string | null
          title: string
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          message?: string | null
          notification_type?: string
          read_at?: string | null
          sent_at?: string | null
          task_id?: string | null
          title?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "workflow_notifications_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "workflow_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      workflow_tasks: {
        Row: {
          assigned_to: string | null
          completed_at: string | null
          completed_by: string | null
          created_at: string | null
          description: string | null
          due_date: string | null
          id: string
          priority: string | null
          processus_id: string | null
          status: string
          title: string
          updated_at: string | null
          workflow_action_id: string | null
        }
        Insert: {
          assigned_to?: string | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          priority?: string | null
          processus_id?: string | null
          status?: string
          title: string
          updated_at?: string | null
          workflow_action_id?: string | null
        }
        Update: {
          assigned_to?: string | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          priority?: string | null
          processus_id?: string | null
          status?: string
          title?: string
          updated_at?: string | null
          workflow_action_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "workflow_tasks_workflow_action_id_fkey"
            columns: ["workflow_action_id"]
            isOneToOne: false
            referencedRelation: "workflow_actions"
            referencedColumns: ["id"]
          },
        ]
      }
      workflows: {
        Row: {
          actif: boolean | null
          created_at: string
          description: string | null
          id: string
          nom: string
          type: string
          updated_at: string
        }
        Insert: {
          actif?: boolean | null
          created_at?: string
          description?: string | null
          id?: string
          nom: string
          type: string
          updated_at?: string
        }
        Update: {
          actif?: boolean | null
          created_at?: string
          description?: string | null
          id?: string
          nom?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      calculate_company_reputation_score: {
        Args: { company_profile_id: string }
        Returns: number
      }
      create_client_schema: {
        Args: Record<PropertyKey, never> | { schema_name: string }
        Returns: undefined
      }
      is_admin: {
        Args: Record<PropertyKey, never> | { user_id: string }
        Returns: boolean
      }
    }
    Enums: {
      acteur_role: "RUO" | "RBOP" | "RPROG"
      approvisionnement_statut: "Planifie" | "Realise"
      candidat_statut: "reçu" | "en_entretien" | "retenu" | "rejeté"
      compte_classe:
        | "Classe 1"
        | "Classe 2"
        | "Classe 3"
        | "Classe 4"
        | "Classe 5"
        | "Classe 6"
        | "Classe 7"
      compte_sens: "Débit" | "Crédit"
      compte_type: "Actif" | "Passif" | "Charge" | "Produit"
      contract_type_enum: "stage" | "interim" | "cdi" | "cdd" | "freelance"
      credit_statut: "Disponible" | "Engage" | "Liquide"
      credit_type: "Mission" | "Programme" | "Unite_Operationnelle"
      depense_statut: "Engagé" | "Liquidé" | "Réglé"
      depense_type: "Fournisseur" | "Salaire" | "Régie" | "Autre"
      education_level_enum:
        | "none"
        | "high_school"
        | "bachelor"
        | "master"
        | "phd"
      entite_type:
        | "ministère"
        | "direction"
        | "service"
        | "département"
        | "bureau"
      entrepreneurial_status_enum:
        | "unemployed"
        | "agr_holder"
        | "informal_business"
        | "formalized"
        | "incubated"
        | "mature"
      formation_type: "interne" | "externe"
      kpi_categorie:
        | "effectifs"
        | "recrutement"
        | "onboarding"
        | "mobilite"
        | "performance"
        | "formation"
        | "engagement"
        | "absenteisme"
        | "remuneration"
      lot_statut: "Brouillon" | "Validé" | "Clôturé"
      mise_a_disposition_statut: "En_attente" | "Valide"
      onboarding_statut: "prévu" | "en_cours" | "terminé"
      organisation_type:
        | "entreprise"
        | "ministère"
        | "direction"
        | "service"
        | "autre"
      profil_type: "admin" | "manager" | "utilisateur" | "auditeur"
      rattachement_type: "Bilan" | "Compte de résultat"
      recrutement_statut: "ouvert" | "en_cours" | "cloturé"
      secteur_type: "public" | "privé"
      user_status_enum:
        | "active"
        | "inactive"
        | "suspended"
        | "pending_verification"
      user_type_enum: "jobseeker" | "company" | "admin"
      your_enum_name: "value1" | "value2" | "value3"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DefaultSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      acteur_role: ["RUO", "RBOP", "RPROG"],
      approvisionnement_statut: ["Planifie", "Realise"],
      candidat_statut: ["reçu", "en_entretien", "retenu", "rejeté"],
      compte_classe: [
        "Classe 1",
        "Classe 2",
        "Classe 3",
        "Classe 4",
        "Classe 5",
        "Classe 6",
        "Classe 7",
      ],
      compte_sens: ["Débit", "Crédit"],
      compte_type: ["Actif", "Passif", "Charge", "Produit"],
      contract_type_enum: ["stage", "interim", "cdi", "cdd", "freelance"],
      credit_statut: ["Disponible", "Engage", "Liquide"],
      credit_type: ["Mission", "Programme", "Unite_Operationnelle"],
      depense_statut: ["Engagé", "Liquidé", "Réglé"],
      depense_type: ["Fournisseur", "Salaire", "Régie", "Autre"],
      education_level_enum: [
        "none",
        "high_school",
        "bachelor",
        "master",
        "phd",
      ],
      entite_type: [
        "ministère",
        "direction",
        "service",
        "département",
        "bureau",
      ],
      entrepreneurial_status_enum: [
        "unemployed",
        "agr_holder",
        "informal_business",
        "formalized",
        "incubated",
        "mature",
      ],
      formation_type: ["interne", "externe"],
      kpi_categorie: [
        "effectifs",
        "recrutement",
        "onboarding",
        "mobilite",
        "performance",
        "formation",
        "engagement",
        "absenteisme",
        "remuneration",
      ],
      lot_statut: ["Brouillon", "Validé", "Clôturé"],
      mise_a_disposition_statut: ["En_attente", "Valide"],
      onboarding_statut: ["prévu", "en_cours", "terminé"],
      organisation_type: [
        "entreprise",
        "ministère",
        "direction",
        "service",
        "autre",
      ],
      profil_type: ["admin", "manager", "utilisateur", "auditeur"],
      rattachement_type: ["Bilan", "Compte de résultat"],
      recrutement_statut: ["ouvert", "en_cours", "cloturé"],
      secteur_type: ["public", "privé"],
      user_status_enum: [
        "active",
        "inactive",
        "suspended",
        "pending_verification",
      ],
      user_type_enum: ["jobseeker", "company", "admin"],
      your_enum_name: ["value1", "value2", "value3"],
    },
  },
} as const
