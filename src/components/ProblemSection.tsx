import React from 'react';
import { TriangleAlert, MonitorOff, Database } from 'lucide-react';

export const ProblemSection = () => {
  return (
    <section id="problema" className="py-20 md:py-32 bg-white relative overflow-hidden">
        {/* Decorative background circle */}
        <div className="absolute -left-20 top-20 w-96 h-96 bg-red-50 rounded-full blur-[100px] -z-10 opacity-60"></div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-primary-900 mb-6">
            Seu Negócio, <span className="text-red-600">Suas Regras</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Defina seus planos de assinatura, venda destaques ou cobre por leads gerados. Você tem controle total da monetização.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <ProblemCard 
            icon={<MonitorOff className="w-10 h-10 text-red-500" />}
            title="Tecnologia Amadora"
            description="Portais com cara de 'blog Wordpress' que não passam a credibilidade necessária para cobrar mensalidades de grandes imobiliárias."
          />
          <ProblemCard 
            icon={<TriangleAlert className="w-10 h-10 text-red-500" />}
            title="O Pesadelo da Importação"
            description="Perder anunciantes porque seu sistema trava ou não consegue ler corretamente os arquivos XML dos diferentes CRMs do mercado."
          />
          <ProblemCard 
            icon={<Database className="w-10 h-10 text-red-500" />}
            title="Alta Taxa de Cancelamento"
            description="Anunciantes que abandonam seu portal no 2º mês porque não têm um painel (CRM) para ver os leads chegando e perceber valor."
          />
        </div>
      </div>
    </section>
  );
};

const ProblemCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="group p-8 rounded-2xl bg-white border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-red-500/10 hover:border-red-100 transition-all duration-300">
    <div className="mb-6 p-4 rounded-xl bg-red-50 w-fit group-hover:bg-red-100 transition-colors">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-primary-900 mb-3">{title}</h3>
    <p className="text-slate-600 leading-relaxed text-sm md:text-base">{description}</p>
  </div>
);
