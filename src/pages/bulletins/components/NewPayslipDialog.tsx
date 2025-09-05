
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { employeesData } from "@/pages/employees/data/employeesData";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Loader2, Calendar as CalendarIcon, Plus } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { generatePayslipData } from "../utils/payslipCalculationService";
import { useNavigate } from "react-router-dom";
import { Employee, adaptEmployee } from "@/pages/employees/types";

interface FormValues {
  employeId: string;
  periode: string;
  dateDebut: string;
  dateFin: string;
  datePaiement: string;
}

export function NewPayslipDialog() {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<FormValues>();
  const { toast } = useToast();
  const navigate = useNavigate();

  const watchEmployeId = watch("employeId");
  const watchPeriode = watch("periode");
  const watchDateDebut = watch("dateDebut");
  const watchDateFin = watch("dateFin");
  const watchDatePaiement = watch("datePaiement");

  // Déterminer si le formulaire est valide (pour activer/désactiver le bouton de soumission)
  const isFormValid = watchEmployeId && watchPeriode && watchDateDebut && watchDateFin && watchDatePaiement;

  const handleCreatePayslip = async (data: FormValues) => {
    try {
      setIsLoading(true);
      
      // Trouver l'employé sélectionné
      const employe = employeesData.find(emp => emp.c_matric === data.employeId);
      
      if (!employe) {
        throw new Error("Employé non trouvé");
      }
      
      // Adapter l'employé pour la création du bulletin
      const adaptedEmploye = adaptEmployee(employe);
      
      // Générer les données du bulletin
      const payslip = await generatePayslipData(
        {
          id: adaptedEmploye.id,
          matricule: adaptedEmploye.matricule,
          nom: adaptedEmploye.nom,
          prenom: adaptedEmploye.prenom,
          fonction: adaptedEmploye.fonction,
          departement: adaptedEmploye.departement,
          salaire: adaptedEmploye.salaire,
          dateEmbauche: adaptedEmploye.dateEmbauche
        },
        data.periode,
        data.dateDebut,
        data.dateFin,
        data.datePaiement
      );
      
      // Enregistrer le bulletin dans localStorage (dans une application réelle, on sauvegarderait dans la base de données)
      const existingPayslips = JSON.parse(localStorage.getItem("payslips") || "[]");
      const updatedPayslips = [...existingPayslips, payslip];
      localStorage.setItem("payslips", JSON.stringify(updatedPayslips));
      
      // Afficher une notification de succès
      toast({
        title: "Bulletin créé",
        description: `Le bulletin de paie pour ${adaptedEmploye.prenom} ${adaptedEmploye.nom} a été créé avec succès.`,
      });
      
      // Fermer la boîte de dialogue
      setOpen(false);
      
      // Rediriger vers le nouveau bulletin
      navigate(`/bulletins/${payslip.id}?employeId=${adaptedEmploye.id}`);
    } catch (error) {
      console.error("Erreur lors de la création du bulletin:", error);
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de la création du bulletin de paie.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Nouveau bulletin
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Créer un nouveau bulletin de paie</DialogTitle>
          <DialogDescription>
            Remplissez les informations pour générer un nouveau bulletin de paie.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit(handleCreatePayslip)}>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="employeId">Employé</Label>
              <Select
                onValueChange={(value) => setValue("employeId", value)}
                defaultValue={watchEmployeId}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner un employé" />
                </SelectTrigger>
                <SelectContent>
                  {employeesData
                    .filter(emp => emp.b_actif)
                    .map(employe => {
                      const adaptedEmploye = adaptEmployee(employe);
                      return (
                        <SelectItem key={adaptedEmploye.id} value={adaptedEmploye.id}>
                          {adaptedEmploye.prenom} {adaptedEmploye.nom} ({adaptedEmploye.matricule})
                        </SelectItem>
                      );
                    })}
                </SelectContent>
              </Select>
              {errors.employeId && (
                <p className="text-sm text-red-500">Ce champ est requis</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="periode">Période</Label>
              <Select
                onValueChange={(value) => setValue("periode", value)}
                defaultValue={watchPeriode}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner une période" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Janvier 2025">Janvier 2025</SelectItem>
                  <SelectItem value="Février 2025">Février 2025</SelectItem>
                  <SelectItem value="Mars 2025">Mars 2025</SelectItem>
                  <SelectItem value="Avril 2025">Avril 2025</SelectItem>
                  <SelectItem value="Mai 2025">Mai 2025</SelectItem>
                  <SelectItem value="Juin 2025">Juin 2025</SelectItem>
                </SelectContent>
              </Select>
              {errors.periode && (
                <p className="text-sm text-red-500">Ce champ est requis</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Date de début</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left font-normal"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {watchDateDebut ? (
                        format(new Date(watchDateDebut), 'dd MMMM yyyy', { locale: fr })
                      ) : (
                        <span>Sélectionner une date</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={watchDateDebut ? new Date(watchDateDebut) : undefined}
                      onSelect={(date) => setValue("dateDebut", date ? format(date, 'yyyy-MM-dd') : '')}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label>Date de fin</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left font-normal"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {watchDateFin ? (
                        format(new Date(watchDateFin), 'dd MMMM yyyy', { locale: fr })
                      ) : (
                        <span>Sélectionner une date</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={watchDateFin ? new Date(watchDateFin) : undefined}
                      onSelect={(date) => setValue("dateFin", date ? format(date, 'yyyy-MM-dd') : '')}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Date de paiement</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {watchDatePaiement ? (
                      format(new Date(watchDatePaiement), 'dd MMMM yyyy', { locale: fr })
                    ) : (
                      <span>Sélectionner une date</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={watchDatePaiement ? new Date(watchDatePaiement) : undefined}
                    onSelect={(date) => setValue("datePaiement", date ? format(date, 'yyyy-MM-dd') : '')}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>
          
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Annuler
            </Button>
            <Button type="submit" disabled={!isFormValid || isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Génération...
                </>
              ) : (
                "Générer le bulletin"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
