import { motion } from 'framer-motion';

const locations = [
  {
    id: 1,
    name: 'Unidade Centro',
    address: 'Av. Paulista, 1000 - Bela Vista',
    city: 'São Paulo - SP',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 2,
    name: 'Unidade Sul',
    address: 'Av. Brigadeiro Faria Lima, 2000',
    city: 'São Paulo - SP',
    image: 'https://images.unsplash.com/photo-1542887800-faca0261c9e1?auto=format&fit=crop&q=80&w=800'
  },
];

export default function Locations() {
  return (
    <section id="unidades" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-serif text-dark mb-4">Nossas Unidades</h2>
          <p className="text-dark/70 font-light">Espaços pensados para proporcionar conforto, sofisticação e tecnologia de ponta perto de você.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {locations.map((unit, index) => (
            <motion.div 
              key={unit.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] as any }}
              className="group relative rounded-[30px] overflow-hidden border border-dark/5 shadow-sm hover:shadow-float transition-all aspect-[4/3] sm:aspect-[16/9]"
            >
              <img 
                src={unit.image} 
                alt={unit.name} 
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col justify-end">
                <h4 className="font-serif text-2xl text-white mb-2">{unit.name}</h4>
                <p className="text-white/80 font-light text-sm">{unit.address}</p>
                <p className="text-white/60 font-light text-sm">{unit.city}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
