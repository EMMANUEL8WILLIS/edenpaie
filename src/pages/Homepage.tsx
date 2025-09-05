
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, Play, Monitor, Users, Shield, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

const Homepage = () => {
  return (
    <main className="min-h-screen">
      <Header productName="EDEN PAIE" />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium mb-6">
              <Monitor className="h-4 w-4 mr-2" />
              Application Web de Gestion de Paie
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              EDEN PAIE
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              La solution web complète pour simplifier la gestion de la paie de votre entreprise. 
              Accessible partout, sécurisée et conforme à la réglementation.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
              <Button size="lg" asChild className="gap-2 bg-blue-600 hover:bg-blue-700">
                <Link to="/demo">
                  <Play className="h-5 w-5" />
                  Essayer la Démo
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="gap-2 border-blue-200 hover:bg-blue-50">
                <Link to="/auth">
                  Connexion Utilisateur
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-green-600" />
                <span>Données sécurisées</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-blue-600" />
                <span>Multi-utilisateurs</span>
              </div>
              <div className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-purple-600" />
                <span>Reporting avancé</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Fonctionnalités Principales</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Découvrez les outils qui vont révolutionner votre gestion de paie
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Gestion des Employés</h3>
              <p className="text-muted-foreground mb-6">
                Centralisez toutes les informations de vos employés dans une interface intuitive
              </p>
              <Link 
                to="/demo" 
                className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
              >
                Voir en démo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-700 p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Bulletins de Paie</h3>
              <p className="text-muted-foreground mb-6">
                Génération automatique de bulletins conformes avec calculs précis
              </p>
              <Link 
                to="/demo" 
                className="inline-flex items-center text-green-600 hover:text-green-700 font-medium"
              >
                Voir en démo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-violet-50 dark:from-gray-800 dark:to-gray-700 p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Conformité Légale</h3>
              <p className="text-muted-foreground mb-6">
                Respectez automatiquement toutes les obligations légales et sociales
              </p>
              <Link 
                to="/demo" 
                className="inline-flex items-center text-purple-600 hover:text-purple-700 font-medium"
              >
                Voir en démo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Testez EDEN PAIE Gratuitement</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Découvrez toutes les fonctionnalités avec des données de démonstration. 
            Aucune inscription requise.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" variant="secondary" asChild className="gap-2">
              <Link to="/demo">
                <Play className="h-5 w-5" />
                Accéder à la Démo
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="gap-2 border-white text-white hover:bg-white hover:text-blue-600">
              <Link to="/contact">
                Demander une Présentation
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Pourquoi choisir EDEN PAIE ?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start">
                <div className="rounded-full bg-green-100 dark:bg-green-900/30 p-2 mr-4 flex-shrink-0">
                  <svg className="h-5 w-5 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Interface Web Moderne</h3>
                  <p className="text-sm text-muted-foreground">Accessible depuis n'importe quel navigateur, responsive et intuitive</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="rounded-full bg-green-100 dark:bg-green-900/30 p-2 mr-4 flex-shrink-0">
                  <svg className="h-5 w-5 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Sauvegarde Cloud</h3>
                  <p className="text-sm text-muted-foreground">Vos données sont automatiquement sauvegardées et sécurisées</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="rounded-full bg-green-100 dark:bg-green-900/30 p-2 mr-4 flex-shrink-0">
                  <svg className="h-5 w-5 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Mise à jour Automatique</h3>
                  <p className="text-sm text-muted-foreground">Toujours à jour avec les dernières réglementations</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="rounded-full bg-green-100 dark:bg-green-900/30 p-2 mr-4 flex-shrink-0">
                  <svg className="h-5 w-5 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Support Dédié</h3>
                  <p className="text-sm text-muted-foreground">Une équipe d'experts à votre service pour vous accompagner</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
};

export default Homepage;
