
import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
} from "@/components/ui/context-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  Eye,
  Edit,
  Download,
  Trash2,
  Copy,
  FileText,
  Group,
  Settings,
  MoreHorizontal,
  CheckSquare,
  Square,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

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
}

interface BulletinsDataTableProps {
  bulletins: PayslipGridItem[];
}

type SortField = keyof PayslipGridItem;
type SortDirection = "asc" | "desc";
type GroupBy = "none" | "statut" | "periode" | "employe";

export function BulletinsDataTable({ bulletins }: BulletinsDataTableProps) {
  const navigate = useNavigate();
  
  // État de sélection
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [selectAll, setSelectAll] = useState(false);
  
  // État de filtrage et tri
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [periodFilter, setPeriodFilter] = useState<string>("all");
  const [sortField, setSortField] = useState<SortField>("employeNom");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  
  // État de regroupement
  const [groupBy, setGroupBy] = useState<GroupBy>("none");
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());
  
  // État des filtres avancés
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [salaryMin, setSalaryMin] = useState("");
  const [salaryMax, setSalaryMax] = useState("");

  // Données filtrées et triées
  const filteredAndSortedData = useMemo(() => {
    let filtered = bulletins.filter(bulletin => {
      const matchesSearch = searchTerm === "" || 
        bulletin.employeNom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bulletin.employePrenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bulletin.employeMatricule.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bulletin.periode.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === "all" || bulletin.statut === statusFilter;
      const matchesPeriod = periodFilter === "all" || bulletin.periode === periodFilter;
      
      const matchesSalary = (!salaryMin || bulletin.netAPayer >= parseFloat(salaryMin)) &&
                           (!salaryMax || bulletin.netAPayer <= parseFloat(salaryMax));

      return matchesSearch && matchesStatus && matchesPeriod && matchesSalary;
    });

    // Tri
    filtered.sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];
      
      let comparison = 0;
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        comparison = aValue.localeCompare(bValue);
      } else if (typeof aValue === 'number' && typeof bValue === 'number') {
        comparison = aValue - bValue;
      }
      
      return sortDirection === "asc" ? comparison : -comparison;
    });

    return filtered;
  }, [bulletins, searchTerm, statusFilter, periodFilter, sortField, sortDirection, salaryMin, salaryMax]);

  // Données groupées
  const groupedData = useMemo(() => {
    if (groupBy === "none") return { none: filteredAndSortedData };
    
    return filteredAndSortedData.reduce((groups, bulletin) => {
      let groupKey = "";
      switch (groupBy) {
        case "statut":
          groupKey = bulletin.statut || "Non défini";
          break;
        case "periode":
          groupKey = bulletin.periode;
          break;
        case "employe":
          groupKey = `${bulletin.employePrenom} ${bulletin.employeNom}`;
          break;
      }
      
      if (!groups[groupKey]) {
        groups[groupKey] = [];
      }
      groups[groupKey].push(bulletin);
      return groups;
    }, {} as Record<string, PayslipGridItem[]>);
  }, [filteredAndSortedData, groupBy]);

  // Périodes uniques pour le filtre
  const availablePeriods = useMemo(() => {
    return Array.from(new Set(bulletins.map(b => b.periode))).sort().reverse();
  }, [bulletins]);

  // Gestion de la sélection
  const handleSelectAll = (checked: boolean) => {
    setSelectAll(checked);
    if (checked) {
      setSelectedRows(new Set(filteredAndSortedData.map(b => b.id)));
    } else {
      setSelectedRows(new Set());
    }
  };

  const handleSelectRow = (id: string, checked: boolean) => {
    const newSelected = new Set(selectedRows);
    if (checked) {
      newSelected.add(id);
    } else {
      newSelected.delete(id);
    }
    setSelectedRows(newSelected);
    setSelectAll(newSelected.size === filteredAndSortedData.length);
  };

  // Gestion du tri
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  // Gestion des groupes
  const toggleGroup = (groupKey: string) => {
    const newExpanded = new Set(expandedGroups);
    if (newExpanded.has(groupKey)) {
      newExpanded.delete(groupKey);
    } else {
      newExpanded.add(groupKey);
    }
    setExpandedGroups(newExpanded);
  };

  // Actions du menu contextuel
  const handleViewBulletin = (bulletinId: string, employeId: string) => {
    navigate(`/bulletins/${bulletinId}?employeId=${employeId}`);
  };

  const handleEditBulletin = (bulletinId: string) => {
    console.log("Éditer bulletin:", bulletinId);
  };

  const handleDeleteBulletin = (bulletinId: string) => {
    console.log("Supprimer bulletin:", bulletinId);
  };

  const handleDownloadBulletin = (bulletinId: string) => {
    console.log("Télécharger bulletin:", bulletinId);
  };

  const handleDuplicateBulletin = (bulletinId: string) => {
    console.log("Dupliquer bulletin:", bulletinId);
  };

  // Actions groupées
  const handleBulkAction = (action: string) => {
    console.log(`Action groupée ${action} sur ${selectedRows.size} bulletins`);
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortDirection === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />;
  };

  const renderTableHeader = () => (
    <TableHeader>
      <TableRow>
        <TableHead className="w-12">
          <Checkbox
            checked={selectAll}
            onCheckedChange={handleSelectAll}
          />
        </TableHead>
        <TableHead 
          className="cursor-pointer hover:bg-gray-50 select-none"
          onClick={() => handleSort("employeNom")}
        >
          <div className="flex items-center gap-2">
            Employé
            <SortIcon field="employeNom" />
          </div>
        </TableHead>
        <TableHead 
          className="cursor-pointer hover:bg-gray-50 select-none"
          onClick={() => handleSort("employeMatricule")}
        >
          <div className="flex items-center gap-2">
            Matricule
            <SortIcon field="employeMatricule" />
          </div>
        </TableHead>
        <TableHead 
          className="cursor-pointer hover:bg-gray-50 select-none"
          onClick={() => handleSort("periode")}
        >
          <div className="flex items-center gap-2">
            Période
            <SortIcon field="periode" />
          </div>
        </TableHead>
        <TableHead 
          className="cursor-pointer hover:bg-gray-50 select-none text-right"
          onClick={() => handleSort("netAPayer")}
        >
          <div className="flex items-center justify-end gap-2">
            Net à payer
            <SortIcon field="netAPayer" />
          </div>
        </TableHead>
        <TableHead>Statut</TableHead>
        <TableHead className="w-12">
          <ContextMenu>
            <ContextMenuTrigger>
              <Button variant="ghost" size="sm">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </ContextMenuTrigger>
            <ContextMenuContent>
              <ContextMenuItem onClick={() => handleBulkAction("export")}>
                <Download className="h-4 w-4 mr-2" />
                Exporter tout
              </ContextMenuItem>
              <ContextMenuItem onClick={() => handleBulkAction("print")}>
                <FileText className="h-4 w-4 mr-2" />
                Imprimer tout
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuSub>
                <ContextMenuSubTrigger>
                  <Group className="h-4 w-4 mr-2" />
                  Grouper par
                </ContextMenuSubTrigger>
                <ContextMenuSubContent>
                  <ContextMenuItem onClick={() => setGroupBy("none")}>
                    Aucun groupement
                  </ContextMenuItem>
                  <ContextMenuItem onClick={() => setGroupBy("statut")}>
                    Par statut
                  </ContextMenuItem>
                  <ContextMenuItem onClick={() => setGroupBy("periode")}>
                    Par période
                  </ContextMenuItem>
                  <ContextMenuItem onClick={() => setGroupBy("employe")}>
                    Par employé
                  </ContextMenuItem>
                </ContextMenuSubContent>
              </ContextMenuSub>
            </ContextMenuContent>
          </ContextMenu>
        </TableHead>
      </TableRow>
    </TableHeader>
  );

  const renderTableRow = (bulletin: PayslipGridItem) => (
    <ContextMenu key={bulletin.id}>
      <ContextMenuTrigger asChild>
        <TableRow className="hover:bg-gray-50">
          <TableCell>
            <Checkbox
              checked={selectedRows.has(bulletin.id)}
              onCheckedChange={(checked) => handleSelectRow(bulletin.id, checked as boolean)}
            />
          </TableCell>
          <TableCell className="font-medium">
            {bulletin.employePrenom} {bulletin.employeNom}
          </TableCell>
          <TableCell>{bulletin.employeMatricule}</TableCell>
          <TableCell>{bulletin.periode}</TableCell>
          <TableCell className="text-right font-medium">
            {bulletin.netAPayer.toLocaleString("fr-FR")} F CFA
          </TableCell>
          <TableCell>
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              {bulletin.statut || "Validé"}
            </Badge>
          </TableCell>
          <TableCell>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleViewBulletin(bulletin.id, bulletin.employeId)}
            >
              <Eye className="h-4 w-4" />
            </Button>
          </TableCell>
        </TableRow>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem onClick={() => handleViewBulletin(bulletin.id, bulletin.employeId)}>
          <Eye className="h-4 w-4 mr-2" />
          Voir
        </ContextMenuItem>
        <ContextMenuItem onClick={() => handleEditBulletin(bulletin.id)}>
          <Edit className="h-4 w-4 mr-2" />
          Modifier
        </ContextMenuItem>
        <ContextMenuItem onClick={() => handleDownloadBulletin(bulletin.id)}>
          <Download className="h-4 w-4 mr-2" />
          Télécharger
        </ContextMenuItem>
        <ContextMenuItem onClick={() => handleDuplicateBulletin(bulletin.id)}>
          <Copy className="h-4 w-4 mr-2" />
          Dupliquer
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem 
          onClick={() => handleDeleteBulletin(bulletin.id)}
          className="text-red-600"
        >
          <Trash2 className="h-4 w-4 mr-2" />
          Supprimer
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );

  const renderGroupedTable = () => {
    return Object.entries(groupedData).map(([groupKey, groupItems]) => (
      <div key={groupKey} className="mb-4">
        {groupBy !== "none" && (
          <div 
            className="flex items-center gap-2 p-2 bg-gray-100 rounded cursor-pointer hover:bg-gray-200"
            onClick={() => toggleGroup(groupKey)}
          >
            {expandedGroups.has(groupKey) ? 
              <ChevronDown className="h-4 w-4" /> : 
              <ChevronUp className="h-4 w-4" />
            }
            <span className="font-medium">{groupKey}</span>
            <Badge variant="secondary">{groupItems.length}</Badge>
          </div>
        )}
        
        {(groupBy === "none" || expandedGroups.has(groupKey)) && (
          <Table>
            {renderTableHeader()}
            <TableBody>
              {groupItems.map(renderTableRow)}
            </TableBody>
          </Table>
        )}
      </div>
    ));
  };

  return (
    <div className="space-y-4">
      {/* Barre d'outils */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <CardTitle>Grille intelligente des bulletins</CardTitle>
            
            {selectedRows.size > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">
                  {selectedRows.size} bulletin{selectedRows.size > 1 ? 's' : ''} sélectionné{selectedRows.size > 1 ? 's' : ''}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleBulkAction("download")}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Télécharger
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleBulkAction("print")}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Imprimer
                </Button>
              </div>
            )}
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Recherche et filtres de base */}
          <div className="flex flex-col md:flex-row gap-4">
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
            
            <Select value={periodFilter} onValueChange={setPeriodFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Toutes les périodes" />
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

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Tous les statuts" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="Validé">Validés</SelectItem>
                <SelectItem value="Brouillon">Brouillons</SelectItem>
              </SelectContent>
            </Select>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Filtres avancés
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="space-y-4">
                  <h4 className="font-medium">Filtres avancés</h4>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Salaire minimum</label>
                    <Input
                      type="number"
                      placeholder="0"
                      value={salaryMin}
                      onChange={(e) => setSalaryMin(e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Salaire maximum</label>
                    <Input
                      type="number"
                      placeholder="999999"
                      value={salaryMax}
                      onChange={(e) => setSalaryMax(e.target.value)}
                    />
                  </div>
                  
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        setSalaryMin("");
                        setSalaryMax("");
                      }}
                    >
                      Réinitialiser
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            <Select value={groupBy} onValueChange={(value) => setGroupBy(value as GroupBy)}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Grouper par" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Aucun groupement</SelectItem>
                <SelectItem value="statut">Par statut</SelectItem>
                <SelectItem value="periode">Par période</SelectItem>
                <SelectItem value="employe">Par employé</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Statistiques */}
          <div className="flex items-center justify-between text-sm text-gray-600 border-t pt-4">
            <span>
              {filteredAndSortedData.length} bulletin{filteredAndSortedData.length > 1 ? 's' : ''} trouvé{filteredAndSortedData.length > 1 ? 's' : ''}
              {filteredAndSortedData.length !== bulletins.length && ` sur ${bulletins.length} au total`}
            </span>
            {filteredAndSortedData.length > 0 && (
              <span>
                Montant total: {filteredAndSortedData.reduce((sum, b) => sum + b.netAPayer, 0).toLocaleString("fr-FR")} F CFA
              </span>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Tableau */}
      <Card>
        <CardContent className="p-0">
          {filteredAndSortedData.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium">Aucun bulletin trouvé</p>
              <p className="text-sm mt-2">
                Essayez de modifier vos critères de recherche ou de créer un nouveau bulletin
              </p>
            </div>
          ) : (
            <div className="max-h-[600px] overflow-auto">
              {renderGroupedTable()}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
