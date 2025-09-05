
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
} from "lucide-react";
import { Rubrique } from "@/types/supabase";

interface RubriquesDataTableProps {
  rubriques: Rubrique[];
  onEdit: (rubrique: Rubrique) => void;
  onDelete: (id: string) => void;
  onDuplicate: (rubrique: Rubrique) => void;
}

type SortField = keyof Rubrique;
type SortDirection = "asc" | "desc";
type GroupBy = "none" | "type" | "mode_saisie" | "devise";

export function RubriquesDataTable({ rubriques, onEdit, onDelete, onDuplicate }: RubriquesDataTableProps) {
  // État de sélection
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [selectAll, setSelectAll] = useState(false);
  
  // État de filtrage et tri
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [modeFilter, setModeFilter] = useState<string>("all");
  const [sortField, setSortField] = useState<SortField>("libelle");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  
  // État de regroupement
  const [groupBy, setGroupBy] = useState<GroupBy>("none");
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());

  // Données filtrées et triées
  const filteredAndSortedData = useMemo(() => {
    let filtered = rubriques.filter(rubrique => {
      const matchesSearch = searchTerm === "" || 
        rubrique.libelle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rubrique.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rubrique.formule?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType = typeFilter === "all" || rubrique.type === typeFilter;
      const matchesMode = modeFilter === "all" || rubrique.mode_saisie === modeFilter;

      return matchesSearch && matchesType && matchesMode;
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
  }, [rubriques, searchTerm, typeFilter, modeFilter, sortField, sortDirection]);

  // Données groupées
  const groupedData = useMemo(() => {
    if (groupBy === "none") return { none: filteredAndSortedData };
    
    return filteredAndSortedData.reduce((groups, rubrique) => {
      let groupKey = "";
      switch (groupBy) {
        case "type":
          groupKey = rubrique.type || "Non défini";
          break;
        case "mode_saisie":
          groupKey = rubrique.mode_saisie || "Non défini";
          break;
        case "devise":
          groupKey = rubrique.devise || "Non défini";
          break;
      }
      
      if (!groups[groupKey]) {
        groups[groupKey] = [];
      }
      groups[groupKey].push(rubrique);
      return groups;
    }, {} as Record<string, Rubrique[]>);
  }, [filteredAndSortedData, groupBy]);

  // Types et modes uniques pour les filtres
  const availableTypes = useMemo(() => {
    return Array.from(new Set(rubriques.map(r => r.type).filter(Boolean))).sort();
  }, [rubriques]);

  const availableModes = useMemo(() => {
    return Array.from(new Set(rubriques.map(r => r.mode_saisie).filter(Boolean))).sort();
  }, [rubriques]);

  // Gestion de la sélection
  const handleSelectAll = (checked: boolean) => {
    setSelectAll(checked);
    if (checked) {
      setSelectedRows(new Set(filteredAndSortedData.map(r => r.id)));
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
    console.log(`Action groupée ${action} sur ${selectedRows.size} rubriques`);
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
          onClick={() => handleSort("code")}
        >
          <div className="flex items-center gap-2">
            Code
            <SortIcon field="code" />
          </div>
        </TableHead>
        <TableHead 
          className="cursor-pointer hover:bg-gray-50 select-none"
          onClick={() => handleSort("libelle")}
        >
          <div className="flex items-center gap-2">
            Libellé
            <SortIcon field="libelle" />
          </div>
        </TableHead>
        <TableHead 
          className="cursor-pointer hover:bg-gray-50 select-none"
          onClick={() => handleSort("type")}
        >
          <div className="flex items-center gap-2">
            Type
            <SortIcon field="type" />
          </div>
        </TableHead>
        <TableHead 
          className="cursor-pointer hover:bg-gray-50 select-none"
          onClick={() => handleSort("mode_saisie")}
        >
          <div className="flex items-center gap-2">
            Mode saisie
            <SortIcon field="mode_saisie" />
          </div>
        </TableHead>
        <TableHead>Imposable</TableHead>
        <TableHead>Cotisable</TableHead>
        <TableHead>Devise</TableHead>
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
                  <ContextMenuItem onClick={() => setGroupBy("type")}>
                    Par type
                  </ContextMenuItem>
                  <ContextMenuItem onClick={() => setGroupBy("mode_saisie")}>
                    Par mode de saisie
                  </ContextMenuItem>
                  <ContextMenuItem onClick={() => setGroupBy("devise")}>
                    Par devise
                  </ContextMenuItem>
                </ContextMenuSubContent>
              </ContextMenuSub>
            </ContextMenuContent>
          </ContextMenu>
        </TableHead>
      </TableRow>
    </TableHeader>
  );

  const renderTableRow = (rubrique: Rubrique) => (
    <ContextMenu key={rubrique.id}>
      <ContextMenuTrigger asChild>
        <TableRow className="hover:bg-gray-50">
          <TableCell>
            <Checkbox
              checked={selectedRows.has(rubrique.id)}
              onCheckedChange={(checked) => handleSelectRow(rubrique.id, checked as boolean)}
            />
          </TableCell>
          <TableCell className="font-medium">{rubrique.code}</TableCell>
          <TableCell>{rubrique.libelle}</TableCell>
          <TableCell>
            {rubrique.type && (
              <Badge variant="outline">{rubrique.type}</Badge>
            )}
          </TableCell>
          <TableCell>
            {rubrique.mode_saisie && (
              <Badge variant="secondary">{rubrique.mode_saisie}</Badge>
            )}
          </TableCell>
          <TableCell>
            {rubrique.imposable ? (
              <Badge variant="default">Oui</Badge>
            ) : (
              <Badge variant="outline">Non</Badge>
            )}
          </TableCell>
          <TableCell>
            {rubrique.cotisable ? (
              <Badge variant="default">Oui</Badge>
            ) : (
              <Badge variant="outline">Non</Badge>
            )}
          </TableCell>
          <TableCell>{rubrique.devise}</TableCell>
          <TableCell>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(rubrique)}
            >
              <Edit className="h-4 w-4" />
            </Button>
          </TableCell>
        </TableRow>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem onClick={() => onEdit(rubrique)}>
          <Edit className="h-4 w-4 mr-2" />
          Modifier
        </ContextMenuItem>
        <ContextMenuItem onClick={() => onDuplicate(rubrique)}>
          <Copy className="h-4 w-4 mr-2" />
          Dupliquer
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem 
          onClick={() => onDelete(rubrique.id)}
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
            <CardTitle>Grille intelligente des rubriques</CardTitle>
            
            {selectedRows.size > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">
                  {selectedRows.size} rubrique{selectedRows.size > 1 ? 's' : ''} sélectionnée{selectedRows.size > 1 ? 's' : ''}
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
                  placeholder="Rechercher par code, libellé ou formule..."
                  className="pl-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Tous les types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les types</SelectItem>
                {availableTypes.map(type => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={modeFilter} onValueChange={setModeFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Tous les modes" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les modes</SelectItem>
                {availableModes.map(mode => (
                  <SelectItem key={mode} value={mode}>
                    {mode}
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
                <SelectItem value="type">Par type</SelectItem>
                <SelectItem value="mode_saisie">Par mode de saisie</SelectItem>
                <SelectItem value="devise">Par devise</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Statistiques */}
          <div className="flex items-center justify-between text-sm text-gray-600 border-t pt-4">
            <span>
              {filteredAndSortedData.length} rubrique{filteredAndSortedData.length > 1 ? 's' : ''} trouvée{filteredAndSortedData.length > 1 ? 's' : ''}
              {filteredAndSortedData.length !== rubriques.length && ` sur ${rubriques.length} au total`}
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
              <p className="text-lg font-medium">Aucune rubrique trouvée</p>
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
