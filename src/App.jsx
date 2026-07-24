import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import Screen1 from './pages/Screen1/Screen1';
import Screen2 from './pages/Screen2/Screen2';
import Screen3 from './pages/Screen3/Screen3';

import './App.css';

const SCREENS = {
  ONE: 'one',
  TWO: 'two',
  THREE: 'three',
};

function App() {
  const [currentScreen, setCurrentScreen] = useState(SCREENS.ONE);

  const goToScreen2 = () => setCurrentScreen(SCREENS.TWO);
  const goToScreen3 = () => setCurrentScreen(SCREENS.THREE);

  return (
    <div className="app">
      <AnimatePresence mode="wait">
        {currentScreen === SCREENS.ONE && (
          <motion.div key="screen-1" className="app__screen">
            <Screen1 onComplete={goToScreen2} />
          </motion.div>
        )}

        {currentScreen === SCREENS.TWO && (
          <motion.div key="screen-2" className="app__screen">
            <Screen2 onComplete={goToScreen3} />
          </motion.div>
        )}

        {currentScreen === SCREENS.THREE && (
          <motion.div key="screen-3" className="app__screen">
            <Screen3 />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
