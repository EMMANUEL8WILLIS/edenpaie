
import { useEffect, useState } from "react";
import { Clock, Calendar, User, Network } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

interface AppFooterProps {
  className?: string;
}

export function AppFooter({ className }: AppFooterProps) {
  const [currentDateTime, setCurrentDateTime] = useState(new Date());
  const [ipAddress, setIpAddress] = useState<string>("-");
  const [macAddress, setMacAddress] = useState<string>("-");
  
  // Mise à jour de l'heure chaque minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 60000);
    
    return () => clearInterval(timer);
  }, []);
  
  // Récupération de l'adresse IP (simulation)
  useEffect(() => {
    // Dans une application réelle, vous pourriez utiliser une API comme ipify
    const fetchIpAddress = async () => {
      try {
        const response = await fetch('https://api.ipify.org?format=json');
        const data = await response.json();
        setIpAddress(data.ip);
      } catch (error) {
        console.error('Erreur lors de la récupération de l\'adresse IP:', error);
        setIpAddress("Non disponible");
      }
    };
    
    fetchIpAddress();
    
    // Pour l'adresse MAC, il n'est généralement pas possible de l'obtenir via le navigateur
    // pour des raisons de sécurité et de confidentialité
    // Nous utilisons donc une valeur simulée
    setMacAddress("XX:XX:XX:XX:XX:XX");
  }, []);
  
  return (
    <div className={cn(
      "border-t bg-gray-50 text-gray-600 text-sm py-2",
      className
    )}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>
              {format(currentDateTime, 'dd MMMM yyyy à HH:mm', { locale: fr })}
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <User className="h-4 w-4" />
            <span>Utilisateur: Admin</span>
          </div>
          
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>Exercice: 2025 | Période: Avril</span>
          </div>
          
          <div className="flex items-center gap-2">
            <Network className="h-4 w-4" />
            <span className="truncate">IP: {ipAddress} | MAC: {macAddress}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
