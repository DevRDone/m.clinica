
import { motion } from 'framer-motion';
import { Sparkles, Droplets, Smile, Zap } from 'lucide-react';

const services = [
  {
    id: 1,
    title: "Harmonização Facial",
    description: "Equilíbrio estrutural do rosto com preenchedores e toxina botulínica, respeitando a anatomia e a naturalidade.",
    icon: Smile,
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    title: "Bioestimuladores",
    description: "Estímulo profundo de colágeno para máxima firmeza e qualidade da pele, focando em rejuvenescimento a longo prazo.",
    icon: Droplets,
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    title: "Tecnologia a Laser",
    description: "Tratamentos precisos para manchas, vasos e textura, com rápida recuperação clínica.",
    icon: Zap,
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 4,
    title: "Skin Quality",
    description: "Hidratação injetável e microagulhamento robótico para um \"glow\" permanente e poros invisíveis.",
    icon: Sparkles,
    image: "https://images.unsplash.com/photo-1552046122-03184de85e08?auto=format&fit=crop&q=80&w=800",
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any } }
};

export default function ServicesGrid() {
  return (
    <section id="procedimentos" className="py-24 md:py-32 bg-surface">
      <div className="container mx-auto px-6 max-w-7xl">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4 font-serif text-dark">
              Nossa <span className="italic text-primary">Expertise</span>
            </h2>
            <p className="text-dark/70 font-light leading-relaxed">
              Intervenções minimamente invasivas que priorizam resultados excepcionais. Não seguimos padrões, criamos protocolos sob medida para a sua estrutura.
            </p>
          </div>
          <a href="#agendar" className="group flex items-center text-primary font-medium hover:text-dark transition-colors">
            Ver portfólio completo
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path>
            </svg>
          </a>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => (
            <motion.div 
              key={service.id} 
              variants={itemVariants}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-float transition-all duration-500 ease-out flex flex-col h-full border border-dark/5"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/20 to-transparent" />
                <div className="absolute top-4 left-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-primary">
                  <service.icon className="w-5 h-5" />
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-serif text-xl mb-3 text-dark group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-sm text-dark/70 font-light leading-relaxed mb-6 flex-grow">{service.description}</p>
                <div className="flex items-center text-xs font-medium text-dark/50 group-hover:text-primary uppercase tracking-widest transition-colors mt-auto">
                  Saber mais
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
