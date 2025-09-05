
import React, { useState, useMemo } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger } from "@/components/ui/context-menu";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Checkbox } from "@/components/ui/checkbox";
import { Search, Filter, SortAsc, SortDesc, MoreHorizontal, Eye, Edit, Trash2, Copy, FileText, Settings, Grid3X3, Users, TrendingUp } from "lucide-react";
import { Employee } from "../../types";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { useToast } from "@/hooks/use-toast";

interface EmployeeSmartGridProps {
  employees: Employee[];
  onViewEmployee: (matricule: string) => void;
  onEditEmployee: (matricule: string) => void;
  onDeleteEmployee: (matricule: string) => void;
}

type SortConfig = {
  key: keyof Employee;
  direction: 'asc' | 'desc';
} | null;

type GroupBy = 'none' | 'categorie' | 'departement' | 'emploi' | 'status';

export function EmployeeSmartGrid({ 
  employees, 
  onViewEmployee, 
  onEditEmployee, 
  onDeleteEmployee 
}: EmployeeSmartGridProps) {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<SortConfig>(null);
  const [filters, setFilters] = useState({
    categorie: 'all',
    departement: 'all',
    status: 'all'
  });
  const [groupBy, setGroupBy] = useState<GroupBy>('none');
  const [pivotMode, setPivotMode] = useState(false);
  const [selectedEmployees, setSelectedEmployees] = useState<Set<string>>(new Set());

  // Données filtrées et triées
  const processedData = useMemo(() => {
    let filtered = employees.filter(employee => {
      const matchesSearch = 
        employee.c_nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.c_prenom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.c_matric.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.c_emploi?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategorie = filters.categorie === 'all' || employee.c_categorie === filters.categorie;
      const matchesDepartement = filters.departement === 'all' || employee.c_departement === filters.departement;
      const matchesStatus = filters.status === 'all' || 
        (filters.status === 'actif' && employee.b_actif) ||
        (filters.status === 'inactif' && !employee.b_actif);

      return matchesSearch && matchesCategorie && matchesDepartement && matchesStatus;
    });

    // Tri
    if (sortConfig) {
      filtered.sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];
        
        if (aVal === null || aVal === undefined) return 1;
        if (bVal === null || bVal === undefined) return -1;
        
        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [employees, searchTerm, sortConfig, filters]);

  // Données groupées
  const groupedData = useMemo(() => {
    if (groupBy === 'none') return { 'Tous les employés': processedData };
    
    return processedData.reduce((groups, employee) => {
      let key = '';
      switch (groupBy) {
        case 'categorie':
          key = employee.c_categorie || 'Non défini';
          break;
        case 'departement':
          key = employee.c_departement || 'Non défini';
          break;
        case 'emploi':
          key = employee.c_emploi || 'Non défini';
          break;
        case 'status':
          key = employee.b_actif ? 'Actifs' : 'Inactifs';
          break;
      }
      
      if (!groups[key]) groups[key] = [];
      groups[key].push(employee);
      return groups;
    }, {} as Record<string, Employee[]>);
  }, [processedData, groupBy]);

  // Statistiques pour le tableau croisé dynamique
  const pivotData = useMemo(() => {
    const stats = processedData.reduce((acc, employee) => {
      const cat = employee.c_categorie || 'Non défini';
      const dept = employee.c_departement || 'Non défini';
      
      if (!acc[cat]) acc[cat] = {};
      if (!acc[cat][dept]) acc[cat][dept] = { count: 0, totalSalary: 0 };
      
      acc[cat][dept].count++;
      acc[cat][dept].totalSalary += employee.m_salbas || 0;
      
      return acc;
    }, {} as Record<string, Record<string, { count: number; totalSalary: number }>>);
    
    return stats;
  }, [processedData]);

  const handleSort = (key: keyof Employee) => {
    setSortConfig(current => {
      if (current?.key === key) {
        return current.direction === 'asc' 
          ? { key, direction: 'desc' }
          : null;
      }
      return { key, direction: 'asc' };
    });
  };

  const handleSelectEmployee = (matricule: string, checked: boolean) => {
    setSelectedEmployees(prev => {
      const newSet = new Set(prev);
      if (checked) {
        newSet.add(matricule);
      } else {
        newSet.delete(matricule);
      }
      return newSet;
    });
  };

  const handleSelectAll = (employees: Employee[], checked: boolean) => {
    setSelectedEmployees(prev => {
      const newSet = new Set(prev);
      employees.forEach(emp => {
        if (checked) {
          newSet.add(emp.c_matric);
        } else {
          newSet.delete(emp.c_matric);
        }
      });
      return newSet;
    });
  };

  const handleCopyMatricule = async (matricule: string) => {
    try {
      await navigator.clipboard.writeText(matricule);
      toast({
        title: "Copié",
        description: `Matricule ${matricule} copié dans le presse-papiers`,
      });
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de copier le matricule",
        variant: "destructive",
      });
    }
  };

  const handleGenerateBulletin = (matricule: string) => {
    toast({
      title: "Génération de bulletin",
      description: `Génération du bulletin pour l'employé ${matricule} en cours...`,
    });
    // Logique de génération de bulletin à implémenter
  };

  const handleBulkDelete = async () => {
    if (selectedEmployees.size === 0) return;
    
    const confirmed = confirm(`Êtes-vous sûr de vouloir supprimer ${selectedEmployees.size} employé(s) sélectionné(s) ?`);
    if (confirmed) {
      try {
        for (const matricule of selectedEmployees) {
          await onDeleteEmployee(matricule);
        }
        setSelectedEmployees(new Set());
        toast({
          title: "Succès",
          description: `${selectedEmployees.size} employé(s) supprimé(s) avec succès`,
        });
      } catch (error) {
        toast({
          title: "Erreur",
          description: "Erreur lors de la suppression en lot",
          variant: "destructive",
        });
      }
    }
  };

  const handleExport = (format: 'excel' | 'pdf') => {
    toast({
      title: "Export en cours",
      description: `Export des données en format ${format.toUpperCase()}...`,
    });
    // Logique d'export à implémenter
  };

  const handleShowStatistics = () => {
    toast({
      title: "Statistiques",
      description: "Affichage des statistiques détaillées des employés",
    });
    // Logique d'affichage des statistiques à implémenter
  };

  const isAllSelected = (employees: Employee[]) => {
    return employees.length > 0 && employees.every(emp => selectedEmployees.has(emp.c_matric));
  };

  const isSomeSelected = (employees: Employee[]) => {
    return employees.some(emp => selectedEmployees.has(emp.c_matric));
  };

  const formatSalary = (salary: number | undefined) => {
    if (!salary) return '-';
    return new Intl.NumberFormat('fr-FR').format(salary) + ' F CFA';
  };

  const formatDate = (date: string | null | undefined) => {
    if (!date) return '-';
    try {
      return format(new Date(date), 'dd/MM/yyyy', { locale: fr });
    } catch {
      return '-';
    }
  };

  const getSortIcon = (key: keyof Employee) => {
    if (sortConfig?.key !== key) return null;
    return sortConfig.direction === 'asc' ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />;
  };

  const uniqueCategories = [...new Set(employees.map(e => e.c_categorie).filter(Boolean))];
  const uniqueDepartements = [...new Set(employees.map(e => e.c_departement).filter(Boolean))];

  if (pivotMode) {
    return (
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2">
              <Grid3X3 className="h-5 w-5" />
              Tableau Croisé Dynamique - Employés par Catégorie/Département
            </CardTitle>
            <Button variant="outline" onClick={() => setPivotMode(false)}>
              Retour à la grille
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Catégorie</TableHead>
                  {uniqueDepartements.map(dept => (
                    <TableHead key={dept} className="text-center">{dept}</TableHead>
                  ))}
                  <TableHead className="text-center font-bold">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {Object.entries(pivotData).map(([categorie, depts]) => {
                  const totalCount = Object.values(depts).reduce((sum, { count }) => sum + count, 0);
                  const totalSalary = Object.values(depts).reduce((sum, { totalSalary }) => sum + totalSalary, 0);
                  
                  return (
                    <TableRow key={categorie}>
                      <TableCell className="font-medium">{categorie}</TableCell>
                      {uniqueDepartements.map(dept => {
                        const data = depts[dept];
                        return (
                          <TableCell key={dept} className="text-center">
                            {data ? (
                              <div>
                                <div className="font-medium">{data.count}</div>
                                <div className="text-xs text-muted-foreground">
                                  {formatSalary(Math.round(data.totalSalary / data.count))}
                                </div>
                              </div>
                            ) : (
                              <span className="text-muted-foreground">-</span>
                            )}
                          </TableCell>
                        );
                      })}
                      <TableCell className="text-center font-bold">
                        <div>{totalCount}</div>
                        <div className="text-xs text-muted-foreground">
                          {formatSalary(Math.round(totalSalary / totalCount))}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Grille Intelligente des Employés ({processedData.length})
              {selectedEmployees.size > 0 && (
                <Badge variant="secondary" className="ml-2">
                  {selectedEmployees.size} sélectionné(s)
                </Badge>
              )}
            </CardTitle>
            
            <div className="flex items-center gap-2">
              {selectedEmployees.size > 0 && (
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={() => setSelectedEmployees(new Set())}>
                    Désélectionner tout
                  </Button>
                  <Button variant="destructive" size="sm" onClick={handleBulkDelete}>
                    Supprimer la sélection
                  </Button>
                </div>
              )}
              
              {/* Menu contextuel de la grille */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="icon">
                    <Settings className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setPivotMode(true)}>
                    <Grid3X3 className="mr-2 h-4 w-4" />
                    Tableau croisé dynamique
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleExport('excel')}>
                    <FileText className="mr-2 h-4 w-4" />
                    Exporter en Excel
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleExport('pdf')}>
                    <FileText className="mr-2 h-4 w-4" />
                    Exporter en PDF
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleShowStatistics}>
                    <TrendingUp className="mr-2 h-4 w-4" />
                    Voir les statistiques
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Barre de recherche et filtres */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par nom, matricule, emploi..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
            
            <div className="flex gap-2">
              <Select value={filters.categorie} onValueChange={(value) => setFilters(prev => ({ ...prev, categorie: value }))}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Catégorie" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes catégories</SelectItem>
                  {uniqueCategories.map(cat => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={filters.departement} onValueChange={(value) => setFilters(prev => ({ ...prev, departement: value }))}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Département" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous départements</SelectItem>
                  {uniqueDepartements.map(dept => (
                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={filters.status} onValueChange={(value) => setFilters(prev => ({ ...prev, status: value }))}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Statut" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous</SelectItem>
                  <SelectItem value="actif">Actifs</SelectItem>
                  <SelectItem value="inactif">Inactifs</SelectItem>
                </SelectContent>
              </Select>

              <Select value={groupBy} onValueChange={(value: GroupBy) => setGroupBy(value)}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Grouper par" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Aucun groupage</SelectItem>
                  <SelectItem value="categorie">Par catégorie</SelectItem>
                  <SelectItem value="departement">Par département</SelectItem>
                  <SelectItem value="emploi">Par emploi</SelectItem>
                  <SelectItem value="status">Par statut</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto">
          {Object.entries(groupedData).map(([groupName, groupEmployees]) => (
            <div key={groupName} className="mb-6">
              {groupBy !== 'none' && (
                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                  {groupName} ({groupEmployees.length})
                </h3>
              )}
              
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">
                      <Checkbox
                        checked={isAllSelected(groupEmployees)}
                        onCheckedChange={(checked) => handleSelectAll(groupEmployees, checked as boolean)}
                        aria-label="Sélectionner tous"
                      />
                    </TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-muted/50 select-none"
                      onClick={() => handleSort('c_matric')}
                    >
                      <div className="flex items-center gap-1">
                        Matricule {getSortIcon('c_matric')}
                      </div>
                    </TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-muted/50 select-none"
                      onClick={() => handleSort('c_nom')}
                    >
                      <div className="flex items-center gap-1">
                        Nom {getSortIcon('c_nom')}
                      </div>
                    </TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-muted/50 select-none"
                      onClick={() => handleSort('c_emploi')}
                    >
                      <div className="flex items-center gap-1">
                        Emploi {getSortIcon('c_emploi')}
                      </div>
                    </TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-muted/50 select-none"
                      onClick={() => handleSort('c_categorie')}
                    >
                      <div className="flex items-center gap-1">
                        Catégorie {getSortIcon('c_categorie')}
                      </div>
                    </TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-muted/50 select-none"
                      onClick={() => handleSort('c_departement')}
                    >
                      <div className="flex items-center gap-1">
                        Département {getSortIcon('c_departement')}
                      </div>
                    </TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-muted/50 select-none"
                      onClick={() => handleSort('d_entree_ctr')}
                    >
                      <div className="flex items-center gap-1">
                        Embauche {getSortIcon('d_entree_ctr')}
                      </div>
                    </TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-muted/50 select-none text-right"
                      onClick={() => handleSort('m_salbas')}
                    >
                      <div className="flex items-center justify-end gap-1">
                        Salaire {getSortIcon('m_salbas')}
                      </div>
                    </TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {groupEmployees.map((employee) => (
                    <ContextMenu key={employee.c_matric}>
                      <ContextMenuTrigger asChild>
                        <TableRow 
                          className="cursor-pointer hover:bg-muted/50"
                          onClick={() => onViewEmployee(employee.c_matric)}
                        >
                          <TableCell>
                            <Checkbox
                              checked={selectedEmployees.has(employee.c_matric)}
                              onCheckedChange={(checked) => handleSelectEmployee(employee.c_matric, checked as boolean)}
                              aria-label={`Sélectionner ${employee.c_nom}`}
                              onClick={(e) => e.stopPropagation()}
                            />
                          </TableCell>
                          <TableCell className="font-medium">{employee.c_matric}</TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">{employee.c_nom}</div>
                              <div className="text-sm text-muted-foreground">{employee.c_prenom}</div>
                            </div>
                          </TableCell>
                          <TableCell>{employee.c_emploi || '-'}</TableCell>
                          <TableCell>{employee.c_categorie || '-'}</TableCell>
                          <TableCell>{employee.c_departement || '-'}</TableCell>
                          <TableCell>{formatDate(employee.d_entree_ctr)}</TableCell>
                          <TableCell className="text-right">{formatSalary(employee.m_salbas)}</TableCell>
                          <TableCell>
                            <Badge variant={employee.b_actif ? "default" : "destructive"}>
                              {employee.b_actif ? "Actif" : "Inactif"}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" onClick={(e) => e.stopPropagation()}>
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onViewEmployee(employee.c_matric); }}>
                                  <Eye className="mr-2 h-4 w-4" />
                                  Voir le détail
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onEditEmployee(employee.c_matric); }}>
                                  <Edit className="mr-2 h-4 w-4" />
                                  Modifier
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={(e) => { e.stopPropagation(); handleCopyMatricule(employee.c_matric); }}>
                                  <Copy className="mr-2 h-4 w-4" />
                                  Copier matricule
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem 
                                  onClick={(e) => { e.stopPropagation(); onDeleteEmployee(employee.c_matric); }}
                                  className="text-destructive"
                                >
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  Supprimer
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      </ContextMenuTrigger>
                      <ContextMenuContent>
                        <ContextMenuItem onClick={() => onViewEmployee(employee.c_matric)}>
                          <Eye className="mr-2 h-4 w-4" />
                          Voir le détail
                        </ContextMenuItem>
                        <ContextMenuItem onClick={() => onEditEmployee(employee.c_matric)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Modifier
                        </ContextMenuItem>
                        <ContextMenuItem onClick={() => handleCopyMatricule(employee.c_matric)}>
                          <Copy className="mr-2 h-4 w-4" />
                          Copier matricule
                        </ContextMenuItem>
                        <ContextMenuSeparator />
                        <ContextMenuItem onClick={() => handleGenerateBulletin(employee.c_matric)}>
                          <FileText className="mr-2 h-4 w-4" />
                          Générer bulletin
                        </ContextMenuItem>
                        <ContextMenuSeparator />
                        <ContextMenuItem 
                          onClick={() => onDeleteEmployee(employee.c_matric)}
                          className="text-destructive"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Supprimer
                        </ContextMenuItem>
                      </ContextMenuContent>
                    </ContextMenu>
                  ))}
                </TableBody>
              </Table>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
