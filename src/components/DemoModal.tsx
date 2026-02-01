import { useState, useEffect } from 'react';
import { X, Send, Phone, User, Mail, Lock } from 'lucide-react';

const DEMO_URL = 'https://imobiex.vercel.app/';

interface DemoModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const DemoModal = ({ isOpen, onClose }: DemoModalProps) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        whatsapp: ''
    });

    const [utmParams, setUtmParams] = useState({
         utm_source: '',
         utm_medium: '',
         utm_campaign: ''
    });

    const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        const query = new URLSearchParams(window.location.search);
        setUtmParams({
            utm_source: query.get('utm_source') || '',
            utm_medium: query.get('utm_medium') || '',
            utm_campaign: query.get('utm_campaign') || ''
        });
    }, []);

    if (!isOpen) return null;

    const formatPhoneNumber = (value: string) => {
        const clean = value.replace(/\D/g, '');
        const truncated = clean.substring(0, 11);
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
            setErrorMessage('Por favor, preencha todos os campos.');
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
            message: "Lead capturado via Gate de Demonstração",
            objective: "Acessar Demo Online",
            source: "landing_page_imobiex_demo_gate",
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
                // Redirect on success
                window.location.href = DEMO_URL;
            } else {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error || 'Erro ao liberar acesso.');
            }
        } catch (error: any) {
            console.error(error);
            setErrorMessage(error.message || 'Ocorreu um erro inesperado.');
            setStatus('error');
        }
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-primary-900/80 backdrop-blur-sm" onClick={onClose}></div>

            {/* Modal Content */}
            <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 md:p-8 animate-in fade-in zoom-in-95 duration-200">
                <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors">
                    <X className="w-6 h-6" />
                </button>

                <div className="mb-6">
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                        <Lock className="w-6 h-6 text-accent" />
                    </div>
                    <h2 className="text-2xl font-bold text-primary-900 mb-2">Acesse o Portal de Testes</h2>
                    <p className="text-slate-600 text-sm">
                        Preencha seus dados para liberar o acesso imediato ao ambiente de demonstração.
                    </p>
                </div>

                {status === 'error' && (
                    <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">
                        {errorMessage}
                    </div>
                )}

                <form className="space-y-4" onSubmit={handleSubmit}>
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

                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input 
                            required
                            type="email" 
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all placeholder:text-slate-300" 
                            placeholder="Seu e-mail corporativo" 
                            disabled={status === 'loading'}
                        />
                    </div>

                    <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input 
                            required
                            type="tel" 
                            name="whatsapp"
                            value={formData.whatsapp}
                            onChange={handlePhoneChange}
                            className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all placeholder:text-slate-300" 
                            placeholder="Seu WhatsApp" 
                            maxLength={15}
                            disabled={status === 'loading'}
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={status === 'loading'}
                        className="w-full bg-accent text-white font-bold py-3.5 rounded-lg shadow-lg hover:bg-accent-hover active:scale-[0.99] transition-all flex items-center justify-center gap-2 mt-2 group"
                    >
                        {status === 'loading' ? (
                            'Liberando acesso...'
                        ) : (
                            <>
                                Acessar Demonstração
                                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </>
                        )}
                    </button>
                    
                    <p className="text-[10px] text-center text-slate-400 mt-4">
                        Ao continuar você concorda com nossa política de privacidade. O acesso é liberado instantaneamente.
                    </p>
                </form>
            </div>
        </div>
    );
};
