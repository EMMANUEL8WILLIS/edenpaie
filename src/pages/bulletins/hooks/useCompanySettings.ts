
import { useState, useEffect } from 'react';
import { CompanySettings } from '../types';

// Default company settings
const defaultSettings: CompanySettings = {
  name: 'My Company',
  address: '123 Business Street, City',
  phone: '+123 456 789',
  email: 'contact@mycompany.com',
  website: 'www.mycompany.com',
  registrationNumber: 'REG12345',
  taxId: 'TAX12345',
  logo: ''
};

export interface UseCompanySettingsReturn {
  companySettings: CompanySettings;
  setCompanySettings: React.Dispatch<React.SetStateAction<CompanySettings>>;
}

export function useCompanySettings(): UseCompanySettingsReturn {
  const [companySettings, setCompanySettings] = useState<CompanySettings>(() => {
    // Get settings from localStorage or use defaults
    const savedSettings = localStorage.getItem('companySettings');
    return savedSettings ? JSON.parse(savedSettings) : defaultSettings;
  });

  // Sauvegarde les changements dans le localStorage
  useEffect(() => {
    localStorage.setItem('companySettings', JSON.stringify(companySettings));
  }, [companySettings]);

  return {
    companySettings,
    setCompanySettings
  };
}
