import { useState } from 'react';
import { motion } from 'framer-motion';

export default function LuxuryForm() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Mock API call
    setTimeout(() => setFormState('success'), 1500);
  };

  return (
    <section id="agendar" className="py-24 md:py-32 bg-dark text-white relative overflow-hidden">
      {/* Aesthetic ambient backgrounds */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-[100px]" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        
        <div>
          <h2 className="text-3xl md:text-5xl font-serif mb-6 leading-tight">
            Pronta para iniciar <br />a sua <span className="italic text-accent">jornada?</span>
          </h2>
          <p className="text-white/60 font-light text-lg mb-10 max-w-md">
            Agende uma avaliação minuciosa com nossos especialistas. Cada detalhe da sua face será estudado com cuidado botânico e precisão médica.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4 border-l border-white/20 pl-4">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </div>
              <div>
                <p className="text-sm text-white/50">Contato Direto</p>
                <p className="font-medium">+55 (11) 99999-9999</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 border-l border-white/20 pl-4">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <div>
                <p className="text-sm text-white/50">Localização Privilegiada</p>
                <p className="font-medium">Av. Faria Lima, 1234 - Itaim Bibi</p>
              </div>
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-dark p-8 md:p-12 rounded-[40px] relative"
        >
          {formState === 'success' ? (
            <div className="flex flex-col items-center justify-center text-center py-12">
              <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <h3 className="text-2xl font-serif mb-2">Avaliação Solicitada</h3>
              <p className="text-white/60 font-light">Nossa concierge entrará em contato em breve para confirmar seu horário.</p>
              <button 
                onClick={() => setFormState('idle')}
                className="mt-8 text-sm text-white/50 hover:text-white transition-colors border-b border-white/30 pb-1"
              >
                Fazer novo agendamento
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="space-y-1 relative pt-2">
                <input 
                  type="text" 
                  id="name" 
                  required
                  placeholder=" "
                  className="peer w-full bg-transparent border-b border-white/20 px-0 py-3 text-white placeholder-transparent focus:outline-none focus:border-white transition-colors"
                />
                <label 
                  htmlFor="name" 
                  className="absolute left-0 top-0 text-white/50 text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-5 peer-focus:top-0 peer-focus:text-xs peer-focus:text-white/70"
                >
                  Nome completo
                </label>
              </div>

              <div className="space-y-1 relative pt-2">
                <input 
                  type="tel" 
                  id="phone" 
                  required
                  placeholder=" "
                  className="peer w-full bg-transparent border-b border-white/20 px-0 py-3 text-white placeholder-transparent focus:outline-none focus:border-white transition-colors"
                />
                <label 
                  htmlFor="phone" 
                  className="absolute left-0 top-0 text-white/50 text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-5 peer-focus:top-0 peer-focus:text-xs peer-focus:text-white/70"
                >
                  WhatsApp
                </label>
              </div>

              <div className="space-y-1 relative pt-2">
                <select 
                  id="interest" 
                  required
                  className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white/80 focus:outline-none focus:border-white transition-colors appearance-none"
                >
                  <option value="" disabled selected hidden>Interesse principal</option>
                  <option value="harmonizacao" className="bg-dark">Harmonização Facial</option>
                  <option value="pele" className="bg-dark">Qualidade de Pele</option>
                  <option value="laser" className="bg-dark">Tecnologia Laser</option>
                  <option value="consultoria" className="bg-dark">Consultoria Geral</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-white/50 mt-2">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={formState === 'submitting'}
                className="mt-6 w-full py-4 bg-white text-dark font-medium rounded-full hover:bg-white/90 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {formState === 'submitting' ? 'Enviando...' : 'Solicitar Horário'}
              </button>
              
              <p className="text-xs text-center text-white/40 mt-2">
                Seus dados estão seguros. Não enviamos spam.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
