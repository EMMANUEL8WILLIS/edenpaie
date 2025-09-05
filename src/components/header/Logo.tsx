
import { Link } from "react-router-dom";

interface LogoProps {
  productName?: string;
  gamme?: string;
}

const Logo = ({ productName, gamme }: LogoProps) => {
  return (
    <Link to="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
      {productName && (
        <div className="flex items-center">
          <span className="text-lg font-medium">EDEN PAIE</span>
          {gamme && <span className="text-sm text-muted-foreground ml-2">{gamme}</span>}
        </div>
      )}
    </Link>
  );
};

export default Logo;
