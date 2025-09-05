import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Calendar, Filter, FileText, Eye, Download, Clock, CalendarDays } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

interface PayslipGridItem {
  id: string;
  employeId: string;
  employeNom: string;
  employePrenom: string;
  employeMatricule: string;
  periode: string;
  netAPayer: number;
  dateCreation?: string;
  datePaiement?: string;
  statut?: string;
  joursTravailles?: number;
  joursAbsence?: number;
  heuresSupplementaires?: number;
}

interface BulletinsSmartGridProps {
  bulletins: PayslipGridItem[];
}

export function BulletinsSmartGrid({ bulletins }: BulletinsSmartGridProps) {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPeriod, setSelectedPeriod] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Filtrer les bulletins
  const filteredBulletins = useMemo(() => {
    return bulletins.filter(bulletin => {
      const matchesSearch = searchTerm === "" || 
        bulletin.employeNom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bulletin.employePrenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bulletin.employeMatricule.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bulletin.periode.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesPeriod = selectedPeriod === "all" || bulletin.periode === selectedPeriod;
      const matchesStatus = selectedStatus === "all" || bulletin.statut === selectedStatus;

      return matchesSearch && matchesPeriod && matchesStatus;
    });
  }, [bulletins, searchTerm, selectedPeriod, selectedStatus]);

  // Extraire les périodes uniques pour le filtre
  const availablePeriods = useMemo(() => {
    const periods = Array.from(new Set(bulletins.map(b => b.periode)));
    return periods.sort().reverse();
  }, [bulletins]);

  const handleViewBulletin = (bulletinId: string, employeId: string) => {
    navigate(`/bulletins/${bulletinId}?employeId=${employeId}`);
  };

  const renderGridView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {filteredBulletins.map((bulletin) => (
        <Card key={bulletin.id} className="hover:shadow-lg transition-shadow cursor-pointer group">
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <FileText className="h-8 w-8 text-blue-600" />
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 text-xs">
                  Validé
                </Badge>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleViewBulletin(bulletin.id, bulletin.employeId)}
                className="opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Eye className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold text-sm line-clamp-1">
                {bulletin.employePrenom} {bulletin.employeNom}
              </h3>
              <p className="text-xs text-gray-500">
                Matricule: {bulletin.employeMatricule}
              </p>
              <p className="text-sm font-medium text-blue-600">
                {bulletin.periode}
              </p>
              
              {/* Nouvelles informations ajoutées */}
              <div className="space-y-1 pt-2 border-t border-gray-100">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1">
                    <CalendarDays className="h-3 w-3 text-green-600" />
                    <span className="text-gray-600">Jours travaillés:</span>
                  </div>
                  <span className="font-medium">{bulletin.joursTravailles || 22}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1">
                    <CalendarDays className="h-3 w-3 text-red-600" />
                    <span className="text-gray-600">Jours absence:</span>
                  </div>
                  <span className="font-medium">{bulletin.joursAbsence || 0}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3 text-orange-600" />
                    <span className="text-gray-600">Heures SUP:</span>
                  </div>
                  <span className="font-medium">{bulletin.heuresSupplementaires || 0}h</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center pt-2 border-t">
                <span className="text-xs text-gray-500">Net à payer</span>
                <span className="font-semibold text-sm">
                  {bulletin.netAPayer.toLocaleString("fr-FR")} F CFA
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const renderListView = () => (
    <div className="space-y-2">
      {filteredBulletins.map((bulletin) => (
        <Card key={bulletin.id} className="hover:bg-gray-50 transition-colors">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <FileText className="h-6 w-6 text-blue-600" />
                <div className="grid grid-cols-1 md:grid-cols-6 gap-4 flex-1">
                  <div>
                    <p className="font-medium text-sm">
                      {bulletin.employePrenom} {bulletin.employeNom}
                    </p>
                    <p className="text-xs text-gray-500">
                      {bulletin.employeMatricule}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-blue-600">
                      {bulletin.periode}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Jrs travail: <span className="font-medium">{bulletin.joursTravailles || 22}</span></p>
                    <p className="text-xs text-gray-600">Jrs absence: <span className="font-medium">{bulletin.joursAbsence || 0}</span></p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Hrs SUP: <span className="font-medium">{bulletin.heuresSupplementaires || 0}h</span></p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold">
                      {bulletin.netAPayer.toLocaleString("fr-FR")} F CFA
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 text-xs">
                      Validé
                    </Badge>
                  </div>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleViewBulletin(bulletin.id, bulletin.employeId)}
              >
                <Eye className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Barre de recherche et filtres */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Rechercher par employé, matricule ou période..."
                  className="pl-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-2">
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-full sm:w-48">
                  <div className="flex items-center">
                    <Calendar className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Toutes les périodes" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les périodes</SelectItem>
                  {availablePeriods.map(period => (
                    <SelectItem key={period} value={period}>
                      {period}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-full sm:w-48">
                  <div className="flex items-center">
                    <Filter className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Tous les statuts" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les statuts</SelectItem>
                  <SelectItem value="Validé">Validés</SelectItem>
                  <SelectItem value="Brouillon">Brouillons</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex border rounded-md">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="rounded-r-none border-r"
                >
                  Grille
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="rounded-l-none"
                >
                  Liste
                </Button>
              </div>
            </div>
          </div>

          {/* Statistiques */}
          <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
            <span>
              {filteredBulletins.length} bulletin{filteredBulletins.length > 1 ? 's' : ''} trouvé{filteredBulletins.length > 1 ? 's' : ''}
              {filteredBulletins.length !== bulletins.length && ` sur ${bulletins.length} au total`}
            </span>
            {filteredBulletins.length > 0 && (
              <span>
                Montant total: {filteredBulletins.reduce((sum, b) => sum + b.netAPayer, 0).toLocaleString("fr-FR")} F CFA
              </span>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Contenu de la grille */}
      {filteredBulletins.length === 0 ? (
        <Card>
          <CardContent className="p-8">
            <div className="text-center text-gray-500">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium">Aucun bulletin trouvé</p>
              <p className="text-sm mt-2">
                Essayez de modifier vos critères de recherche ou de créer un nouveau bulletin
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          {viewMode === "grid" ? renderGridView() : renderListView()}
        </>
      )}
    </div>
  );
}
