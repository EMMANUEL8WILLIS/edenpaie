import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ChevronDown, Download, FileText, Search } from "lucide-react";
import { format } from "date-fns";

// Sample data for cumuls
const cumulsData = [
  { 
    id: "CUM001", 
    employeId: "EMP001", 
    employeNom: "Diallo Mamadou",
    periode: "2023-01", 
    periodeLabel: "Janvier 2023",
    rubriqueCode: "SAL_BASE", 
    rubriqueLabel: "Salaire de base",
    montant: 350000,
    dateCalcul: "2023-01-31"
  },
  { 
    id: "CUM002", 
    employeId: "EMP001", 
    employeNom: "Diallo Mamadou",
    periode: "2023-01", 
    periodeLabel: "Janvier 2023",
    rubriqueCode: "PRIME_ANC", 
    rubriqueLabel: "Prime d'ancienneté",
    montant: 35000,
    dateCalcul: "2023-01-31"
  },
  { 
    id: "CUM003", 
    employeId: "EMP001", 
    employeNom: "Diallo Mamadou",
    periode: "2023-01", 
    periodeLabel: "Janvier 2023",
    rubriqueCode: "COTIS_MAL", 
    rubriqueLabel: "Cotisation maladie",
    montant: -24500,
    dateCalcul: "2023-01-31"
  },
  { 
    id: "CUM004", 
    employeId: "EMP001", 
    employeNom: "Diallo Mamadou",
    periode: "2023-01", 
    periodeLabel: "Janvier 2023",
    rubriqueCode: "NET_PAY", 
    rubriqueLabel: "Net à payer",
    montant: 325000,
    dateCalcul: "2023-01-31"
  },
  { 
    id: "CUM005", 
    employeId: "EMP002", 
    employeNom: "Kone Fatoumata",
    periode: "2023-01", 
    periodeLabel: "Janvier 2023",
    rubriqueCode: "SAL_BASE", 
    rubriqueLabel: "Salaire de base",
    montant: 450000,
    dateCalcul: "2023-01-31"
  },
  { 
    id: "CUM006", 
    employeId: "EMP002", 
    employeNom: "Kone Fatoumata",
    periode: "2023-01", 
    periodeLabel: "Janvier 2023",
    rubriqueCode: "PRIME_ANC", 
    rubriqueLabel: "Prime d'ancienneté",
    montant: 67500,
    dateCalcul: "2023-01-31"
  },
  { 
    id: "CUM007", 
    employeId: "EMP002", 
    employeNom: "Kone Fatoumata",
    periode: "2023-01", 
    periodeLabel: "Janvier 2023",
    rubriqueCode: "COTIS_MAL", 
    rubriqueLabel: "Cotisation maladie",
    montant: -31500,
    dateCalcul: "2023-01-31"
  }
];

const periodes = [
  { value: "2023-01", label: "Janvier 2023" },
  { value: "2023-02", label: "Février 2023" },
  { value: "2023-03", label: "Mars 2023" },
  { value: "2023-04", label: "Avril 2023" },
  { value: "2023-05", label: "Mai 2023" },
  { value: "2023-06", label: "Juin 2023" }
];

const employes = [
  { value: "EMP001", label: "Diallo Mamadou" },
  { value: "EMP002", label: "Kone Fatoumata" },
  { value: "EMP003", label: "Traore Oumar" },
  { value: "EMP004", label: "Toure Aminata" },
  { value: "EMP005", label: "Diop Ibrahim" }
];

export default function CumulsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPeriode, setSelectedPeriode] = useState<string | null>("2023-01");
  const [selectedEmploye, setSelectedEmploye] = useState<string | null>(null);
  
  // Filtrage des données
  const filteredCumuls = cumulsData.filter(cumul => {
    const matchesSearch = 
      cumul.employeNom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cumul.rubriqueLabel.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cumul.rubriqueCode.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesPeriode = !selectedPeriode || cumul.periode === selectedPeriode;
    const matchesEmploye = !selectedEmploye || cumul.employeId === selectedEmploye;
    
    return matchesSearch && matchesPeriode && matchesEmploye;
  });

  // Calcul des totaux
  const totalGains = filteredCumuls
    .filter(cumul => cumul.montant > 0)
    .reduce((sum, cumul) => sum + cumul.montant, 0);
  
  const totalRetenues = filteredCumuls
    .filter(cumul => cumul.montant < 0)
    .reduce((sum, cumul) => sum + Math.abs(cumul.montant), 0);
  
  const netAPayer = filteredCumuls
    .find(cumul => cumul.rubriqueCode === "NET_PAY")?.montant || 0;

  return (
    <div className="flex flex-col space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Cumuls de paie</h1>
          <p className="text-gray-500 mt-1">Consultez les cumuls de paie par période et par employé</p>
        </div>
        <Button className="gap-2">
          <Download className="h-4 w-4" />
          Exporter les données
        </Button>
      </div>

      <div className="flex flex-wrap gap-4">
        <Card className="w-full sm:w-[calc(33%-0.75rem)]">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Total des gains</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">{totalGains.toLocaleString('fr-FR')} F CFA</p>
          </CardContent>
        </Card>
        <Card className="w-full sm:w-[calc(33%-0.75rem)]">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Total des retenues</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-red-600">{totalRetenues.toLocaleString('fr-FR')} F CFA</p>
          </CardContent>
        </Card>
        <Card className="w-full sm:w-[calc(33%-0.75rem)]">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Net à payer</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-blue-600">{netAPayer.toLocaleString('fr-FR')} F CFA</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle>Liste des cumuls</CardTitle>
              <CardDescription>
                {filteredCumuls.length} élément(s) trouvé(s)
              </CardDescription>
            </div>
            <div className="flex flex-wrap gap-2">
              <Select value={selectedPeriode || ""} onValueChange={setSelectedPeriode}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sélectionner une période" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les périodes</SelectItem>
                  {periodes.map(periode => (
                    <SelectItem key={periode.value} value={periode.value}>
                      {periode.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Select value={selectedEmploye || ""} onValueChange={setSelectedEmploye}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Sélectionner un employé" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les employés</SelectItem>
                  {employes.map(employe => (
                    <SelectItem key={employe.value} value={employe.value}>
                      {employe.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <div className="relative w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Rechercher..."
                  className="w-full pl-8"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employé</TableHead>
                <TableHead>Période</TableHead>
                <TableHead>Rubrique</TableHead>
                <TableHead>Code</TableHead>
                <TableHead className="text-right">Montant (F CFA)</TableHead>
                <TableHead>Date de calcul</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCumuls.map((cumul) => (
                <TableRow key={cumul.id}>
                  <TableCell className="font-medium">{cumul.employeNom}</TableCell>
                  <TableCell>{cumul.periodeLabel}</TableCell>
                  <TableCell>{cumul.rubriqueLabel}</TableCell>
                  <TableCell>{cumul.rubriqueCode}</TableCell>
                  <TableCell className="text-right">
                    <span className={cumul.montant >= 0 ? "text-green-600" : "text-red-600"}>
                      {cumul.montant.toLocaleString('fr-FR')} F CFA
                    </span>
                  </TableCell>
                  <TableCell>{format(new Date(cumul.dateCalcul), 'dd/MM/yyyy')}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm" className="gap-1">
                      <FileText className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Bulletin</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
