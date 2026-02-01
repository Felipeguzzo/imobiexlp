import { Instagram, Linkedin, Facebook } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-100 py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <img src="/logo-imobiex.png" alt="ImobIEX Logo" className="h-8 w-auto object-contain" />
          </div>
          
          <div className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} IEX Solutions. Todos os direitos reservados.
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-400 hover:text-accent transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-slate-400 hover:text-accent transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="text-slate-400 hover:text-accent transition-colors"><Facebook className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};
