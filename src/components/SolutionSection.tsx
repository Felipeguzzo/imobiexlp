import { Zap, Layout, Users } from 'lucide-react';

export const SolutionSection = () => {
  return (
    <section id="solucao" className="py-20 md:py-32 bg-primary-900 text-white relative isolate overflow-hidden">
       {/* Background Effects */}
       <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.primary.900),theme(colors.slate.950))] opacity-20" />
       <div className="absolute right-0 top-0 -z-10 transform-gpu blur-3xl" aria-hidden="true">
          <div className="aspect-[1108/632] w-[69.25rem] bg-gradient-to-r from-primary-900 to-accent opacity-20" 
             style={{ clipPath: 'polygon(73.6% 51.7%, 91.7% 11.8%, 100% 46.4%, 97.4% 82.2%, 92.5% 84.9%, 75.7% 64%, 55.3% 47.5%, 46.5% 49.4%, 45% 62.9%, 50.3% 87.2%, 21.3% 64.1%, 0.1% 100%, 5.4% 51.1%, 21.4% 63.9%, 58.9% 0.2%, 73.6% 51.7%)' }}
          />
        </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold tracking-wide uppercase text-sm">Diferenciais ImobIEX</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-6">A Plataforma Definitiva</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg hover:text-slate-300 transition-colors">
            Desenvolvido para imobiliárias que buscam alta performance e não apenas "mais um site".
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
            <div className="relative z-10">
                <div className="w-14 h-14 bg-primary-950 rounded-xl flex items-center justify-center mb-6 border border-white/5 shadow-inner">
                    <Zap className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Importador XML Universal</h3>
                <p className="text-slate-400 leading-relaxed">
                    Encha seu portal de imóveis em minutos. Conecte o feed XML de qualquer imobiliária e mantenha seu estoque atualizado automaticamente.
                </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
             <div className="relative z-10">
                <div className="w-14 h-14 bg-primary-950 rounded-xl flex items-center justify-center mb-6 border border-white/5 shadow-inner">
                    <Layout className="w-7 h-7 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">SEO de Alta Performance</h3>
                <p className="text-slate-400 leading-relaxed">
                    Arquitetura desenhada para indexar milhões de páginas e dominar as buscas locais no Google, desbancando a concorrência.
                </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
            <div className="relative z-10">
                <div className="w-14 h-14 bg-primary-950 rounded-xl flex items-center justify-center mb-6 border border-white/5 shadow-inner">
                    <Users className="w-7 h-7 text-green-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">CRM para seus Anunciantes</h3>
                <p className="text-slate-400 leading-relaxed">
                   Não venda apenas espaço. Ofereça um painel de gestão completo para as imobiliárias e corretores que anunciarem com você.
                </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
