
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import Logo from './header/Logo';
import DesktopNav from './header/DesktopNav';
import UserMenu from './header/UserMenu';
import MobileMenu from './header/MobileMenu';
import { NavItem } from './header/types';

interface HeaderProps {
  productName?: string;
  gamme?: string;
}

const Header = ({ productName, gamme }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems: NavItem[] = [
    { name: 'Accueil', path: '/' },
    { name: 'Nos Logiciels', path: '/logiciels' },
    { name: 'Nos Gammes', path: '/gammes' },
    { name: 'À Propos', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 py-3 transition-all duration-300 backdrop-blur-sm',
        isScrolled ? 'bg-white/80 dark:bg-gray-900/80 shadow-soft' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Logo productName={productName} gamme={gamme} />
        
        {/* Navigation - Desktop */}
        <DesktopNav navItems={navItems} />
        
        {/* Auth Buttons or User Menu */}
        <UserMenu />
        
        {/* Hamburger Menu - Mobile */}
        <MobileMenu navItems={navItems} />
      </div>
    </header>
  );
};

export default Header;
