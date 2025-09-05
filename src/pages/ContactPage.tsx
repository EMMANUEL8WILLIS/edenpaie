
import { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const ContactPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen">
      <Header />
      
      <section className="pt-32 pb-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <span className="bg-primary/10 text-primary text-sm font-medium py-1 px-3 rounded-full">
              Contact
            </span>
            <h1 className="text-4xl font-bold mt-4 mb-6">Contactez-nous</h1>
            <p className="text-lg text-muted-foreground">
              Besoin d'information sur nos solutions ? Notre équipe est à votre disposition pour vous accompagner.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-soft p-8">
              <h2 className="text-2xl font-semibold mb-6">Coordonnées</h2>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="w-5 h-5 text-primary mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-medium mb-2">Adresse</h3>
                    <p className="text-muted-foreground">
                      RESIDENCE SKY ROOF TOP<br />
                      LA SABLIERE<br />
                      LIBREVILLE GABON
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Phone className="w-5 h-5 text-primary mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-medium mb-2">Téléphone</h3>
                    <p className="text-muted-foreground">
                      Téléphone principal: <a href="tel:+24176577109" className="hover:text-primary">+ 241 (0)76577109</a><br />
                      Téléphone secondaire: <a href="tel:+24162748625" className="hover:text-primary">+ 241 (0)62748625</a><br />
                      Autre téléphone: <a href="tel:+24174131567" className="hover:text-primary">+ 241 (0)74131567</a>
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Mail className="w-5 h-5 text-primary mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-medium mb-2">Email</h3>
                    <p className="text-muted-foreground">
                      <a href="mailto:contact@root-insights.org" className="hover:text-primary">contact@root-insights.org</a>
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Clock className="w-5 h-5 text-primary mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-medium mb-2">Horaires d'ouverture</h3>
                    <p className="text-muted-foreground">
                      Lundi - Vendredi: 8h00 - 17h00<br />
                      Samedi: 9h00 - 12h00<br />
                      Dimanche: Fermé
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-soft p-8">
              <h2 className="text-2xl font-semibold mb-6">Envoyez-nous un message</h2>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">Nom</label>
                    <input 
                      type="text" 
                      id="name" 
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" 
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" 
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">Sujet</label>
                  <input 
                    type="text" 
                    id="subject" 
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" 
                    placeholder="Sujet de votre message"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                  <textarea 
                    id="message" 
                    rows={5} 
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" 
                    placeholder="Votre message"
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90 text-white font-medium px-6 py-3 rounded-lg transition-colors flex items-center justify-center"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Envoyer le message
                </button>
              </form>
            </div>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-semibold mb-6 text-center">Notre localisation</h2>
            <div className="rounded-xl overflow-hidden shadow-soft h-[400px]">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1982.1299776815362!2d9.4680423!3d0.3867276!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x107f3b5d25b0fce9%3A0x819bb57a9d3ca63a!2sLA%20SABLIERE%2C%20Libreville%2C%20Gabon!5e0!3m2!1sfr!2s!4v1597850301616!5m2!1sfr!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Carte ROOTS INSIGHTS"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
};

export default ContactPage;
