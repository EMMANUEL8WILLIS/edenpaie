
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
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, FileText, PlusCircle, Search } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { useState } from "react";

// Sample data for congés
const congesData = [
  {
    id: "CON001",
    employeId: "EMP001",
    employeNom: "Diallo Mamadou",
    dateDebut: "2023-07-15",
    dateFin: "2023-07-22",
    duree: 8,
    type: "Congés payés",
    statut: "Approuvé",
    dateApprobation: "2023-06-30"
  },
  {
    id: "CON002",
    employeId: "EMP002",
    employeNom: "Kone Fatoumata",
    dateDebut: "2023-08-01",
    dateFin: "2023-08-14",
    duree: 14,
    type: "Congés payés",
    statut: "Approuvé",
    dateApprobation: "2023-07-15"
  },
  {
    id: "CON003",
    employeId: "EMP001",
    employeNom: "Diallo Mamadou",
    dateDebut: "2023-10-05",
    dateFin: "2023-10-06",
    duree: 2,
    type: "Congé maladie",
    statut: "Approuvé",
    dateApprobation: "2023-10-05"
  },
  {
    id: "CON004",
    employeId: "EMP003",
    employeNom: "Traore Oumar",
    dateDebut: "2023-12-20",
    dateFin: "2023-12-31",
    duree: 12,
    type: "Congés payés",
    statut: "En attente",
    dateApprobation: null
  },
  {
    id: "CON005",
    employeId: "EMP004",
    employeNom: "Toure Aminata",
    dateDebut: "2024-02-10",
    dateFin: "2024-02-17",
    duree: 8,
    type: "Congés sans solde",
    statut: "Refusé",
    dateApprobation: "2024-01-25"
  }
];

const statusColors = {
  "Approuvé": "bg-green-100 text-green-800",
  "En attente": "bg-yellow-100 text-yellow-800",
  "Refusé": "bg-red-100 text-red-800"
};

const typeConges = [
  { value: "tous", label: "Tous les types" },
  { value: "payes", label: "Congés payés" },
  { value: "maladie", label: "Congé maladie" },
  { value: "sans-solde", label: "Congés sans solde" },
  { value: "special", label: "Congé spécial" }
];

const statutConges = [
  { value: "tous", label: "Tous les statuts" },
  { value: "approuve", label: "Approuvé" },
  { value: "attente", label: "En attente" },
  { value: "refuse", label: "Refusé" }
];

export default function CongesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<string | null>("tous");
  const [selectedStatut, setSelectedStatut] = useState<string | null>("tous");
  
  // Filtrage des données
  const filteredConges = congesData.filter(conge => {
    const matchesSearch = 
      conge.employeNom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conge.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = selectedType === "tous" || 
      (selectedType === "payes" && conge.type === "Congés payés") ||
      (selectedType === "maladie" && conge.type === "Congé maladie") ||
      (selectedType === "sans-solde" && conge.type === "Congés sans solde") ||
      (selectedType === "special" && conge.type === "Congé spécial");
    
    const matchesStatut = selectedStatut === "tous" || 
      (selectedStatut === "approuve" && conge.statut === "Approuvé") ||
      (selectedStatut === "attente" && conge.statut === "En attente") ||
      (selectedStatut === "refuse" && conge.statut === "Refusé");
    
    return matchesSearch && matchesType && matchesStatut;
  });

  return (
    <div className="flex flex-col space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestion des congés</h1>
          <p className="text-gray-500 mt-1">Suivez et gérez les demandes de congés de vos employés</p>
        </div>
        <Button className="gap-2">
          <PlusCircle className="h-4 w-4" />
          Nouvelle demande
        </Button>
      </div>

      <div className="flex flex-wrap gap-4">
        <Card className="w-full sm:w-[calc(33%-0.75rem)]">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Congés en attente</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-yellow-600">
              {congesData.filter(c => c.statut === "En attente").length}
            </p>
          </CardContent>
        </Card>
        <Card className="w-full sm:w-[calc(33%-0.75rem)]">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Congés approuvés</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">
              {congesData.filter(c => c.statut === "Approuvé").length}
            </p>
          </CardContent>
        </Card>
        <Card className="w-full sm:w-[calc(33%-0.75rem)]">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Jours pris cette année</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-blue-600">
              {congesData
                .filter(c => c.statut === "Approuvé" && c.dateDebut.startsWith("2023"))
                .reduce((sum, c) => sum + c.duree, 0)} jours
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle>Liste des demandes de congés</CardTitle>
              <CardDescription>
                {filteredConges.length} demande(s) trouvée(s)
              </CardDescription>
            </div>
            <div className="flex flex-wrap gap-2">
              <Select value={selectedType || "tous"} onValueChange={setSelectedType}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Type de congé" />
                </SelectTrigger>
                <SelectContent>
                  {typeConges.map(type => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Select value={selectedStatut || "tous"} onValueChange={setSelectedStatut}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Statut" />
                </SelectTrigger>
                <SelectContent>
                  {statutConges.map(statut => (
                    <SelectItem key={statut.value} value={statut.value}>
                      {statut.label}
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
                <TableHead>Type</TableHead>
                <TableHead>Période</TableHead>
                <TableHead>Durée</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Date d'approbation</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredConges.map((conge) => (
                <TableRow key={conge.id}>
                  <TableCell className="font-medium">{conge.employeNom}</TableCell>
                  <TableCell>{conge.type}</TableCell>
                  <TableCell>
                    {format(new Date(conge.dateDebut), 'dd/MM/yyyy', { locale: fr })} - {format(new Date(conge.dateFin), 'dd/MM/yyyy', { locale: fr })}
                  </TableCell>
                  <TableCell>{conge.duree} jours</TableCell>
                  <TableCell>
                    <Badge 
                      className={statusColors[conge.statut] || "bg-gray-100 text-gray-800"}
                    >
                      {conge.statut}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {conge.dateApprobation 
                      ? format(new Date(conge.dateApprobation), 'dd/MM/yyyy', { locale: fr })
                      : "-"}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm" className="gap-1">
                      <FileText className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Détails</span>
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
