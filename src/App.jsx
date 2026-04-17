import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import AuthScreen from './components/AuthScreen';
import MainScreen from './components/MainScreen';
import SpaceBackground from './components/SpaceBackground';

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
          <MainScreen
            key="main"
            startDate={START_DATE}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
