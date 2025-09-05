
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { InfoIcon } from "lucide-react";

export function PayslipTableHeader() {
  return (
    <thead>
      <tr>
        <th>Code</th>
        <th>Libellé</th>
        <th style={{ textAlign: 'right' }}>
          <div className="flex items-center justify-end gap-1">
            Base
            <HoverCard>
              <HoverCardTrigger asChild>
                <InfoIcon className="h-3 w-3 text-muted-foreground cursor-help" />
              </HoverCardTrigger>
              <HoverCardContent className="w-56">
                <p className="text-sm">Base de calcul utilisée pour cette rubrique</p>
              </HoverCardContent>
            </HoverCard>
          </div>
        </th>
        <th style={{ textAlign: 'right' }}>
          <div className="flex items-center justify-end gap-1">
            Taux
            <HoverCard>
              <HoverCardTrigger asChild>
                <InfoIcon className="h-3 w-3 text-muted-foreground cursor-help" />
              </HoverCardTrigger>
              <HoverCardContent className="w-56">
                <p className="text-sm">Taux appliqué à la base de calcul</p>
              </HoverCardContent>
            </HoverCard>
          </div>
        </th>
        <th style={{ textAlign: 'right' }}>Montant (F CFA)</th>
        <th style={{ textAlign: 'right' }}>À payer</th>
      </tr>
    </thead>
  );
}
