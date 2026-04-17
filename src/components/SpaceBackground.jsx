import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function SpaceBackground() {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    const generatedStars = Array.from({ length: 80 }).map((_, i) => ({
      id: i,
      size: Math.random() * 2 + 1,
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: Math.random() * 4 + 2,
      delay: Math.random() * 3,
    }));
    setStars(generatedStars);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 bg-background overflow-hidden">
      {/* Stars layer */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          initial={{ opacity: 0.1 }}
          animate={{ opacity: [0.1, 0.8, 0.1] }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: star.delay,
          }}
          className="absolute rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"
          style={{
            width: star.size,
            height: star.size,
            left: `${star.left}%`,
            top: `${star.top}%`,
          }}
        />
      ))}

      {/* Celestial glow (Moon/Sun) */}
      <div className="absolute top-[10%] right-[10%] w-64 h-64 bg-primary/5 rounded-full blur-[80px]" />
      
      {/* Distant Nebulas */}
      <div className="absolute -top-[20%] -left-[10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute top-[40%] -right-[10%] w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[150px]" />
      <div className="absolute -bottom-[20%] left-[20%] w-[600px] h-[600px] bg-rose-500/10 rounded-full blur-[150px]" />
    </div>
  );
}
