
import { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const LogicielsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const featuresList = [
    { title: 'Comptabilité', description: 'Solution de comptabilité simplifiée pour les TPE et PME' },
    { title: 'Gestion de la paie', description: 'Gestion automatisée des salaires et charges sociales' },
    { title: 'Gestion de la trésorerie', description: 'Suivi des flux financiers en temps réel' },
    { title: 'Tableau de bord financier', description: 'Analyses et indicateurs clés de performance' },
    { title: 'Liasse fiscale', description: 'Génération automatique des documents fiscaux' },
    { title: 'Gestion budgétaire intégrée', description: 'Planification et suivi budgétaire' },
    { title: 'Gestion des immobilisations', description: 'Suivi complet du cycle de vie des actifs' },
    { title: 'Analyse comptable et financière', description: 'Rapports détaillés pour une vision claire' }
  ];

  const jaspeFeatures = [
    'Comptabilité simplifiée',
    'Gestion de la paie',
    'Tableau de bord comptable',
    'Gestion de la trésorerie',
    'Support technique'
  ];

  return (
    <main className="min-h-screen">
      <Header />
      
      <section className="pt-32 pb-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <span className="bg-primary/10 text-primary text-sm font-medium py-1 px-3 rounded-full">
              Nos Logiciels
            </span>
            <h1 className="text-4xl font-bold mt-4 mb-6">Suite logicielle Jaspe</h1>
            <p className="text-lg text-muted-foreground">
              La gamme Jaspe est spécialement conçue pour répondre aux besoins des TPE, offrant des solutions simples et efficaces pour la gestion financière quotidienne.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="p-8 bg-white dark:bg-gray-800 rounded-xl shadow-soft">
              <h2 className="text-2xl font-semibold mb-4">Principales fonctionnalités</h2>
              <ul className="space-y-3">
                {jaspeFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="text-primary mr-2 mt-1 flex-shrink-0" size={18} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link 
                  to="/dashboard" 
                  className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Essayer la démo
                </Link>
              </div>
            </div>
            
            <div className="p-8 bg-white dark:bg-gray-800 rounded-xl shadow-soft">
              <h2 className="text-2xl font-semibold mb-6">Pourquoi choisir Jaspe ?</h2>
              <div className="space-y-4">
                <div className="rounded-lg p-4 bg-gray-50 dark:bg-gray-700">
                  <h3 className="font-medium mb-2">Simple et intuitif</h3>
                  <p className="text-sm text-muted-foreground">Interface utilisateur conçue pour être facilement prise en main, même sans expertise comptable.</p>
                </div>
                <div className="rounded-lg p-4 bg-gray-50 dark:bg-gray-700">
                  <h3 className="font-medium mb-2">Accessible partout</h3>
                  <p className="text-sm text-muted-foreground">Solution cloud accessible depuis n'importe quel appareil connecté, à tout moment.</p>
                </div>
                <div className="rounded-lg p-4 bg-gray-50 dark:bg-gray-700">
                  <h3 className="font-medium mb-2">Support dédié</h3>
                  <p className="text-sm text-muted-foreground">Une équipe de support technique disponible pour répondre à toutes vos questions.</p>
                </div>
                <div className="rounded-lg p-4 bg-gray-50 dark:bg-gray-700">
                  <h3 className="font-medium mb-2">Évolutif</h3>
                  <p className="text-sm text-muted-foreground">Adaptable à la croissance de votre entreprise avec possibilité de passer à Rubis pour plus de fonctionnalités.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-semibold mb-8 text-center">Explorez toutes nos fonctionnalités</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuresList.map((feature, index) => (
                <div key={index} className="p-6 border border-border rounded-lg hover:shadow-soft transition-shadow duration-300">
                  <h3 className="font-medium mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
};

export default LogicielsPage;
