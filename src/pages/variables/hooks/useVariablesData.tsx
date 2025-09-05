
import { useState } from "react";
import { Variable } from "@/types/supabase";

// Sample data for variables
const variablesData: Variable[] = [
  { 
    id: "VAR001", 
    code: "TAUX_HOR", 
    libelle: "Taux horaire", 
    type: "monetaire", 
    source: "employe", 
    description: "Taux horaire de base pour l'employé",
    devise: "F CFA",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  { 
    id: "VAR002", 
    code: "NB_HEURES", 
    libelle: "Nombre d'heures", 
    type: "numerique", 
    source: "periode",
    description: "Nombre d'heures travaillées dans la période",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  { 
    id: "VAR003", 
    code: "ANCIENNETE", 
    libelle: "Ancienneté (années)", 
    type: "numerique", 
    source: "employe",
    description: "Nombre d'années d'ancienneté", 
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  { 
    id: "VAR004", 
    code: "NB_HEURES_SUP", 
    libelle: "Heures supplémentaires", 
    type: "numerique", 
    source: "periode",
    description: "Nombre d'heures supplémentaires effectuées", 
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  { 
    id: "VAR005", 
    code: "BRUT", 
    libelle: "Salaire brut", 
    type: "monetaire", 
    source: "calcule",
    description: "Salaire brut calculé",
    devise: "F CFA",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  { 
    id: "VAR006", 
    code: "TX_IMPOSITION", 
    libelle: "Taux d'imposition", 
    type: "pourcentage", 
    source: "employe",
    description: "Taux d'imposition sur le revenu", 
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  { 
    id: "VAR007", 
    code: "IMPOSABLE", 
    libelle: "Montant imposable", 
    type: "monetaire", 
    source: "calcule",
    description: "Montant imposable calculé",
    devise: "F CFA",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
];

export function useVariablesData() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    code: "",
    libelle: "",
    type: "",
    source: "",
    description: "",
    valeur: ""
  });
  
  const filteredVariables = variablesData.filter(variable => 
    variable.libelle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    variable.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = () => {
    // Logique pour ajouter la variable
    console.log("Variable ajoutée:", formData);
    setIsDialogOpen(false);
    // Réinitialiser le formulaire
    setFormData({
      code: "",
      libelle: "",
      type: "",
      source: "",
      description: "",
      valeur: ""
    });
  };

  return {
    searchTerm,
    setSearchTerm,
    isDialogOpen,
    setIsDialogOpen,
    formData,
    handleChange,
    handleSubmit,
    filteredVariables
  };
}
