import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Database, Upload, FileUp, ArrowRight, Table, Calculator } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

export default function DatabasePage() {
  const { toast } = useToast();
  const [connectionType, setConnectionType] = useState("file");
  const [databaseFile, setDatabaseFile] = useState<File | null>(null);
  const [extractingTables, setExtractingTables] = useState(false);
  const [extractedTables, setExtractedTables] = useState<string[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setDatabaseFile(e.target.files[0]);
    }
  };

  const handleConnect = () => {
    setExtractingTables(true);
    
    setTimeout(() => {
      setExtractingTables(false);
      setExtractedTables([
        "employes", 
        "rubriques", 
        "variables", 
        "plans_de_paie", 
        "bulletins",
        "conges",
        "cumuls",
        "journal_paie"
      ]);
      
      toast({
        title: "Connexion réussie",
        description: "Les tables ont été extraites avec succès.",
      });
    }, 2000);
  };

  const handleReverseEngineer = () => {
    toast({
      title: "Analyse en cours",
      description: "L'analyse de la structure et la génération du modèle sont en cours...",
    });
    
    setTimeout(() => {
      toast({
        title: "Reverse Engineering terminé",
        description: "Les modèles ont été générés avec succès et sont prêts à être utilisés.",
      });
    }, 3000);
  };

  return (
    <div className="flex flex-col space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Connexion Base de Données</h1>
        <p className="text-gray-500 mt-1">Connectez-vous à votre base de données SQL pour le reverse engineering</p>
      </div>

      <Tabs defaultValue="connect" className="space-y-4">
        <TabsList>
          <TabsTrigger value="connect">Connexion</TabsTrigger>
          <TabsTrigger value="tables">Tables</TabsTrigger>
          <TabsTrigger value="reverse">Reverse Engineering</TabsTrigger>
        </TabsList>
        
        <TabsContent value="connect">
          <Card>
            <CardHeader>
              <CardTitle>Connexion à la base de données</CardTitle>
              <CardDescription>
                Choisissez comment vous souhaitez vous connecter à votre base de données SQL
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="connectionType">Type de connexion</Label>
                <Select 
                  value={connectionType}
                  onValueChange={setConnectionType}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un type de connexion" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="file">Fichier SQL</SelectItem>
                    <SelectItem value="direct">Connexion directe</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {connectionType === "file" ? (
                <div className="space-y-4">
                  <div className="flex flex-col space-y-1.5">
                    <Label htmlFor="file">Fichier SQL</Label>
                    <div className="flex items-center gap-4">
                      <div className="grid w-full max-w-sm items-center gap-1.5">
                        <Label htmlFor="file">Sélectionner un fichier SQL</Label>
                        <Input
                          id="file"
                          type="file"
                          accept=".sql"
                          onChange={handleFileChange}
                        />
                      </div>
                      {databaseFile && (
                        <div className="flex items-center gap-2 border rounded p-2">
                          <FileUp className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{databaseFile.name}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col space-y-1.5">
                      <Label htmlFor="host">Hôte</Label>
                      <Input id="host" placeholder="localhost" />
                    </div>
                    <div className="flex flex-col space-y-1.5">
                      <Label htmlFor="port">Port</Label>
                      <Input id="port" placeholder="3306" />
                    </div>
                  </div>
                  <div className="flex flex-col space-y-1.5">
                    <Label htmlFor="database">Base de données</Label>
                    <Input id="database" placeholder="nom_base_de_donnees" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col space-y-1.5">
                      <Label htmlFor="username">Nom d'utilisateur</Label>
                      <Input id="username" placeholder="utilisateur" />
                    </div>
                    <div className="flex flex-col space-y-1.5">
                      <Label htmlFor="password">Mot de passe</Label>
                      <Input id="password" type="password" placeholder="********" />
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button 
                className="ml-auto gap-2" 
                onClick={handleConnect}
                disabled={connectionType === "file" && !databaseFile}
              >
                <Database className="h-4 w-4" />
                Se connecter
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        <TabsContent value="tables">
          <Card>
            <CardHeader>
              <CardTitle>Tables disponibles</CardTitle>
              <CardDescription>
                Tables extraites de votre base de données
              </CardDescription>
            </CardHeader>
            <CardContent>
              {extractingTables ? (
                <div className="flex h-40 items-center justify-center">
                  <div className="flex flex-col items-center gap-2">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
                    <p className="text-sm text-muted-foreground">Extraction des tables...</p>
                  </div>
                </div>
              ) : extractedTables.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {extractedTables.map((table, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 rounded-lg border p-3 hover:bg-muted/50 cursor-pointer transition-colors"
                    >
                      <Table className="h-5 w-5 text-muted-foreground" />
                      <div className="flex flex-col">
                        <span className="font-medium">{table}</span>
                        <span className="text-xs text-muted-foreground">
                          {index % 2 === 0 ? "Structure analysée" : "En attente d'analyse"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex h-40 flex-col items-center justify-center gap-2 rounded-lg border border-dashed p-4">
                  <Database className="h-8 w-8 text-muted-foreground" />
                  <div className="text-center">
                    <p className="text-sm font-medium">Aucune table extraite</p>
                    <p className="text-xs text-muted-foreground">
                      Connectez-vous d'abord à une base de données
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
            {extractedTables.length > 0 && (
              <CardFooter>
                <Button
                  className="ml-auto"
                  variant="outline"
                  onClick={() => {
                    toast({
                      title: "Tables rafraîchies",
                      description: "La liste des tables a été mise à jour.",
                    });
                  }}
                >
                  Rafraîchir les tables
                </Button>
              </CardFooter>
            )}
          </Card>
        </TabsContent>
        
        <TabsContent value="reverse">
          <Card>
            <CardHeader>
              <CardTitle>Reverse Engineering</CardTitle>
              <CardDescription>
                Générer automatiquement les modèles à partir de votre base de données
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                    <Upload className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Analyser la base de données</p>
                    <p className="text-sm text-muted-foreground">
                      Extraire la structure des tables, relations et contraintes
                    </p>
                  </div>
                  <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
                </div>
              </div>
              <div className="rounded-lg border p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                    <Database className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Générer les modèles</p>
                    <p className="text-sm text-muted-foreground">
                      Créer automatiquement les modèles de données pour l'application
                    </p>
                  </div>
                  <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
                </div>
              </div>
              <div className="rounded-lg border p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                    <Calculator className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Configurer les rubriques</p>
                    <p className="text-sm text-muted-foreground">
                      Détecter et configurer les formules de calcul pour les rubriques
                    </p>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="options">Options supplémentaires</Label>
                <Textarea
                  id="options"
                  placeholder="Entrez des options de configuration supplémentaires..."
                  className="h-20"
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                className="ml-auto gap-2" 
                onClick={handleReverseEngineer}
                disabled={extractedTables.length === 0}
              >
                <FileUp className="h-4 w-4" />
                Démarrer le Reverse Engineering
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
