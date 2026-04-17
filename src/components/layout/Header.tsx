import { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "py-4 glass border-b border-white/20" : "py-6 bg-transparent"
      )}
    >
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        
        {/* Logo */}
        <a href="#" className="font-serif text-2xl tracking-wide font-medium">
          M<span className="text-primary italic">.</span>C<span className="hidden sm:inline">linica</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#procedimentos" className="text-sm font-medium hover:text-primary transition-colors">Procedimentos</a>
          <a href="#resultados" className="text-sm font-medium hover:text-primary transition-colors">Resultados</a>
          <a href="#depoimentos" className="text-sm font-medium hover:text-primary transition-colors">A Experiência</a>
          <a 
            href="#agendar" 
            className="px-6 py-2.5 rounded-full bg-dark text-white text-sm font-medium hover:bg-primary transition-all shadow-md active:scale-95"
          >
            Agendar Avaliação
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 -mr-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div 
        className={cn(
          "md:hidden absolute top-full left-0 right-0 glass-dark transition-all duration-300 overflow-hidden flex flex-col items-center",
          mobileMenuOpen ? "max-h-96 py-8 border-b border-white/10" : "max-h-0 border-b-0"
        )}
      >
        <a href="#procedimentos" className="py-3 text-sm font-medium text-white/80 hover:text-white" onClick={() => setMobileMenuOpen(false)}>Procedimentos</a>
        <a href="#resultados" className="py-3 text-sm font-medium text-white/80 hover:text-white" onClick={() => setMobileMenuOpen(false)}>Resultados</a>
        <a href="#depoimentos" className="py-3 text-sm font-medium text-white/80 hover:text-white" onClick={() => setMobileMenuOpen(false)}>A Experiência</a>
        <a 
          href="#agendar" 
          onClick={() => setMobileMenuOpen(false)}
          className="mt-4 px-8 py-3 rounded-full bg-white text-dark text-sm font-medium active:scale-95 transition-transform"
        >
          Agendar Avaliação
        </a>
      </div>
    </header>
  );
}
