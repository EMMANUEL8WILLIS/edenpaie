
import { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ArrowRight, Check, Table } from 'lucide-react';
import { Link } from 'react-router-dom';

const GammesPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const gammes = [
    {
      type: "jaspe",
      title: "Jaspe",
      description: "Pour les TPE et auto-entrepreneurs",
      path: "/jaspe",
      color: "bg-green-100 dark:bg-green-950", // Changement de couleur
      textColor: "text-green-800 dark:text-green-200", // Changement de couleur
      features: [
        "Comptabilité simplifiée",
        "Gestion de la paie",
        "Analyse comptable",
        "Gestion de la trésorerie",
        "Gestion des immobilisations"
      ]
    },
    {
      type: "rubis",
      title: "Rubis",
      description: "Pour les PME",
      path: "#",
      color: "bg-red-100 dark:bg-red-950",
      textColor: "text-red-800 dark:text-red-200",
      features: [
        "Comptabilité avancée",
        "Gestion de la paie",
        "Analyse comptable",
        "Gestion des ressources Humaines",
        "Gestion des Immobilisations"
      ]
    },
    {
      type: "saphir",
      title: "Saphir",
      description: "Pour les Entreprises Internationales",
      path: "#",
      color: "bg-blue-100 dark:bg-blue-950",
      textColor: "text-blue-800 dark:text-blue-200",
      features: [
        "Comptabilité multinationale",
        "SIRH",
        "Trésorerie centralisée",
        "Gestion budgétaire intégrée",
        "Conformité internationale"
      ]
    },
    {
      type: "onyx",
      title: "Onyx",
      description: "Pour le Secteur Public",
      path: "#",
      color: "bg-gray-100 dark:bg-gray-800",
      textColor: "text-gray-800 dark:text-gray-200",
      features: [
        "Comptabilité publique",
        "Gestion de la paie des agents",
        "Trésorerie publique",
        "Tableau de bord financier",
        "Conformité réglementaire"
      ]
    }
  ];

  return (
    <main className="min-h-screen">
      <Header />
      
      <section className="pt-32 pb-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <span className="bg-primary/10 text-primary text-sm font-medium py-1 px-3 rounded-full">
              Nos Gammes
            </span>
            <h1 className="text-4xl font-bold mt-4 mb-6">Solutions adaptées à chaque organisation</h1>
            <p className="text-lg text-muted-foreground">
              Découvrez notre gamme complète de solutions de gestion financière, conçues pour répondre aux besoins spécifiques de chaque type d'organisation.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-16">
            {gammes.map((gamme, index) => (
              <div key={index} className="flex flex-col rounded-xl shadow-soft overflow-hidden bg-white dark:bg-gray-800 border border-border/50">
                <div className={`px-6 py-4 ${gamme.color}`}>
                  <h2 className={`text-xl font-bold ${gamme.textColor}`}>{gamme.title}</h2>
                  <p className={`text-sm ${gamme.textColor}`}>{gamme.description}</p>
                </div>
                <div className="px-6 py-6 flex-grow">
                  <ul className="space-y-3">
                    {gamme.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <Check className="text-primary mr-2 mt-1 flex-shrink-0" size={18} />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="px-6 py-4 border-t border-border/50">
                  <Link 
                    to={gamme.path} 
                    className="inline-flex items-center text-sm text-primary hover:underline group"
                  >
                    En savoir plus 
                    <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-semibold mb-6">Comparez nos gammes</h2>
            <p className="text-muted-foreground mb-8">
              Chaque gamme est conçue pour répondre à des besoins spécifiques, avec des fonctionnalités adaptées à la taille et à la complexité de votre organisation.
            </p>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft-lg">
              <div className="flex items-center justify-center mb-4">
                <Table className="w-8 h-8 text-primary mr-3" />
                <h3 className="text-lg font-medium">Tableau comparatif</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Consultez notre tableau comparatif détaillé pour comprendre les différences entre chaque gamme de produits et choisir celle qui correspond à vos besoins.
              </p>
              <div className="mt-4">
                <Link 
                  to="/contact" 
                  className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Demander un conseil personnalisé
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
};

export default GammesPage;
