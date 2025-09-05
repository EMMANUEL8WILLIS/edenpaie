
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Employee } from "../../types";

interface EmployeeBulletinsProps {
  employee: Employee;
}

export function EmployeeBulletins({ employee }: EmployeeBulletinsProps) {
  const navigate = useNavigate();
  const [bulletins, setBulletins] = useState<any[]>([]);

  useEffect(() => {
    // Charger les bulletins depuis localStorage
    const storedPayslips = localStorage.getItem("payslips");
    const allPayslips = storedPayslips ? JSON.parse(storedPayslips) : [];
    
    // Filtrer les bulletins pour cet employé
    const employeeBulletins = allPayslips.filter((bulletin: any) => 
      bulletin.employeMatricule === employee.c_matric ||
      bulletin.employeId === employee.c_matric
    );
    
    setBulletins(employeeBulletins);
  }, [employee.c_matric]);

  const handleViewBulletin = (bulletinId: string, employeId: string) => {
    navigate(`/bulletins/${bulletinId}?employeId=${employeId}`);
  };

  if (bulletins.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Bulletins de paie
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center text-muted-foreground py-8">
            <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Aucun bulletin de paie disponible pour cet employé</p>
            <p className="text-sm mt-2">
              Les bulletins apparaîtront ici une fois générés
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Bulletins de paie ({bulletins.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {bulletins.map((bulletin) => (
            <div
              key={bulletin.id}
              className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <FileText className="h-8 w-8 text-blue-600" />
                  <div>
                    <h4 className="font-medium">{bulletin.periode}</h4>
                    <p className="text-sm text-gray-500">
                      Net à payer: {bulletin.netAPayer?.toLocaleString("fr-FR")} F CFA
                    </p>
                    <p className="text-xs text-gray-400">
                      Généré le {new Date(bulletin.datePaiement || Date.now()).toLocaleDateString("fr-FR")}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  Validé
                </Badge>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleViewBulletin(bulletin.id, bulletin.employeId)}
                  className="gap-2"
                >
                  <Eye className="h-4 w-4" />
                  Voir
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
