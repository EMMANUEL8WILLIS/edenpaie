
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
  MoreHorizontal,
  Plus,
} from "lucide-react";
import { PlanPaie } from "@/types/supabase";
import { format } from "date-fns";

interface PlansDataTableProps {
  plans: PlanPaie[];
  onEdit: (plan: PlanPaie) => void;
  onDelete: (plan: PlanPaie) => void;
  onDuplicate: (plan: PlanPaie) => void;
}

type SortField = keyof PlanPaie;
type SortDirection = "asc" | "desc";
type GroupBy = "none" | "societe" | "statut" | "date_creation";

export function PlansDataTable({ plans, onEdit, onDelete, onDuplicate }: PlansDataTableProps) {
  // État de sélection
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [selectAll, setSelectAll] = useState(false);
  
  // État de filtrage et tri
  const [searchTerm, setSearchTerm] = useState("");
  const [societeFilter, setSocieteFilter] = useState<string>("all");
  const [sortField, setSortField] = useState<SortField>("c_libelle_plp");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  
  // État de regroupement
  const [groupBy, setGroupBy] = useState<GroupBy>("none");
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());

  // Données filtrées et triées
  const filteredAndSortedData = useMemo(() => {
    let filtered = plans.filter(plan => {
      const matchesSearch = searchTerm === "" || 
        plan.c_libelle_plp?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plan.c_code_plp.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plan.c_code_societe.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesSociete = societeFilter === "all" || plan.c_code_societe === societeFilter;

      return matchesSearch && matchesSociete;
    });

    // Tri
    filtered.sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];
      
      let comparison = 0;
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        comparison = aValue.localeCompare(bValue);
      } else if (typeof aValue === 'boolean' && typeof bValue === 'boolean') {
        comparison = aValue === bValue ? 0 : aValue ? 1 : -1;
      }
      
      return sortDirection === "asc" ? comparison : -comparison;
    });

    return filtered;
  }, [plans, searchTerm, societeFilter, sortField, sortDirection]);

  // Données groupées
  const groupedData = useMemo(() => {
    if (groupBy === "none") return { none: filteredAndSortedData };
    
    return filteredAndSortedData.reduce((groups, plan) => {
      let groupKey = "";
      switch (groupBy) {
        case "societe":
          groupKey = plan.c_code_societe;
          break;
        case "statut":
          groupKey = plan.b_paie_defaut ? "Par défaut" : "Standard";
          break;
        case "date_creation":
          groupKey = plan.d_creation_plp ? format(new Date(plan.d_creation_plp), 'yyyy-MM') : "Non défini";
          break;
      }
      
      if (!groups[groupKey]) {
        groups[groupKey] = [];
      }
      groups[groupKey].push(plan);
      return groups;
    }, {} as Record<string, PlanPaie[]>);
  }, [filteredAndSortedData, groupBy]);

  // Sociétés uniques pour le filtre
  const availableSocietes = useMemo(() => {
    return Array.from(new Set(plans.map(p => p.c_code_societe))).sort();
  }, [plans]);

  // Gestion de la sélection
  const handleSelectAll = (checked: boolean) => {
    setSelectAll(checked);
    if (checked) {
      setSelectedRows(new Set(filteredAndSortedData.map(p => p.c_code_plp)));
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

  // Actions groupées
  const handleBulkAction = (action: string) => {
    console.log(`Action groupée ${action} sur ${selectedRows.size} plans`);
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
          onClick={() => handleSort("c_code_plp")}
        >
          <div className="flex items-center gap-2">
            Code
            <SortIcon field="c_code_plp" />
          </div>
        </TableHead>
        <TableHead 
          className="cursor-pointer hover:bg-gray-50 select-none"
          onClick={() => handleSort("c_libelle_plp")}
        >
          <div className="flex items-center gap-2">
            Libellé
            <SortIcon field="c_libelle_plp" />
          </div>
        </TableHead>
        <TableHead 
          className="cursor-pointer hover:bg-gray-50 select-none"
          onClick={() => handleSort("c_code_societe")}
        >
          <div className="flex items-center gap-2">
            Société
            <SortIcon field="c_code_societe" />
          </div>
        </TableHead>
        <TableHead>Par défaut</TableHead>
        <TableHead 
          className="cursor-pointer hover:bg-gray-50 select-none"
          onClick={() => handleSort("d_creation_plp")}
        >
          <div className="flex items-center gap-2">
            Date création
            <SortIcon field="d_creation_plp" />
          </div>
        </TableHead>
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
                  <ContextMenuItem onClick={() => setGroupBy("societe")}>
                    Par société
                  </ContextMenuItem>
                  <ContextMenuItem onClick={() => setGroupBy("statut")}>
                    Par statut
                  </ContextMenuItem>
                  <ContextMenuItem onClick={() => setGroupBy("date_creation")}>
                    Par date de création
                  </ContextMenuItem>
                </ContextMenuSubContent>
              </ContextMenuSub>
            </ContextMenuContent>
          </ContextMenu>
        </TableHead>
      </TableRow>
    </TableHeader>
  );

  const renderTableRow = (plan: PlanPaie) => (
    <ContextMenu key={plan.c_code_plp}>
      <ContextMenuTrigger asChild>
        <TableRow className="hover:bg-gray-50">
          <TableCell>
            <Checkbox
              checked={selectedRows.has(plan.c_code_plp)}
              onCheckedChange={(checked) => handleSelectRow(plan.c_code_plp, checked as boolean)}
            />
          </TableCell>
          <TableCell className="font-medium">{plan.c_code_plp}</TableCell>
          <TableCell>{plan.c_libelle_plp}</TableCell>
          <TableCell>{plan.c_code_societe}</TableCell>
          <TableCell>
            {plan.b_paie_defaut ? (
              <Badge variant="default">Oui</Badge>
            ) : (
              <Badge variant="outline">Non</Badge>
            )}
          </TableCell>
          <TableCell>
            {plan.d_creation_plp 
              ? format(new Date(plan.d_creation_plp), 'dd/MM/yyyy')
              : "-"
            }
          </TableCell>
          <TableCell>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(plan)}
            >
              <Edit className="h-4 w-4" />
            </Button>
          </TableCell>
        </TableRow>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem onClick={() => onEdit(plan)}>
          <Edit className="h-4 w-4 mr-2" />
          Modifier
        </ContextMenuItem>
        <ContextMenuItem onClick={() => onDuplicate(plan)}>
          <Copy className="h-4 w-4 mr-2" />
          Dupliquer
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem 
          onClick={() => onDelete(plan)}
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
            <CardTitle>Grille intelligente des plans de paie</CardTitle>
            
            {selectedRows.size > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">
                  {selectedRows.size} plan{selectedRows.size > 1 ? 's' : ''} sélectionné{selectedRows.size > 1 ? 's' : ''}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleBulkAction("export")}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Exporter
                </Button>
              </div>
            )}
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Recherche et filtres */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Rechercher par code, libellé ou société..."
                  className="pl-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <Select value={societeFilter} onValueChange={setSocieteFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Toutes les sociétés" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les sociétés</SelectItem>
                {availableSocietes.map(societe => (
                  <SelectItem key={societe} value={societe}>
                    {societe}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={groupBy} onValueChange={(value) => setGroupBy(value as GroupBy)}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Grouper par" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Aucun groupement</SelectItem>
                <SelectItem value="societe">Par société</SelectItem>
                <SelectItem value="statut">Par statut</SelectItem>
                <SelectItem value="date_creation">Par date de création</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Statistiques */}
          <div className="flex items-center justify-between text-sm text-gray-600 border-t pt-4">
            <span>
              {filteredAndSortedData.length} plan{filteredAndSortedData.length > 1 ? 's' : ''} trouvé{filteredAndSortedData.length > 1 ? 's' : ''}
              {filteredAndSortedData.length !== plans.length && ` sur ${plans.length} au total`}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Tableau */}
      <Card>
        <CardContent className="p-0">
          {filteredAndSortedData.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium">Aucun plan trouvé</p>
              <p className="text-sm mt-2">
                Essayez de modifier vos critères de recherche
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
