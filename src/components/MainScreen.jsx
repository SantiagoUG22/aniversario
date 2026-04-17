import { motion } from 'framer-motion';
import CountdownTimer from './CountdownTimer';
import PhotoGallery from './PhotoGallery';
import Milestones from './Milestones';

export default function MainScreen({ startDate }) {
  return (
    <div className="min-h-screen relative selection:bg-primary/30 z-10 w-full overflow-hidden">

      <main className="relative z-10 container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="inline-block px-4 py-1.5 rounded-full glass text-sm text-primary mb-6 border-primary/20 bg-primary/5"
          >
            Nuestro Aniversario
          </motion.div>
          <h1 className="text-8xl md:text-9xl font-bold mb-2 tracking-tighter flex items-center justify-center gap-4">
          <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">S</span>
          <span className="text-primary/60 font-extralight text-4xl md:text-5xl">&</span>
          <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">I</span>
        </h1>
        <h2 className="text-3xl md:text-5xl font-light mb-8 tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-primary to-indigo-300">
          17/04/2025
        </h2>
          <p className="text-muted text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
            Estamos hechos de partículas que han existido desde que empezó el cosmos. Yo sé que las mías te han estado buscando desde entonces. Feliz aniversario güerejita de mi corazón.
          </p>
        </motion.div>

        <CountdownTimer startDate={startDate} />

        <PhotoGallery />

        <Milestones />

        <footer className="mt-32 pb-8 text-center text-muted/30 text-xs tracking-widest uppercase">
          <p>Para siempre <span className="text-primary/40">S & I</span></p>
        </footer>
      </main>
    </div>
  );
}
