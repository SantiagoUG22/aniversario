import { motion } from 'framer-motion';
import { GitCommit, Plane, Star, Coffee, Heart } from 'lucide-react';

export default function FutureCommits() {
  const commits = [
    {
      id: 1,
      title: "Viaje a Japón",
      description: "Explorar Tokio, comer ramen auténtico y ver los cerezos.",
      icon: Plane,
      status: "pending",
      color: "text-blue-400"
    },
    {
      id: 2,
      title: "Vivir juntos",
      description: "Decorar nuestro propio departamento a nuestra manera.",
      icon: Heart,
      status: "in-progress",
      color: "text-red-400"
    },
    {
      id: 3,
      title: "Empezar un proyecto juntos",
      description: "Crear algo increíble combinando nuestras habilidades.",
      icon: Star,
      status: "pending",
      color: "text-yellow-400"
    },
    {
      id: 4,
      title: "Tour de cafeterías",
      description: "Probar el mejor café de todas las cafeterías locales.",
      icon: Coffee,
      status: "completed",
      color: "text-amber-600"
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
  };

  return (
    <div className="w-full max-w-3xl mx-auto my-20 px-4">
      <div className="flex items-center gap-3 mb-12">
        <div className="p-3 bg-primary/10 rounded-xl">
          <GitCommit className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold">Próximos Commits</h2>
          <p className="text-muted text-sm mt-1">Nuestra lista de metas y aventuras futuras.</p>
        </div>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative border-l border-white/10 ml-6 space-y-12"
      >
        {commits.map((commit, index) => {
          const IconComponent = commit.icon;
          return (
            <motion.div key={commit.id} variants={item} className="relative pl-10">
              <div className="absolute -left-[21px] top-1 w-10 h-10 bg-surface border-4 border-background rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(234,179,8,0.2)]">
                <div className={`w-3 h-3 rounded-full ${commit.status === 'completed' ? 'bg-green-500' : 'bg-primary'}`} />
              </div>
              
              <div className="glass p-6 rounded-2xl hover:bg-surface/60 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <IconComponent className={`w-5 h-5 ${commit.color}`} />
                      <h3 className="text-lg font-medium">{commit.title}</h3>
                    </div>
                    <p className="text-muted text-sm leading-relaxed">
                      {commit.description}
                    </p>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full whitespace-nowrap border ${
                    commit.status === 'completed' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 
                    commit.status === 'in-progress' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                    'bg-white/5 text-muted border-white/10'
                  }`}>
                    {commit.status === 'completed' ? 'Completado' : 
                     commit.status === 'in-progress' ? 'En proceso' : 'Pendiente'}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
