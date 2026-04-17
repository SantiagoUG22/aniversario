import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function CountdownTimer({ startDate }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = now.getTime() - new Date(startDate).getTime();
      
      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        };
      }
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [startDate]);

  return (
    <div className="w-full max-w-3xl mx-auto my-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass p-8 rounded-3xl text-center relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        
        <h2 className="text-xl md:text-2xl font-light text-muted mb-8 tracking-wider">
          TIEMPO DESDE QUE EMPEZÓ TODO
        </h2>
        
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          {[
            { label: 'DÍAS', value: timeLeft.days },
            { label: 'HORAS', value: timeLeft.hours },
            { label: 'MINUTOS', value: timeLeft.minutes },
            { label: 'SEGUNDOS', value: timeLeft.seconds }
          ].map((item, index) => (
            <div key={item.label} className="flex flex-col items-center">
              <motion.div 
                key={item.value}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="text-4xl md:text-6xl font-semibold tabular-nums text-text mb-2 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent"
              >
                {String(item.value).padStart(2, '0')}
              </motion.div>
              <span className="text-xs md:text-sm font-medium tracking-widest text-primary/60">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
