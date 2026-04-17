import { motion } from 'framer-motion';
import { Sparkles, Heart, Gem, Music } from 'lucide-react';

export default function Milestones() {
  const events = [
    {
      date: "17 de Abril, 2025",
      title: "El Big Bang",
      description: "El momento exacto en que nuestras órbitas coincidieron y todo cambió.",
      icon: Sparkles,
      color: "text-rose-400"
    },
    {
      date: "Junio, 2025",
      title: "Anillo de Promesa",
      description: "Noche magica en terrazita, con final sorpresa.",
      icon: Gem,
      color: "text-indigo-400"
    },
    {
      date: "Marzo, 2026",
      title: "Cumple con Mariachi",
      description: "Un cumpleaños muy especial, unico en la vida.",
      icon: Music,
      color: "text-rose-400"
    },
    {
      date: "Hoy",
      title: "Un Año de Nosotros",
      description: "Seguimos escribiendo nuestra propia constelación, estrella por estrella.",
      icon: Heart,
      color: "text-primary"
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto my-32 px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-rose-300 to-indigo-300">
          Nuestra Línea del Tiempo
        </h2>
        <p className="text-muted text-sm mt-2 tracking-widest uppercase">Momentos que definieron nuestro universo</p>
      </div>

      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gradient-to-b from-transparent via-white/10 to-transparent hidden md:block" />

        <div className="space-y-12 md:space-y-24">
          {events.map((event, index) => {
            const IconComponent = event.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex flex-col md:flex-row items-center justify-between w-full ${isEven ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Content */}
                <div className="w-full md:w-5/12">
                  <div className={`glass p-6 rounded-2xl relative hover:bg-white/[0.05] transition-colors group`}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-2 rounded-lg bg-white/5 ${event.color}`}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-medium text-primary/60 tracking-widest">{event.date}</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">{event.title}</h3>
                    <p className="text-muted text-sm leading-relaxed font-light">
                      {event.description}
                    </p>
                  </div>
                </div>

                {/* Dot on line */}
                <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center z-20 hidden md:flex">
                  <div className="w-3 h-3 rounded-full bg-background border-2 border-primary shadow-[0_0_10px_rgba(251,113,133,0.5)]" />
                </div>

                {/* Spacer for other side */}
                <div className="hidden md:block w-5/12" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
