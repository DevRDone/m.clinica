

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-white/10 text-white/70 py-16">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
             <a href="#" className="font-serif text-2xl tracking-wide font-medium text-white block mb-6">
                M<span className="italic text-accent">.</span>C
             </a>
             <p className="font-light text-sm max-w-sm mb-6">
               Clínica de Estética Avançada dedicada a realçar belezas singulares através de ciência, segurança e bom gosto.
             </p>
             <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-dark transition-colors" aria-label="Instagram">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </a>
             </div>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-6">Links Rápidos</h4>
            <ul className="space-y-3 text-sm font-light">
              <li><a href="#procedimentos" className="hover:text-white transition-colors">Procedimentos</a></li>
              <li><a href="#resultados" className="hover:text-white transition-colors">Resultados</a></li>
              <li><a href="#depoimentos" className="hover:text-white transition-colors">A Experiência</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-6">Legal</h4>
            <ul className="space-y-3 text-sm font-light">
              <li><a href="#" className="hover:text-white transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-white transition-colors">CRO-SP: 00000</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-light">
          <p>&copy; {new Date().getFullYear()} M.Clinica. Todos os direitos reservados.</p>
          <p>
            Desenvolvido com sofisticação.
          </p>
        </div>
      </div>
    </footer>
  );
}
