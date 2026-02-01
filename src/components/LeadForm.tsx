import { useState, useEffect } from 'react';
import { Send, Phone, User, Mail, Building2, CheckCircle2, AlertCircle } from 'lucide-react';

export const LeadForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        whatsapp: '',
        company_name: ''
    });

    const [utmParams, setUtmParams] = useState({
         utm_source: '',
         utm_medium: '',
         utm_campaign: ''
    });

    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        const query = new URLSearchParams(window.location.search);
        setUtmParams({
            utm_source: query.get('utm_source') || '',
            utm_medium: query.get('utm_medium') || '',
            utm_campaign: query.get('utm_campaign') || ''
        });
    }, []);

    const formatPhoneNumber = (value: string) => {
        // Remove all non-numeric characters
        const clean = value.replace(/\D/g, '');
        
        // Limit to 11 digits (DD + 9 digits)
        const truncated = clean.substring(0, 11);

        // Apply mask (DD) 99999-9999
        if (truncated.length > 2) {
             let formatted = `(${truncated.substring(0, 2)})`;
             if (truncated.length > 7) {
                 formatted += ` ${truncated.substring(2, 7)}-${truncated.substring(7)}`;
             } else {
                 formatted += ` ${truncated.substring(2)}`;
             }
             return formatted;
        }
        
        return truncated;
    };

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const formatted = formatPhoneNumber(e.target.value);
        setFormData(prev => ({ ...prev, whatsapp: formatted }));
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if(!formData.name || !formData.email || !formData.whatsapp) {
            setErrorMessage('Por favor, preencha todos os campos obrigatórios.');
            setStatus('error');
            return;
        }

        setStatus('loading');
        setErrorMessage('');

        const cleanWhatsapp = formData.whatsapp.replace(/\D/g, '');

        const payload = {
            company_slug: "iex-solutions",
            name: formData.name,
            email: formData.email,
            whatsapp: cleanWhatsapp,
            message: `Lead capturado via LP ImobIEX. Imobiliária: ${formData.company_name}`,
            source: "landing_page_imobiex",
            utm_source: utmParams.utm_source,
            utm_medium: utmParams.utm_medium,
            utm_campaign: utmParams.utm_campaign
        };

        try {
            const response = await fetch('https://qneufxclaisozcoyuexb.supabase.co/functions/v1/lead-intake', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                setStatus('success');
            } else {
                if (response.status === 403) {
                     console.warn("CORS Error detected. This is expected on localhost if the backend doesn't whitelist it. Please check the network tab.");
                }
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error || 'Erro ao enviar formulário. Tente novamente.');
            }
        } catch (error: any) {
            console.error(error);
            setErrorMessage(error.message || 'Ocorreu um erro inesperado.');
            setStatus('error');
        }
    };

    if (status === 'success') {
        return (
            <section id="contato" className="py-20 md:py-32 bg-slate-50">
                <div className="container mx-auto px-4 md:px-6">
                     <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl p-12 text-center">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle2 className="w-8 h-8 text-green-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-primary-900 mb-4">Solicitação Recebida!</h3>
                        <p className="text-slate-600 mb-8">
                            Agradecemos seu interesse na ImobIEX. Nossa equipe comercial entrará em contato em breve pelo WhatsApp ou E-mail informados.
                        </p>
                        <button 
                            onClick={() => {
                                setStatus('idle');
                                setFormData({ name: '', email: '', whatsapp: '', company_name: '' });
                            }}
                            className="text-accent font-medium hover:underline"
                        >
                            Voltar para o site
                        </button>
                     </div>
                </div>
            </section>
        )
    }

  return (
    <section id="contato" className="py-20 md:py-32 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
            
            {/* Left Side (Visual/Benefits) */}
            <div className="md:w-2/5 bg-primary-900 p-10 text-white flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-6">Pronto para escalar?</h3>
                    <p className="text-slate-300 mb-8">
                        Entre para a lista de espera e garanta uma condição exclusiva de lançamento.
                    </p>
                    <ul className="space-y-4 text-sm text-slate-300">
                        <li className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-white text-xs font-bold">1</span>
                            Análise gratuita do seu site atual
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-white text-xs font-bold">2</span>
                            Demonstração personalizada
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-white text-xs font-bold">3</span>
                            Setup prioritário
                        </li>
                    </ul>
                </div>
                <div className="mt-12 relative z-10">
                    <div className="text-xs text-slate-400 uppercase tracking-widest mb-1">Contato Direto</div>
                    <div className="font-semibold text-lg hover:text-accent transition-colors cursor-pointer">comercial@imobiex.com</div>
                </div>
            </div>

            {/* Right Side (Form) */}
            <div className="md:w-3/5 p-10">
                <div className="mb-0">
                    <h2 className="text-2xl font-bold text-primary-900 mb-2">Leve essa tecnologia para sua região</h2>
                    <p className="text-slate-500 text-sm mb-6">Preencha os dados abaixo para falar com um consultor.</p>
                </div>

                {status === 'error' && (
                    <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-lg flex items-center gap-2 text-sm">
                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                        {errorMessage}
                    </div>
                )}

                <form className="space-y-5" onSubmit={handleSubmit}>
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">Nome Completo *</label>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input 
                                required
                                type="text" 
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all placeholder:text-slate-300" 
                                placeholder="Seu nome" 
                                disabled={status === 'loading'}
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">Email Corporativo *</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input 
                                required
                                type="email" 
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all placeholder:text-slate-300" 
                                placeholder="voce@imobiliaria.com" 
                                disabled={status === 'loading'}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                         <div className="space-y-1">
                            <label className="text-sm font-medium text-slate-700">WhatsApp *</label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <input 
                                    required
                                    type="tel" 
                                    name="whatsapp"
                                    value={formData.whatsapp}
                                    onChange={handlePhoneChange}
                                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all placeholder:text-slate-300" 
                                    placeholder="(99) 99999-9999" 
                                    maxLength={15}
                                    disabled={status === 'loading'}
                                />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-slate-700">Nome da Imobiliária</label>
                            <div className="relative">
                                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <input 
                                    type="text" 
                                    name="company_name"
                                    value={formData.company_name}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all placeholder:text-slate-300" 
                                    placeholder="Nome da empresa" 
                                    disabled={status === 'loading'}
                                />
                            </div>
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        disabled={status === 'loading'}
                        className="w-full bg-primary-900 text-white font-bold py-4 rounded-lg shadow-lg hover:bg-primary-900/90 active:scale-[0.99] transition-all flex items-center justify-center gap-2 mt-4 group disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {status === 'loading' ? (
                            <>Enviando...</>
                        ) : (
                            <>
                                Falar com Especialista em Portais
                                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </>
                        )}
                    </button>
                    
                    <p className="text-xs text-center text-slate-400 mt-4">
                        Seus dados estão protegidos. Não enviamos spam.
                    </p>
                </form>
            </div>
        </div>
      </div>
    </section>
  );
};
