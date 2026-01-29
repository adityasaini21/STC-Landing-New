import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '@/assets/USeThisTwo.png';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#why-us', label: 'Why Choose Us' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

// ✅ WhatsApp helper (reuse everywhere)
const openWhatsApp = () => {
  window.open(
    'https://wa.me/918423798699?text=Hello%2C%20I%20am%20interested%20in%20your%20insurance%20and%20financial%20services',
    '_blank'
  );
};

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-card/95 backdrop-blur-md shadow-medium py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-2"
        >
          <img
            src={logo}
            alt="STC Wealth Care"
            className="
              h-12 
              md:h-24
              w-auto 
              object-contain 
              transition-transform 
              duration-300 
              hover:scale-105
            "
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`text-sm font-medium transition-colors hover:text-secondary ${
                isScrolled ? 'text-foreground' : 'text-primary'
              }`}
            >
              {link.label}
            </a>
          ))}

          {/* ✅ WhatsApp Button */}
          <Button
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold px-6"
            onClick={openWhatsApp}
          >
            Get Consultation
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 text-primary"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-card/98 backdrop-blur-md shadow-large border-t border-border">
          <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-foreground font-medium py-2 hover:text-secondary transition-colors"
              >
                {link.label}
              </a>
            ))}

            {/* ✅ WhatsApp Button (Mobile) */}
            <Button
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold mt-2"
              onClick={() => {
                openWhatsApp();
                setIsMobileMenuOpen(false);
              }}
            >
              Get Consultation
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};
