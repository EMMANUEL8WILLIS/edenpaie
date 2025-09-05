
import { useRef, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Employee, adaptEmployee } from "../../types";
import { EmployeePrintView } from "../EmployeePrintView";

interface EmployeePrintFrameProps {
  employee: Employee;
  isOpen: boolean;
  onClose: () => void;
}

export function EmployeePrintFrame({ 
  employee, 
  isOpen, 
  onClose 
}: EmployeePrintFrameProps) {
  const printFrameRef = useRef<HTMLIFrameElement>(null);
  const adaptedEmployee = adaptEmployee(employee);
  
  const handlePrint = () => {
    if (printFrameRef.current?.contentWindow) {
      printFrameRef.current.contentWindow.print();
    }
  };

  useEffect(() => {
    if (isOpen && printFrameRef.current?.contentWindow) {
      // Petit délai pour s'assurer que le contenu est chargé
      setTimeout(() => {
        if (printFrameRef.current?.contentWindow) {
          printFrameRef.current.contentWindow.print();
        }
      }, 500);
    }
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Aperçu avant impression - {adaptedEmployee.nom} {adaptedEmployee.prenom}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <Button onClick={handlePrint} className="w-full">
            Imprimer
          </Button>
          
          <iframe 
            ref={printFrameRef}
            className="w-full h-96 border rounded"
            title="Fiche employé à imprimer"
            srcDoc={`
              <!DOCTYPE html>
              <html>
                <head>
                  <title>Fiche Employé - ${adaptedEmployee.nom} ${adaptedEmployee.prenom}</title>
                  <style>
                    body { font-family: Arial, sans-serif; }
                    .print-container { max-width: 800px; margin: 0 auto; padding: 20px; }
                    .header { text-align: center; margin-bottom: 30px; border-bottom: 1px solid #eee; padding-bottom: 20px; }
                    .header h1 { margin-bottom: 5px; }
                    .section { margin-bottom: 20px; }
                    .section h2 { border-bottom: 1px solid #eee; padding-bottom: 5px; }
                    .info-table { width: 100%; border-collapse: collapse; }
                    .info-table td { padding: 8px; }
                    .info-table .label { font-weight: bold; width: 200px; }
                    @media print {
                      body { -webkit-print-color-adjust: exact; }
                    }
                  </style>
                </head>
                <body>
                  ${EmployeePrintView({ employee })}
                </body>
              </html>
            `}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
