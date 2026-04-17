import { useState, lazy, Suspense } from 'react';
import { AnimatePresence } from 'framer-motion';
import AuthScreen from './components/AuthScreen';
import SpaceBackground from './components/SpaceBackground';

const MainScreen = lazy(() => import('./components/MainScreen'));

function App() {

  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const TARGET_PASSWORD = "17042025";
  const START_DATE = "2025-04-17T21:30:00";

  return (
    <div className="relative min-h-screen">
      <SpaceBackground />
      <AnimatePresence mode="wait">
        {!isAuthenticated ? (
          <AuthScreen
            key="auth"
            targetPassword={TARGET_PASSWORD}
            onAuthenticate={() => setIsAuthenticated(true)}
          />
        ) : (
          <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-primary">Cargando nuestro universo...</div>}>
            <MainScreen
              key="main"
              startDate={START_DATE}
            />
          </Suspense>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
