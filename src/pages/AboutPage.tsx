
import { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Building, Users, Shield, Award, BarChart } from 'lucide-react';

const AboutPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const values = [
    {
      icon: <Users className="w-12 h-12 text-primary mb-4" />,
      title: "Orienté client",
      description: "Nous plaçons les besoins de nos clients au centre de nos préoccupations, en proposant des solutions adaptées et un accompagnement personnalisé."
    },
    {
      icon: <Shield className="w-12 h-12 text-primary mb-4" />,
      title: "Sécurité & Confidentialité",
      description: "Nous garantissons les plus hauts standards de sécurité et de confidentialité pour protéger les données financières de nos clients."
    },
    {
      icon: <BarChart className="w-12 h-12 text-primary mb-4" />,
      title: "Excellence",
      description: "Nous visons l'excellence dans tous nos produits et services, avec un souci constant de la qualité et de l'amélioration continue."
    },
    {
      icon: <Award className="w-12 h-12 text-primary mb-4" />,
      title: "Innovation",
      description: "Nous innovons constamment pour offrir des solutions à la pointe de la technologie, répondant aux défis actuels et futurs de la gestion financière."
    }
  ];

  return (
    <main className="min-h-screen">
      <Header />
      
      <section className="pt-32 pb-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <span className="bg-primary/10 text-primary text-sm font-medium py-1 px-3 rounded-full">
              À Propos de Nous
            </span>
            <h1 className="text-4xl font-bold mt-4 mb-6">ROOTS INSIGHTS</h1>
            <p className="text-lg text-muted-foreground">
              Spécialiste des solutions de gestion financière pour entreprises de toutes tailles
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="flex flex-col justify-center">
              <h2 className="text-2xl font-semibold mb-6">Notre mission</h2>
              <p className="text-muted-foreground mb-4">
                Chez ROOTS INSIGHTS, notre mission est de démocratiser l'accès à des outils de gestion financière performants pour toutes les entreprises, quelle que soit leur taille ou leur secteur d'activité.
              </p>
              <p className="text-muted-foreground mb-4">
                Nous développons des solutions innovantes qui simplifient la gestion comptable, permettant aux entrepreneurs de se concentrer sur le développement de leur activité plutôt que sur les complexités administratives.
              </p>
              <p className="text-muted-foreground">
                Notre engagement : apporter des solutions technologiques adaptées aux besoins spécifiques de chaque entreprise, en offrant performance, sécurité et facilité d'utilisation.
              </p>
            </div>
            <div className="flex justify-center items-center bg-gray-50 dark:bg-gray-800 rounded-xl p-8">
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-3">ROOTS INSIGHTS</h3>
                <p className="text-muted-foreground">FILIALE EDEN TEKNOLOGY</p>
              </div>
            </div>
          </div>
          
          <div className="max-w-4xl mx-auto mb-16">
            <h2 className="text-2xl font-semibold mb-6 text-center">Nos valeurs</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <div key={index} className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-soft">
                  <div className="flex justify-center">{value.icon}</div>
                  <h3 className="font-semibold text-lg mb-3">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8 max-w-4xl mx-auto">
            <div className="flex items-start mb-6">
              <Building className="w-6 h-6 text-primary mr-4 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-lg mb-2">Notre entreprise</h3>
                <p className="text-muted-foreground">
                  EDEN TEKNOLOGY est une filiale de ROOTS INSIGHTS, spécialisée dans le développement de solutions logicielles pour la gestion financière et comptable. Notre expertise nous permet d'accompagner les entreprises du Gabon et d'Afrique centrale dans leur transformation numérique.
                </p>
              </div>
            </div>
            <div className="text-center mt-12">
              <p className="text-xl font-medium mb-3">BRING YOUR DIGITAL IDEAS TO LIFE</p>
              <p className="text-sm text-muted-foreground">Notre slogan reflète notre engagement à transformer vos idées en solutions digitales concrètes</p>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
};

export default AboutPage;
