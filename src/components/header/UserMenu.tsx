
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const UserMenu = () => {
  return (
    <div className="hidden md:flex items-center space-x-3">
      <Button variant="outline" size="sm" asChild>
        <Link to="/demo">Démo</Link>
      </Button>
      <Button size="sm" asChild>
        <Link to="/auth">Connexion</Link>
      </Button>
    </div>
  );
};

export default UserMenu;
