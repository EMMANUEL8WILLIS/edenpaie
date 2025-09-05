
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, Download, Filter, Search, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

// Données de démonstration pour le journal de paie
const journalPaieData = [
  {
    id: "JP001",
    numeroPiece: "PAI2025-045",
    datePiece: "2025-02-25",
    libelleOperation: "Paie Février 2025",
    nombreSalaries: 10,
    totalBrut: 3850000,
    totalCharges: 577500,
    totalNet: 3272500,
    statut: "Validé",
    comptes: [
      { numero: "641000", libelle: "Rémunération du personnel", debit: 3272500, credit: 0 },
      { numero: "645000", libelle: "Charges sociales", debit: 577500, credit: 0 },
      { numero: "421000", libelle: "Personnel - Rémunérations dues", debit: 0, credit: 3272500 },
      { numero: "431000", libelle: "Sécurité sociale", debit: 0, credit: 577500 }
    ]
  },
  {
    id: "JP002",
    numeroPiece: "PAI2025-046",
    datePiece: "2025-02-27",
    libelleOperation: "Paiement des salaires Février 2025",
    nombreSalaries: 10,
    totalBrut: 0,
    totalCharges: 0,
    totalNet: 3272500,
    statut: "Validé",
    comptes: [
      { numero: "421000", libelle: "Personnel - Rémunérations dues", debit: 3272500, credit: 0 },
      { numero: "512000", libelle: "Banque", debit: 0, credit: 3272500 }
    ]
  },
  {
    id: "JP003",
    numeroPiece: "PAI2025-047",
    datePiece: "2025-03-02",
    libelleOperation: "Paiement des charges sociales Février 2025",
    nombreSalaries: 0,
    totalBrut: 0,
    totalCharges: 577500,
    totalNet: 0,
    statut: "Validé",
    comptes: [
      { numero: "431000", libelle: "Sécurité sociale", debit: 577500, credit: 0 },
      { numero: "512000", libelle: "Banque", debit: 0, credit: 577500 }
    ]
  },
  {
    id: "JP004",
    numeroPiece: "PAI2025-051",
    datePiece: "2025-03-25",
    libelleOperation: "Paie Mars 2025",
    nombreSalaries: 10,
    totalBrut: 3850000,
    totalCharges: 577500,
    totalNet: 3272500,
    statut: "En attente",
    comptes: [
      { numero: "641000", libelle: "Rémunération du personnel", debit: 3272500, credit: 0 },
      { numero: "645000", libelle: "Charges sociales", debit: 577500, credit: 0 },
      { numero: "421000", libelle: "Personnel - Rémunérations dues", debit: 0, credit: 3272500 },
      { numero: "431000", libelle: "Sécurité sociale", debit: 0, credit: 577500 }
    ]
  }
];

// Périodes disponibles
const periodes = [
  { value: "2025-03", label: "Mars 2025" },
  { value: "2025-02", label: "Février 2025" },
  { value: "2025-01", label: "Janvier 2025" },
  { value: "2024-12", label: "Décembre 2024" }
];

export default function JournalPaiePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPeriode, setSelectedPeriode] = useState<string | null>(null);
  const [selectedStatut, setSelectedStatut] = useState<string | null>(null);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  
  // Filtrer les données selon les critères
  const filteredData = journalPaieData.filter(item => {
    const matchesSearch = 
      item.numeroPiece.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.libelleOperation.toLowerCase().includes(searchTerm.toLowerCase());
    
    const datePiece = new Date(item.datePiece);
    const matchesPeriode = !selectedPeriode || 
      (datePiece.getFullYear() + '-' + String(datePiece.getMonth() + 1).padStart(2, '0')) === selectedPeriode;
    
    const matchesStatut = !selectedStatut || item.statut === selectedStatut;
    
    return matchesSearch && matchesPeriode && matchesStatut;
  });

  // Fonction pour basculer l'expansion d'une ligne
  const toggleRowExpansion = (id: string) => {
    if (expandedRow === id) {
      setExpandedRow(null);
    } else {
      setExpandedRow(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Journal de Paie</h1>
          <p className="text-gray-500 mt-1">Consultez les opérations comptables liées à la paie</p>
        </div>
        <Button className="flex items-center gap-2">
          <Download className="h-4 w-4" />
          Exporter
        </Button>
      </div>

      <div className="flex flex-wrap gap-4">
        <Card className="w-full sm:w-[calc(33%-0.75rem)]">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Total des salaires bruts</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {filteredData.reduce((sum, item) => sum + item.totalBrut, 0).toLocaleString('fr-FR')} F CFA
            </p>
          </CardContent>
        </Card>
        <Card className="w-full sm:w-[calc(33%-0.75rem)]">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Total des charges sociales</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {filteredData.reduce((sum, item) => sum + item.totalCharges, 0).toLocaleString('fr-FR')} F CFA
            </p>
          </CardContent>
        </Card>
        <Card className="w-full sm:w-[calc(33%-0.75rem)]">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Total des salaires nets</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {filteredData.reduce((sum, item) => sum + item.totalNet, 0).toLocaleString('fr-FR')} F CFA
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                <Input
                  placeholder="Rechercher par numéro de pièce ou libellé..."
                  className="pl-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="w-full sm:w-48">
                <Select value={selectedPeriode || undefined} onValueChange={setSelectedPeriode}>
                  <SelectTrigger>
                    <div className="flex items-center">
                      <Calendar className="mr-2 h-4 w-4" />
                      <SelectValue placeholder="Période" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="toutes_periodes">Toutes les périodes</SelectItem>
                    {periodes.map(periode => (
                      <SelectItem key={periode.value} value={periode.value}>
                        {periode.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="w-full sm:w-48">
                <Select value={selectedStatut || undefined} onValueChange={setSelectedStatut}>
                  <SelectTrigger>
                    <div className="flex items-center">
                      <Filter className="mr-2 h-4 w-4" />
                      <SelectValue placeholder="Statut" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tous_statuts">Tous les statuts</SelectItem>
                    <SelectItem value="Validé">Validé</SelectItem>
                    <SelectItem value="En attente">En attente</SelectItem>
                    <SelectItem value="Brouillon">Brouillon</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Pièce</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Libellé</TableHead>
                <TableHead>Nombre de salariés</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="text-right">Montant</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-6">
                    Aucune écriture trouvée
                  </TableCell>
                </TableRow>
              ) : (
                filteredData.map((ecriture) => (
                  <>
                    <TableRow 
                      key={ecriture.id}
                      className={`cursor-pointer hover:bg-gray-50 ${expandedRow === ecriture.id ? 'bg-gray-50' : ''}`}
                      onClick={() => toggleRowExpansion(ecriture.id)}
                    >
                      <TableCell className="font-medium">{ecriture.numeroPiece}</TableCell>
                      <TableCell>{format(new Date(ecriture.datePiece), 'dd/MM/yyyy')}</TableCell>
                      <TableCell>{ecriture.libelleOperation}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-2 text-gray-500" />
                          {ecriture.nombreSalaries}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant={ecriture.statut === "Validé" ? "default" : "outline"}
                          className={ecriture.statut === "Validé" ? "bg-green-100 text-green-800 hover:bg-green-100" : ""}
                        >
                          {ecriture.statut}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {(ecriture.totalBrut || ecriture.totalNet).toLocaleString('fr-FR')} F CFA
                      </TableCell>
                      <TableCell className="text-center">
                        <Button variant="ghost" size="sm">
                          {expandedRow === ecriture.id ? "Masquer" : "Détails"}
                        </Button>
                      </TableCell>
                    </TableRow>
                    
                    {/* Ligne de détails étendue */}
                    {expandedRow === ecriture.id && (
                      <TableRow className="bg-gray-50">
                        <TableCell colSpan={7} className="p-0">
                          <div className="p-4">
                            <h4 className="font-medium mb-2">Détail des écritures comptables</h4>
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>N° Compte</TableHead>
                                  <TableHead>Libellé</TableHead>
                                  <TableHead className="text-right">Débit</TableHead>
                                  <TableHead className="text-right">Crédit</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {ecriture.comptes.map((compte, index) => (
                                  <TableRow key={`${ecriture.id}-${index}`}>
                                    <TableCell className="font-mono">{compte.numero}</TableCell>
                                    <TableCell>{compte.libelle}</TableCell>
                                    <TableCell className="text-right">
                                      {compte.debit > 0 ? compte.debit.toLocaleString('fr-FR') : '-'}
                                    </TableCell>
                                    <TableCell className="text-right">
                                      {compte.credit > 0 ? compte.credit.toLocaleString('fr-FR') : '-'}
                                    </TableCell>
                                  </TableRow>
                                ))}
                                <TableRow className="font-medium">
                                  <TableCell colSpan={2}>Totaux</TableCell>
                                  <TableCell className="text-right">
                                    {ecriture.comptes.reduce((sum, compte) => sum + compte.debit, 0).toLocaleString('fr-FR')}
                                  </TableCell>
                                  <TableCell className="text-right">
                                    {ecriture.comptes.reduce((sum, compte) => sum + compte.credit, 0).toLocaleString('fr-FR')}
                                  </TableCell>
                                </TableRow>
                              </TableBody>
                            </Table>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
