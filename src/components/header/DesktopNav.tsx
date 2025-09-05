
import { Link } from "react-router-dom";
import { NavItem } from "./types";

interface DesktopNavProps {
  navItems: NavItem[];
}

const DesktopNav = ({ navItems }: DesktopNavProps) => {
  return (
    <nav className="hidden md:flex items-center space-x-6">
      {navItems.map((item) => (
        <Link
          key={item.name}
          to={item.path}
          className="text-sm font-medium hover:text-primary transition-colors"
        >
          {item.name}
        </Link>
      ))}
    </nav>
  );
};

export default DesktopNav;
