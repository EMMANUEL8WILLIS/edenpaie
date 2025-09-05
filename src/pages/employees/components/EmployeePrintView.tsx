
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Employee, adaptEmployee } from "../types";
import { useEffect, useState } from "react";
import { CompanySettings } from "../../bulletins/types";

interface EmployeePrintViewProps {
  employee: Employee;
}

export function EmployeePrintView({ employee }: EmployeePrintViewProps) {
  const [companySettings, setCompanySettings] = useState<CompanySettings | null>(null);
  
  // Convertir l'employé au format adapté
  const adaptedEmployee = adaptEmployee(employee);
  
  useEffect(() => {
    // Charger les paramètres de l'entreprise depuis localStorage
    const savedSettings = localStorage.getItem("companySettings");
    if (savedSettings) {
      setCompanySettings(JSON.parse(savedSettings));
    }
  }, []);

  return `
    <div class="print-container">
      <div class="header">
        <div class="company-info">
          <h1>${companySettings?.name || "PayCalc - Système de Paie"}</h1>
          ${companySettings ? `
            <p>${companySettings.address}</p>
            <p>Tél: ${companySettings.phone} | Email: ${companySettings.email}</p>
            <p>${companySettings.registrationNumber} | ${companySettings.taxId}</p>
          ` : ''}
        </div>
        ${companySettings?.logo ? `<img class="logo" src="${companySettings.logo}" alt="${companySettings.name}" />` : ''}
      </div>
      
      <h2 class="text-center mb-4">FICHE EMPLOYÉ</h2>
      
      <div class="section">
        <h3>Informations personnelles</h3>
        <table class="info-table">
          <tr>
            <td class="label">Matricule:</td>
            <td>${adaptedEmployee.matricule}</td>
          </tr>
          <tr>
            <td class="label">Nom complet:</td>
            <td>${adaptedEmployee.nom} ${adaptedEmployee.prenom}</td>
          </tr>
          <tr>
            <td class="label">Email:</td>
            <td>${employee.c_email || employee.l_mail || `${adaptedEmployee.prenom.toLowerCase()}.${adaptedEmployee.nom.toLowerCase()}@entreprise.com`}</td>
          </tr>
          <tr>
            <td class="label">Téléphone:</td>
            <td>${employee.c_telephone || employee.c_tel || "+221 70 000 00 00"}</td>
          </tr>
          <tr>
            <td class="label">Statut:</td>
            <td>${adaptedEmployee.statut === "actif" ? "Actif" : 
                 adaptedEmployee.statut === "conge" ? "En congé" :
                 adaptedEmployee.statut === "suspendu" ? "Suspendu" : "Inactif"}</td>
          </tr>
        </table>
      </div>
      
      <div class="section">
        <h3>Informations professionnelles</h3>
        <table class="info-table">
          <tr>
            <td class="label">Fonction:</td>
            <td>${adaptedEmployee.fonction}</td>
          </tr>
          <tr>
            <td class="label">Département:</td>
            <td>${adaptedEmployee.departement}</td>
          </tr>
          <tr>
            <td class="label">Date d'embauche:</td>
            <td>${adaptedEmployee.dateEmbauche ? format(new Date(adaptedEmployee.dateEmbauche), 'dd MMMM yyyy', { locale: fr }) : "-"}</td>
          </tr>
          <tr>
            <td class="label">Salaire:</td>
            <td>${adaptedEmployee.salaire.toLocaleString('fr-FR')} F CFA</td>
          </tr>
        </table>
      </div>
      
      <div class="section">
        <h3>Historique des congés</h3>
        <p>Aucun congé enregistré pour cet employé</p>
      </div>
      
      <div class="section">
        <h3>Bulletins de paie récents</h3>
        <p>Aucun bulletin de paie disponible pour le moment</p>
      </div>
      
      <div class="footer">
        <p>Document généré le ${format(new Date(), 'dd MMMM yyyy à HH:mm', { locale: fr })}</p>
        <p>PayCalc - Système de Paie</p>
      </div>
    </div>
    
    <style>
      @page { size: A4; margin: 0; }
      body { margin: 0; font-family: Arial, sans-serif; }
      .print-container { padding: 20mm; }
      .header { display: flex; justify-content: space-between; margin-bottom: 20px; }
      .company-info { flex: 1; }
      .logo { max-width: 150px; max-height: 80px; }
      h1, h2, h3 { margin: 0; color: #1e40af; }
      h2 { text-align: center; margin-bottom: 20px; }
      h3 { margin-bottom: 10px; }
      .section { margin-bottom: 20px; }
      table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
      .info-table td { padding: 8px; border-bottom: 1px solid #eee; }
      .info-table .label { font-weight: bold; width: 30%; }
      .footer { margin-top: 40px; font-size: 0.8em; color: #64748b; text-align: center; }
    </style>
  `;
}
