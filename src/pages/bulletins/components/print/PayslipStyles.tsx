
export function PayslipStyles() {
  return (
    <style>
      {`
      /* Header styling */
      .header-container {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 20px;
        min-height: 120px;
      }
      
      .logo-section {
        flex: 0 0 200px;
        display: flex;
        align-items: center;
      }
      
      .company-logo {
        max-width: 180px;
        max-height: 100px;
        object-fit: contain;
      }
      
      .logo-placeholder {
        width: 180px;
        height: 80px;
        border: 2px dashed #8E9196;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #8E9196;
        font-weight: bold;
        font-size: 14px;
      }
      
      /* Cadre pour l'adresse en haut à droite */
      .address-frame {
        flex: 0 0 300px;
        border: 1px solid #8E9196;
        padding: 12px;
        background-color: #f8fafc;
      }
      
      .company-info {
        text-align: left;
      }
      
      .company-name {
        font-size: 14px;
        font-weight: bold;
        margin: 0 0 8px 0;
        color: #1e40af;
      }
      
      .company-address,
      .company-contact,
      .company-details {
        font-size: 11px;
        margin: 3px 0;
        line-height: 1.3;
      }
      
      /* Table styling avec police et hauteur réduites */
      .payslip-table-container {
        position: relative;
      }
      
      .payslip-table {
        position: relative;
        z-index: 2;
        width: 100%;
        border-collapse: collapse;
        margin-bottom: 20px;
        font-size: 11px; /* Réduction de la taille de police */
      }
      
      .payslip-table th {
        background-color: #f8fafc;
        border: 1px solid #8E9196;
        padding: 6px 8px; /* Réduction du padding */
        text-align: left;
        font-weight: bold;
        font-size: 10px;
        line-height: 1.2;
      }
      
      .payslip-table td {
        border: 1px solid #8E9196;
        padding: 4px 8px; /* Réduction du padding */
        text-align: left;
        line-height: 1.3; /* Réduction de la hauteur de ligne */
      }
      
      .payslip-table .text-right {
        text-align: right;
      }
      
      /* Lignes verticales en filigrane */
      .vertical-lines {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 1;
      }
      
      .v-line {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 1px;
        background-color: rgba(142, 145, 150, 0.15);
      }
      
      .v-line-1 {
        left: 15%;
      }
      
      .v-line-2 {
        left: 50%;
      }
      
      .v-line-3 {
        left: 70%;
      }
      
      .v-line-4 {
        left: 85%;
      }
      
      /* Styles spéciaux pour certaines lignes */
      .net-imposable-row {
        background-color: rgba(232, 244, 253, 0.8);
        font-weight: 500;
      }
      
      .total-row {
        background-color: #f1f5f9;
        font-weight: bold;
      }
      
      .net-pay {
        background-color: #e0f2fe;
        font-weight: bold;
        font-size: 12px;
      }
      
      /* Titre du bulletin */
      .bulletin-title {
        text-align: center;
        font-size: 16px;
        font-weight: bold;
        margin: 20px 0 10px 0;
      }
      
      .bulletin-period {
        text-align: center;
        font-size: 12px;
        margin-bottom: 20px;
        color: #64748b;
      }
      
      /* Section détails employé */
      .employee-details {
        display: flex;
        flex-wrap: wrap;
        margin-bottom: 20px;
        font-size: 11px;
      }
      
      .employee-details > div {
        width: 50%;
        margin-bottom: 8px;
      }
      
      /* Signatures */
      .signatures-section {
        display: flex;
        justify-content: space-between;
        margin-top: 30px;
        font-size: 11px;
      }
      
      .signature-block {
        width: 45%;
      }
      
      .signature-title {
        font-weight: bold;
        margin-bottom: 5px;
        color: #1e40af;
      }
      
      .signature-box {
        height: 60px;
        border-bottom: 1px solid #8E9196;
        margin-bottom: 5px;
      }
      
      .signature-image {
        max-height: 50px;
        max-width: 100%;
      }
      
      .signature-name {
        text-align: center;
        font-style: italic;
        color: #1A1F2C;
      }
      
      /* Footer */
      .footer {
        margin-top: 30px;
        font-size: 9px;
        color: #64748b;
        text-align: center;
      }
      `}
    </style>
  );
}
