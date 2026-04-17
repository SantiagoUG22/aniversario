import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, ArrowRight, Heart } from 'lucide-react';

export default function AuthScreen({ onAuthenticate, targetPassword }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === targetPassword) {
      onAuthenticate();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative z-10 w-full">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass w-full max-w-md p-8 rounded-2xl relative z-10"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10"
          >
            <Lock className="text-primary w-6 h-6" />
          </motion.div>
          <h1 className="text-2xl font-semibold mb-2 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70">Acceso Restringido</h1>
          <p className="text-muted text-sm">
            Ingresa la fecha de nuestro aniversario para continuar.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <div className={`relative flex items-center transition-transform ${error ? 'animate-pulse' : ''}`}>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(false);
                }}
                placeholder="DDMMAAAA"
                className={`w-full bg-white/[0.03] border ${error ? 'border-red-500/50' : 'border-white/10'} rounded-xl px-4 py-3 placeholder:text-muted/30 focus:outline-none focus:ring-1 focus:ring-primary/30 focus:border-transparent transition-all text-center tracking-widest`}
              />
              <button
                type="submit"
                className="absolute right-2 p-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-400 text-xs mt-2 text-center"
              >
                Inténtalo de nuevo. Pista: Es el día en que todo comenzó.
              </motion.p>
            )}
          </div>
        </form>

        <div className="mt-8 text-center flex items-center justify-center gap-2 text-muted/50 text-xs">
          Hecho con <Heart className="w-3 h-3 text-red-500/50 fill-red-500/20" /> para nosotros
        </div>
      </motion.div>
    </div>
  );
}
