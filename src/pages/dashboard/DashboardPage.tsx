
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, LineChart, ResponsiveContainer, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { Users, CalendarDays, Calculator, FileText, Calendar, Wallet } from "lucide-react";

const data = [
  { name: "Jan", total: 90000 },
  { name: "Fév", total: 92000 },
  { name: "Mar", total: 93500 },
  { name: "Avr", total: 92500 },
  { name: "Mai", total: 93000 },
  { name: "Juin", total: 95000 },
];

const employeeData = [
  { name: "Jan", actifs: 45, inactifs: 2 },
  { name: "Fév", actifs: 46, inactifs: 3 },
  { name: "Mar", actifs: 48, inactifs: 2 },
  { name: "Avr", actifs: 48, inactifs: 2 },
  { name: "Mai", actifs: 50, inactifs: 1 },
  { name: "Juin", actifs: 52, inactifs: 2 },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Tableau de bord</h1>
        <p className="text-gray-500 mt-1">Aperçu des statistiques de la paie</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Employés</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">52</div>
            <p className="text-xs text-muted-foreground">+4 depuis le début de l'année</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Masse Salariale</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">95 000 000 F CFA</div>
            <p className="text-xs text-muted-foreground">+5.5% depuis le début de l'année</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Congés en Attente</CardTitle>
            <CalendarDays className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">12 approuvés ce mois</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rubriques Actives</CardTitle>
            <Calculator className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">48</div>
            <p className="text-xs text-muted-foreground">Dans 5 plans de paie</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="apercu" className="space-y-4">
        <TabsList>
          <TabsTrigger value="apercu">Aperçu</TabsTrigger>
          <TabsTrigger value="employes">Employés</TabsTrigger>
          <TabsTrigger value="bulletins">Bulletins</TabsTrigger>
        </TabsList>
        <TabsContent value="apercu" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Masse Salariale</CardTitle>
                <CardDescription>Évolution sur les 6 derniers mois</CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip 
                      formatter={(value) => [`${value} F CFA`, "Total"]}
                      labelFormatter={(label) => `Mois: ${label}`}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="total" 
                      name="Masse Salariale" 
                      stroke="#1e40af" 
                      activeDot={{ r: 8 }} 
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Activité récente</CardTitle>
                <CardDescription>Les 5 dernières actions effectuées</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="rounded-full p-2 bg-blue-100">
                      <FileText className="h-4 w-4 text-blue-700" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Bulletins générés</p>
                      <p className="text-xs text-muted-foreground">Il y a 2 heures</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="rounded-full p-2 bg-green-100">
                      <Users className="h-4 w-4 text-green-700" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Nouvel employé ajouté</p>
                      <p className="text-xs text-muted-foreground">Il y a 1 jour</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="rounded-full p-2 bg-yellow-100">
                      <Calendar className="h-4 w-4 text-yellow-700" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Congés approuvés</p>
                      <p className="text-xs text-muted-foreground">Il y a 2 jours</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="rounded-full p-2 bg-purple-100">
                      <Calculator className="h-4 w-4 text-purple-700" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Rubrique modifiée</p>
                      <p className="text-xs text-muted-foreground">Il y a 3 jours</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="rounded-full p-2 bg-red-100">
                      <Wallet className="h-4 w-4 text-red-700" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Plan de paie mis à jour</p>
                      <p className="text-xs text-muted-foreground">Il y a 5 jours</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="employes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Évolution des Effectifs</CardTitle>
              <CardDescription>Nombre d'employés actifs et inactifs</CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={employeeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="actifs" name="Employés Actifs" fill="#1e40af" />
                  <Bar dataKey="inactifs" name="Employés Inactifs" fill="#ef4444" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="bulletins" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Bulletins de paie</CardTitle>
              <CardDescription>Statut des bulletins du mois en cours</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">Bulletins générés</span>
                    <span className="text-xs text-muted-foreground">Pour le mois de Juin</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">52/52</span>
                    <div className="h-2 w-24 rounded-full bg-gray-200">
                      <div className="h-full w-full rounded-full bg-green-500"></div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">Bulletins vérifiés</span>
                    <span className="text-xs text-muted-foreground">Par le service RH</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">48/52</span>
                    <div className="h-2 w-24 rounded-full bg-gray-200">
                      <div className="h-full w-[92%] rounded-full bg-blue-500"></div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">Bulletins envoyés</span>
                    <span className="text-xs text-muted-foreground">Aux employés</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">45/52</span>
                    <div className="h-2 w-24 rounded-full bg-gray-200">
                      <div className="h-full w-[87%] rounded-full bg-yellow-500"></div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
