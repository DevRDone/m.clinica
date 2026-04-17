import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const cases = [
  {
    id: 1,
    title: "Harmonização Facial",
    description: "Reestruturação de contornos para realçar a feminilidade.",
    afterImg: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=1200",
    beforeClasses: "filter contrast-75 brightness-95 saturate-50 blur-[1px]", // Faking the before
  },
  {
    id: 2,
    title: "Qualidade de Pele (Laser)",
    description: "Uniformização do tom e remoção de manchas e poros dilatados.",
    afterImg: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1200",
    beforeClasses: "filter contrast-50 brightness-90 saturate-50 blur-[2px]", // Faking the before
  },
  {
    id: 3,
    title: "Rejuvenescimento Global",
    description: "Bioestimuladores e tratamento focado no \"glow\" a longo prazo.",
    afterImg: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1200",
    beforeClasses: "filter contrast-75 brightness-[0.8] saturate-0", // Faking the before
  }
];

function SingleSlider({ caseData }: { caseData: typeof cases[0] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handlePointerDown = (e: React.PointerEvent | React.TouchEvent) => {
    setIsDragging(true);
    handleMove(e as any);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handlePointerMove = (e: React.PointerEvent | React.TouchEvent) => {
    if (!isDragging) return;
    handleMove(e as any);
  };

  const handleMove = (e: MouseEvent | TouchEvent) => {
    if (!containerRef.current) return;
    const { left, width } = containerRef.current.getBoundingClientRect();
    
    let clientX = 0;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
    } else {
      clientX = (e as unknown as MouseEvent).clientX;
    }

    const newPosition = ((clientX - left) / width) * 100;
    setPosition(Math.min(Math.max(newPosition, 0), 100));
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('pointerup', handlePointerUp);
      window.addEventListener('pointermove', handlePointerMove as any);
      window.addEventListener('touchend', handlePointerUp);
      window.addEventListener('touchmove', handlePointerMove as any);
    } else {
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointermove', handlePointerMove as any);
      window.removeEventListener('touchend', handlePointerUp);
      window.removeEventListener('touchmove', handlePointerMove as any);
    }
    return () => {
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointermove', handlePointerMove as any);
      window.removeEventListener('touchend', handlePointerUp);
      window.removeEventListener('touchmove', handlePointerMove as any);
    };
  }, [isDragging]);

  return (
    <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto h-full">
      <div className="text-center md:text-left min-h-[90px] xl:min-h-[85px]">
        <h3 className="text-2xl font-serif text-dark">{caseData.title}</h3>
        <p className="text-dark/70 font-light text-sm mt-2">{caseData.description}</p>
      </div>

      <div 
        className="relative w-full aspect-[4/3] sm:aspect-[16/9] rounded-[30px] overflow-hidden shadow-float group"
        ref={containerRef}
        onPointerDown={handlePointerDown}
        style={{ touchAction: 'none' }}
      >
        {/* After Image (Background) */}
        <div className="absolute inset-0 select-none pointer-events-none">
          <img 
            src={caseData.afterImg} 
            alt={`Resultado final - ${caseData.title}`} 
            className="w-full h-full object-cover"
            loading="lazy"
            draggable="false"
          />
          <div className="absolute top-6 right-6 px-3 py-1 bg-white/80 backdrop-blur-md rounded-full text-xs font-semibold text-dark shadow-sm">
            Depois
          </div>
        </div>

        {/* Before Image (Foreground, clipped) */}
        <div 
          className="absolute inset-0 overflow-hidden select-none pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img 
            src={caseData.afterImg} 
            alt={`Estado inicial - ${caseData.title}`} 
            className={`absolute inset-0 w-full h-full object-cover ${caseData.beforeClasses}`}
            loading="lazy"
            draggable="false"
          />
          <div className="absolute top-6 left-6 px-3 py-1 bg-white/80 backdrop-blur-md rounded-full text-xs font-semibold text-dark shadow-sm z-10">
            Antes
          </div>
        </div>

        {/* Slider Handle */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize flex items-center justify-center group-hover:scale-105 transition-[transform,opacity] duration-300 shadow-[0_0_15px_rgba(0,0,0,0.3)]"
          style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
        >
          <div className="slider-handle" aria-label="Arrastar para comparar antes e depois">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
              <path d="M18 8L22 12L18 16"/><path d="M6 8L2 12L6 16"/><line x1="2" y1="12" x2="22" y2="12"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}


export default function BeforeAfterSlider() {
  return (
    <section id="resultados" className="py-24 md:py-32 bg-background overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-surface rounded-bl-[100px] opacity-50" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <span className="inline-block py-1 px-3 mb-4 rounded-full text-xs font-medium text-primary tracking-widest uppercase">
            Prova Social
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-dark mb-6">
            Sutileza que <br/><span className="italic text-primary">transforma.</span>
          </h2>
          <p className="text-dark/70 font-light">
            Compare a nossa evolução clínica. Arraste as guias para interagir com casos reais (simulados) do nosso portfólio, focados na naturalidade.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-8">
          {cases.map((caseData, idx) => (
            <motion.div
              key={caseData.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] as any }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <SingleSlider caseData={caseData} />
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
