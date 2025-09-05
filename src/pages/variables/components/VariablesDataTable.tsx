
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
import { Variable } from "@/types/supabase";

interface VariablesDataTableProps {
  variables: Variable[];
  onEdit: (variable: Variable) => void;
  onDelete: (id: string) => void;
  onDuplicate: (variable: Variable) => void;
}

type SortField = keyof Variable;
type SortDirection = "asc" | "desc";
type GroupBy = "none" | "type" | "source" | "nature";

export function VariablesDataTable({ variables, onEdit, onDelete, onDuplicate }: VariablesDataTableProps) {
  // État de sélection
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [selectAll, setSelectAll] = useState(false);
  
  // État de filtrage et tri
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [sourceFilter, setSourceFilter] = useState<string>("all");
  const [sortField, setSortField] = useState<SortField>("libelle");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  
  // État de regroupement
  const [groupBy, setGroupBy] = useState<GroupBy>("none");
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());

  // Données filtrées et triées
  const filteredAndSortedData = useMemo(() => {
    let filtered = variables.filter(variable => {
      const matchesSearch = searchTerm === "" || 
        variable.libelle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        variable.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        variable.description?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType = typeFilter === "all" || variable.type === typeFilter;
      const matchesSource = sourceFilter === "all" || variable.source === sourceFilter;

      return matchesSearch && matchesType && matchesSource;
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
  }, [variables, searchTerm, typeFilter, sourceFilter, sortField, sortDirection]);

  // Données groupées
  const groupedData = useMemo(() => {
    if (groupBy === "none") return { none: filteredAndSortedData };
    
    return filteredAndSortedData.reduce((groups, variable) => {
      let groupKey = "";
      switch (groupBy) {
        case "type":
          groupKey = variable.type || "Non défini";
          break;
        case "source":
          groupKey = variable.source || "Non défini";
          break;
        case "nature":
          groupKey = variable.c_nature || "Non défini";
          break;
      }
      
      if (!groups[groupKey]) {
        groups[groupKey] = [];
      }
      groups[groupKey].push(variable);
      return groups;
    }, {} as Record<string, Variable[]>);
  }, [filteredAndSortedData, groupBy]);

  // Types et sources uniques pour les filtres
  const availableTypes = useMemo(() => {
    return Array.from(new Set(variables.map(v => v.type).filter(Boolean))).sort();
  }, [variables]);

  const availableSources = useMemo(() => {
    return Array.from(new Set(variables.map(v => v.source).filter(Boolean))).sort();
  }, [variables]);

  // Gestion de la sélection
  const handleSelectAll = (checked: boolean) => {
    setSelectAll(checked);
    if (checked) {
      setSelectedRows(new Set(filteredAndSortedData.map(v => v.id)));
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
    console.log(`Action groupée ${action} sur ${selectedRows.size} variables`);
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
          onClick={() => handleSort("source")}
        >
          <div className="flex items-center gap-2">
            Source
            <SortIcon field="source" />
          </div>
        </TableHead>
        <TableHead>Devise</TableHead>
        <TableHead>Description</TableHead>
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
                  <ContextMenuItem onClick={() => setGroupBy("source")}>
                    Par source
                  </ContextMenuItem>
                  <ContextMenuItem onClick={() => setGroupBy("nature")}>
                    Par nature
                  </ContextMenuItem>
                </ContextMenuSubContent>
              </ContextMenuSub>
            </ContextMenuContent>
          </ContextMenu>
        </TableHead>
      </TableRow>
    </TableHeader>
  );

  const renderTableRow = (variable: Variable) => (
    <ContextMenu key={variable.id}>
      <ContextMenuTrigger asChild>
        <TableRow className="hover:bg-gray-50">
          <TableCell>
            <Checkbox
              checked={selectedRows.has(variable.id)}
              onCheckedChange={(checked) => handleSelectRow(variable.id, checked as boolean)}
            />
          </TableCell>
          <TableCell className="font-medium">{variable.code}</TableCell>
          <TableCell>{variable.libelle}</TableCell>
          <TableCell>
            {variable.type && (
              <Badge variant="outline">{variable.type}</Badge>
            )}
          </TableCell>
          <TableCell>
            {variable.source && (
              <Badge variant="secondary">{variable.source}</Badge>
            )}
          </TableCell>
          <TableCell>{variable.devise}</TableCell>
          <TableCell className="max-w-xs truncate">
            {variable.description}
          </TableCell>
          <TableCell>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(variable)}
            >
              <Edit className="h-4 w-4" />
            </Button>
          </TableCell>
        </TableRow>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem onClick={() => onEdit(variable)}>
          <Edit className="h-4 w-4 mr-2" />
          Modifier
        </ContextMenuItem>
        <ContextMenuItem onClick={() => onDuplicate(variable)}>
          <Copy className="h-4 w-4 mr-2" />
          Dupliquer
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem 
          onClick={() => onDelete(variable.id)}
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
            <CardTitle>Grille intelligente des variables</CardTitle>
            
            {selectedRows.size > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">
                  {selectedRows.size} variable{selectedRows.size > 1 ? 's' : ''} sélectionnée{selectedRows.size > 1 ? 's' : ''}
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
                  placeholder="Rechercher par code, libellé ou description..."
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

            <Select value={sourceFilter} onValueChange={setSourceFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Toutes les sources" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les sources</SelectItem>
                {availableSources.map(source => (
                  <SelectItem key={source} value={source}>
                    {source}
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
                <SelectItem value="source">Par source</SelectItem>
                <SelectItem value="nature">Par nature</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Statistiques */}
          <div className="flex items-center justify-between text-sm text-gray-600 border-t pt-4">
            <span>
              {filteredAndSortedData.length} variable{filteredAndSortedData.length > 1 ? 's' : ''} trouvée{filteredAndSortedData.length > 1 ? 's' : ''}
              {filteredAndSortedData.length !== variables.length && ` sur ${variables.length} au total`}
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
              <p className="text-lg font-medium">Aucune variable trouvée</p>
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
