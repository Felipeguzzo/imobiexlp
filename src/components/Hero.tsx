import { useState } from 'react';
import { ArrowRight, CircleCheck, Play } from 'lucide-react';
import { DemoModal } from './DemoModal';

export const Hero = () => {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-gradient-to-b from-primary-50 to-white">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      
      <div className="container mx-auto px-4 md:px-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-8 animate-fade-in-up">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
          </span>
          Nova Era do Imobiliário
        </div>
        
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-primary-900 mb-8 max-w-5xl mx-auto leading-[1.1] animate-fade-in-up [animation-delay:200ms]">
          Crie seu Próprio <span className="text-accent relative inline-block">
              Portal de Imóveis
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-accent/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" />
              </svg>
          </span> e Fature com Assinaturas
        </h1>
        
        <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up [animation-delay:400ms]">
          Plataforma White Label completa: Importação automática de XML, SEO nativo e CRM integrado para seus anunciantes. Tenha a tecnologia dos grandes players com a sua marca.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up [animation-delay:600ms]">
          <a href="#contato" className="group w-full sm:w-auto px-8 py-4 bg-accent text-white font-bold text-lg rounded-xl shadow-xl shadow-accent/20 hover:bg-accent-hover transition-all flex items-center justify-center gap-2 hover:-translate-y-1">
            Quero montar meu Portal
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          
          <button 
            onClick={() => setIsDemoOpen(true)}
            className="group w-full sm:w-auto px-8 py-4 bg-white text-slate-700 font-bold text-lg rounded-xl border border-slate-200 hover:border-accent hover:text-accent transition-all flex items-center justify-center gap-2"
          >
            <Play className="w-5 h-5 fill-current" />
            Ver Demonstração Ao Vivo
          </button>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-6 md:gap-10 text-sm font-medium text-slate-500 animate-fade-in-up [animation-delay:800ms]">
           <div className="flex items-center gap-2">
             <CircleCheck className="w-5 h-5 text-accent" />
             <span>Setup Instantâneo</span>
           </div>
           <div className="flex items-center gap-2">
             <CircleCheck className="w-5 h-5 text-accent" />
             <span>Migração Gratuita</span>
           </div>
           <div className="flex items-center gap-2">
             <CircleCheck className="w-5 h-5 text-accent" />
             <span>Suporte Humanizado</span>
           </div>
        </div>
      </div>

      <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
    </section>
  );
};
