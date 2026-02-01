import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 ${isScrolled ? 'glass-header py-4' : 'bg-transparent py-6'} transition-all duration-300`}>
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-1 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
             <img src="/logo-imobiex.png" alt="ImobIEX Logo" className="h-10 w-auto object-contain" />
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
           <a href="#problema" className="hover:text-primary-900 transition-colors">Por que ImobIEX?</a>
           <a href="#solucao" className="hover:text-primary-900 transition-colors">Funcionalidades</a>
           <a href="#contato" className="px-6 py-2.5 bg-primary-900 text-white rounded-lg hover:bg-primary-900/90 transition-all shadow-lg hover:shadow-primary-900/20 active:transform active:scale-95">
             Agendar Demo
           </a>
        </nav>

        <button className="md:hidden text-primary-900" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>

         {/* Mobile Menu */}
         {isMobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white border-b shadow-xl p-4 flex flex-col gap-4 md:hidden animate-in slide-in-from-top-2">
            <a href="#problema" className="text-sm font-medium p-2 hover:bg-slate-50 rounded" onClick={() => setIsMobileMenuOpen(false)}>Por que ImobIEX?</a>
            <a href="#solucao" className="text-sm font-medium p-2 hover:bg-slate-50 rounded" onClick={() => setIsMobileMenuOpen(false)}>Funcionalidades</a>
            <a href="#contato" className="text-sm font-medium text-accent p-2 hover:bg-accent/5 rounded" onClick={() => setIsMobileMenuOpen(false)}>Agendar Demo</a>
          </div>
         )}
      </div>
    </header>
  );
};
