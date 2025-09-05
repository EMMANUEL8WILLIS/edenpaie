
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">ROOTS INSIGHTS</h3>
            <p className="text-sm text-muted-foreground">
              Spécialiste des solutions de gestion financière pour entreprises 
              de toutes tailles.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Nos produits</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/logiciels" className="text-sm hover:text-primary transition-colors">
                  Jaspe
                </Link>
              </li>
              <li>
                <Link to="/logiciels" className="text-sm hover:text-primary transition-colors">
                  Rubis
                </Link>
              </li>
              <li>
                <Link to="/logiciels" className="text-sm hover:text-primary transition-colors">
                  Saphir
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm hover:text-primary transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm hover:text-primary transition-colors">
                  À propos
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <address className="text-sm text-muted-foreground not-italic">
              RESIDENCE SKY ROOF TOP<br />
              LA SABLIERE<br />
              LIBREVILLE GABON<br /><br />
              <a href="tel:+24176577109" className="hover:text-primary">+ 241 (0)76577109</a><br />
              <a href="mailto:contact@root-insights.org" className="hover:text-primary">contact@root-insights.org</a>
            </address>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} ROOTS INSIGHTS. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
