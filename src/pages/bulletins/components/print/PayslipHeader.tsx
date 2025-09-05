
import { CompanySettings } from "../../types";

interface PayslipHeaderProps {
  companySettings: CompanySettings;
}

export function PayslipHeader({ companySettings }: PayslipHeaderProps) {
  return (
    <div className="header-container">
      {/* Logo en haut à gauche */}
      <div className="logo-section">
        {companySettings.logo ? (
          <img className="company-logo" src={companySettings.logo} alt={companySettings.name} />
        ) : (
          <div className="logo-placeholder">
            <span>LOGO</span>
          </div>
        )}
      </div>
      
      {/* Adresse dans un cadre en haut à droite */}
      <div className="address-frame">
        <div className="company-info">
          <h3 className="company-name">{companySettings.name}</h3>
          <p className="company-address">{companySettings.address}</p>
          <p className="company-contact">Tél: {companySettings.phone}</p>
          <p className="company-contact">Email: {companySettings.email}</p>
          <p className="company-details">{companySettings.registrationNumber}</p>
          <p className="company-details">{companySettings.taxId}</p>
        </div>
      </div>
    </div>
  );
}
