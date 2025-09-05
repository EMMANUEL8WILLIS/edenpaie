
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NavItem } from "./types";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface MobileMenuProps {
  navItems: NavItem[];
}

const MobileMenu = ({ navItems }: MobileMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div className="md:hidden">
      <Button 
        variant="ghost" 
        size="icon" 
        onClick={toggleMenu} 
        aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {isOpen && (
        <div className="absolute top-16 left-0 right-0 bg-white dark:bg-gray-900 shadow-lg py-4 px-6 z-50">
          <nav className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="text-sm font-medium hover:text-primary transition-colors py-2"
                onClick={toggleMenu}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 flex flex-col space-y-3 border-t">
              <Button variant="outline" size="sm" asChild>
                <Link to="/login" onClick={toggleMenu}>Se connecter</Link>
              </Button>
              <Button size="sm" asChild>
                <Link to="/register" onClick={toggleMenu}>S'inscrire</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
};

export default MobileMenu;
