
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Search, ChevronDown, MoreHorizontal, Edit, Trash2, Eye, UserPlus } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/components/ui/use-toast";
import { fetchEmployees, deactivateEmployee } from "../services/EmployeesService";
import { Employee } from "../types";
import { EmployeeDialog } from "./EmployeeDialog";

interface EmployeesListProps {
  onAddClick?: () => void;
}

export function EmployeesList({ onAddClick }: EmployeesListProps) {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  
  useEffect(() => {
    loadEmployees();
  }, []);

  useEffect(() => {
    // Filter employees based on search term
    const filtered = employees.filter(employee => 
      employee.c_nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (employee.c_prenom && employee.c_prenom.toLowerCase().includes(searchTerm.toLowerCase())) ||
      employee.c_matric.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredEmployees(filtered);
  }, [employees, searchTerm]);
  
  const loadEmployees = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await fetchEmployees();
      
      if (error) {
        throw new Error(error);
      }

      if (data) {
        setEmployees(data);
      }
    } catch (error: any) {
      console.error("Erreur lors du chargement des employés:", error);
      toast({
        title: "Erreur",
        description: `Impossible de charger les employés: ${error.message}`,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusFilter = async (status: boolean | null) => {
    if (status === null) {
      // Reset filter - reload all employees
      await loadEmployees();
    } else {
      // Filter by status
      const filtered = employees.filter(emp => emp.b_actif === status);
      setEmployees(filtered);
    }
  };

  const handleViewDetail = (matricule: string) => {
    navigate(`/employes/${matricule}`);
  };

  const handleEditEmployee = (e: React.MouseEvent, matricule: string) => {
    e.stopPropagation();
    navigate(`/employes/${matricule}`);
  };

  const handleDeactivateEmployee = async (e: React.MouseEvent, matricule: string) => {
    e.stopPropagation();
    try {
      const { data, error } = await deactivateEmployee(matricule);
      
      if (error) {
        throw new Error(error);
      }

      if (data) {
        // Update the local state
        setEmployees(prev => 
          prev.map(emp => emp.c_matric === matricule ? { ...emp, b_actif: false } : emp)
        );
        
        toast({
          title: "Succès",
          description: "L'employé a été désactivé avec succès",
        });
      }
    } catch (error: any) {
      console.error("Erreur lors de la désactivation de l'employé:", error);
      toast({
        title: "Erreur",
        description: `Impossible de désactiver l'employé: ${error.message}`,
        variant: "destructive",
      });
    }
  };

  const formatDate = (date: string | Date | null | undefined) => {
    if (!date) return "-";
    try {
      return format(new Date(date), 'dd/MM/yyyy', { locale: fr });
    } catch {
      return "-";
    }
  };

  const formatSalary = (salary: number | undefined) => {
    if (salary === undefined) return "-";
    return new Intl.NumberFormat('fr-FR').format(salary) + " F CFA";
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Liste des employés</CardTitle>
            <CardDescription>
              {filteredEmployees.length} employé(s) trouvé(s)
            </CardDescription>
          </div>
          <div className="flex gap-2">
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
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Filtrer par statut</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => handleStatusFilter(true)}>Actifs</DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleStatusFilter(false)}>Inactifs</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => handleStatusFilter(null)}>Tous les employés</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button className="gap-2" onClick={() => setIsAddDialogOpen(true)}>
              <UserPlus className="h-4 w-4" />
              Nouvel Employé
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Matricule</TableHead>
              <TableHead>Nom</TableHead>
              <TableHead>Fonction</TableHead>
              <TableHead>Catégorie</TableHead>
              <TableHead>Date embauche</TableHead>
              <TableHead>Salaire (F CFA)</TableHead>
              <TableHead>Statut</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-10">
                  Chargement des données...
                </TableCell>
              </TableRow>
            ) : filteredEmployees.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-10">
                  Aucun employé trouvé
                </TableCell>
              </TableRow>
            ) : (
              filteredEmployees.map((employee) => (
                <TableRow 
                  key={employee.c_matric} 
                  className="cursor-pointer hover:bg-muted/60" 
                  onClick={() => handleViewDetail(employee.c_matric)}
                >
                  <TableCell className="font-medium">{employee.c_matric}</TableCell>
                  <TableCell>{`${employee.c_nom} ${employee.c_prenom || ''}`}</TableCell>
                  <TableCell>{employee.c_emploi || '-'}</TableCell>
                  <TableCell>{employee.c_categorie || '-'}</TableCell>
                  <TableCell>{formatDate(employee.d_entree_ctr)}</TableCell>
                  <TableCell>{formatSalary(employee.m_salbas)}</TableCell>
                  <TableCell>
                    <Badge variant={employee.b_actif ? "default" : "destructive"}>
                      {employee.b_actif ? "Actif" : "Inactif"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                          className="flex items-center gap-2"
                          onClick={() => handleViewDetail(employee.c_matric)}
                        >
                          <Eye className="h-4 w-4" /> Voir le détail
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          className="flex items-center gap-2"
                          onClick={(e) => handleEditEmployee(e, employee.c_matric)}
                        >
                          <Edit className="h-4 w-4" /> Modifier
                        </DropdownMenuItem>
                        {employee.b_actif && (
                          <DropdownMenuItem 
                            className="flex items-center gap-2 text-destructive"
                            onClick={(e) => handleDeactivateEmployee(e, employee.c_matric)}
                          >
                            <Trash2 className="h-4 w-4" /> Désactiver
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
      
      <EmployeeDialog 
        isOpen={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onEmployeeAdded={(newEmployee) => {
          setEmployees(prev => [...prev, newEmployee]);
          setIsAddDialogOpen(false);
        }}
      />
    </Card>
  );
}
