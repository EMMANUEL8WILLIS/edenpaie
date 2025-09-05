
import { format } from "date-fns";
import { fr } from "date-fns/locale";

export function PayslipFooter() {
  return (
    <div className="footer">
      <p>Ce bulletin est établi par PayCalc - Système de Paie</p>
      <p>Document généré le {format(new Date(), 'dd MMMM yyyy à HH:mm', { locale: fr })}</p>
    </div>
  );
}
