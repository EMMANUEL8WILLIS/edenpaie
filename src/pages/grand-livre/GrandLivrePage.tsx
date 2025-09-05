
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Download, FileText, Filter, Search, BarChart3 } from "lucide-react";

// Données de démonstration pour le grand livre
const grandLivreData = [
  {
    id: "GL001",
    compte: "411000",
    libelle: "Clients",
    dateEcriture: "2025-02-15",
    piece: "FAC2025-021",
    debit: 250000,
    credit: 0,
    solde: 250000,
    journal: "VEN"
  },
  {
    id: "GL002",
    compte: "707000",
    libelle: "Vente de marchandises",
    dateEcriture: "2025-02-15",
    piece: "FAC2025-021",
    debit: 0,
    credit: 250000,
    solde: -250000,
    journal: "VEN"
  },
  {
    id: "GL003",
    compte: "512000",
    libelle: "Banque",
    dateEcriture: "2025-02-20",
    piece: "BQ2025-008",
    debit: 250000,
    credit: 0,
    solde: 250000,
    journal: "BQ"
  },
  {
    id: "GL004",
    compte: "411000",
    libelle: "Clients",
    dateEcriture: "2025-02-20",
    piece: "BQ2025-008",
    debit: 0,
    credit: 250000,
    solde: 0,
    journal: "BQ"
  },
  {
    id: "GL005",
    compte: "641000",
    libelle: "Rémunération du personnel",
    dateEcriture: "2025-02-25",
    piece: "PAI2025-045",
    debit: 1250000,
    credit: 0,
    solde: 1250000,
    journal: "PAI"
  },
  {
    id: "GL006",
    compte: "645000",
    libelle: "Charges sociales",
    dateEcriture: "2025-02-25",
    piece: "PAI2025-045",
    debit: 187500,
    credit: 0,
    solde: 187500,
    journal: "PAI"
  },
  {
    id: "GL007",
    compte: "512000",
    libelle: "Banque",
    dateEcriture: "2025-02-25",
    piece: "PAI2025-045",
    debit: 0,
    credit: 1437500,
    solde: -1187500,
    journal: "PAI"
  }
];

// Liste des comptes pour le filtre
const comptes = [
  { value: "411000", label: "411000 - Clients" },
  { value: "512000", label: "512000 - Banque" },
  { value: "641000", label: "641000 - Rémunération du personnel" },
  { value: "645000", label: "645000 - Charges sociales" },
  { value: "707000", label: "707000 - Vente de marchandises" }
];

// Liste des journaux pour le filtre
const journaux = [
  { value: "VEN", label: "VEN - Journal des ventes" },
  { value: "ACH", label: "ACH - Journal des achats" },
  { value: "BQ", label: "BQ - Journal de banque" },
  { value: "PAI", label: "PAI - Journal de paie" },
  { value: "OD", label: "OD - Journal des opérations diverses" }
];

export default function GrandLivrePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCompte, setSelectedCompte] = useState<string | null>(null);
  const [selectedJournal, setSelectedJournal] = useState<string | null>(null);
  
  // Filtrer les données selon les critères
  const filteredData = grandLivreData.filter(item => {
    const matchesSearch = 
      item.compte.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.libelle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.piece.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCompte = !selectedCompte || item.compte === selectedCompte;
    const matchesJournal = !selectedJournal || item.journal === selectedJournal;
    
    return matchesSearch && matchesCompte && matchesJournal;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Grand Livre</h1>
          <p className="text-gray-500 mt-1">Consultation des écritures comptables par compte</p>
        </div>
        <Button className="flex items-center gap-2">
          <Download className="h-4 w-4" />
          Exporter
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                <Input
                  placeholder="Rechercher par compte, libellé ou pièce..."
                  className="pl-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="w-full sm:w-48">
                <Select value={selectedCompte || undefined} onValueChange={setSelectedCompte}>
                  <SelectTrigger>
                    <div className="flex items-center">
                      <Filter className="mr-2 h-4 w-4" />
                      <SelectValue placeholder="Compte" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tous_comptes">Tous les comptes</SelectItem>
                    {comptes.map(compte => (
                      <SelectItem key={compte.value} value={compte.value}>
                        {compte.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="w-full sm:w-48">
                <Select value={selectedJournal || undefined} onValueChange={setSelectedJournal}>
                  <SelectTrigger>
                    <div className="flex items-center">
                      <FileText className="mr-2 h-4 w-4" />
                      <SelectValue placeholder="Journal" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tous_journaux">Tous les journaux</SelectItem>
                    {journaux.map(journal => (
                      <SelectItem key={journal.value} value={journal.value}>
                        {journal.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="list">
            <TabsList className="mb-4">
              <TabsTrigger value="list">Liste</TabsTrigger>
              <TabsTrigger value="charts">Graphiques</TabsTrigger>
            </TabsList>
            
            <TabsContent value="list" className="space-y-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Compte</TableHead>
                    <TableHead>Libellé</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Pièce</TableHead>
                    <TableHead>Journal</TableHead>
                    <TableHead className="text-right">Débit</TableHead>
                    <TableHead className="text-right">Crédit</TableHead>
                    <TableHead className="text-right">Solde</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredData.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className="text-center py-6">
                        Aucune écriture trouvée
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredData.map((ecriture) => (
                      <TableRow key={ecriture.id}>
                        <TableCell className="font-mono">{ecriture.compte}</TableCell>
                        <TableCell>{ecriture.libelle}</TableCell>
                        <TableCell>{format(new Date(ecriture.dateEcriture), 'dd/MM/yyyy')}</TableCell>
                        <TableCell>{ecriture.piece}</TableCell>
                        <TableCell className="font-mono">{ecriture.journal}</TableCell>
                        <TableCell className="text-right">
                          {ecriture.debit > 0 ? ecriture.debit.toLocaleString('fr-FR') : '-'}
                        </TableCell>
                        <TableCell className="text-right">
                          {ecriture.credit > 0 ? ecriture.credit.toLocaleString('fr-FR') : '-'}
                        </TableCell>
                        <TableCell className={`text-right ${ecriture.solde < 0 ? 'text-red-600' : 'text-green-600'}`}>
                          {ecriture.solde.toLocaleString('fr-FR')}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
              
              {filteredData.length > 0 && (
                <div className="flex justify-end mt-4 gap-8">
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-500">Total Débit</div>
                    <div className="font-semibold">
                      {filteredData.reduce((sum, item) => sum + item.debit, 0).toLocaleString('fr-FR')} F CFA
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-500">Total Crédit</div>
                    <div className="font-semibold">
                      {filteredData.reduce((sum, item) => sum + item.credit, 0).toLocaleString('fr-FR')} F CFA
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-500">Solde</div>
                    <div className={`font-semibold ${
                      filteredData.reduce((sum, item) => sum + (item.debit - item.credit), 0) < 0 
                        ? 'text-red-600' 
                        : 'text-green-600'
                    }`}>
                      {filteredData.reduce((sum, item) => sum + (item.debit - item.credit), 0).toLocaleString('fr-FR')} F CFA
                    </div>
                  </div>
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="charts">
              <div className="h-80 flex items-center justify-center border rounded-md">
                <div className="text-center">
                  <BarChart3 className="mx-auto h-12 w-12 text-gray-400" />
                  <p className="mt-2 text-gray-500">La visualisation graphique sera disponible prochainement</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
