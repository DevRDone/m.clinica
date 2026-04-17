
import { motion } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    name: "Clara S.",
    role: "Empresária",
    content: "Encontrei aqui o que sempre procurei: resultados visíveis que não gritam 'procedimento'. A atenção aos detalhes e o cuidado da equipe elevaram minha autoestima de forma natural e sofisticada.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 2,
    name: "Isabella M.",
    role: "Arquiteta",
    content: "O ambiente exala tranquilidade e a avaliação foi a mais minuciosa que já tive. Senti total confiança na proposta de tratamento a laser para minha pele, e os resultados falam por si.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 3,
    name: "Helena C.",
    role: "Diretora de Arte",
    content: "Eles entendem a anatomia como uma arte estrutural. A harmonização foi tão precisa que me pareço eu mesma, porém com um descanso e frescor de 10 anos atrás.",
    avatar: "https://images.unsplash.com/photo-1491308056676-205b7c9a7dc1?auto=format&fit=crop&q=80&w=200"
  }
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 md:py-32 bg-surface">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif text-dark mb-4">A Experiência</h2>
          <p className="text-dark/70 font-light max-w-xl mx-auto">O que nossas pacientes dizem sobre redescobrir a própria essência.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div 
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white p-8 rounded-[30px] border border-dark/5 shadow-sm hover:shadow-float transition-all"
            >
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  loading="lazy"
                  className="w-14 h-14 rounded-full object-cover border-2 border-surface" 
                />
                <div>
                  <h4 className="font-medium text-dark">{testimonial.name}</h4>
                  <span className="text-xs text-dark/50 uppercase tracking-wider">{testimonial.role}</span>
                </div>
              </div>
              <p className="text-dark/70 font-light leading-relaxed relative">
                <span className="text-5xl text-accent/30 absolute -top-4 -left-2 font-serif">"</span>
                {testimonial.content}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
