import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import Button from '../../components/Button/Button';
import AnimatedText from '../../components/AnimatedText/AnimatedText';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import AnimatedBow from '../../components/AnimatedBow/AnimatedBow';
import AnimatedLetter from '../../components/AnimatedLetter/AnimatedLetter';

import { fadeInUp } from '../../animations/variants';

import './Screen1.css';

const CORRECT_AGE = '34';

const STAGES = {
  WELCOME: 'welcome',
  SECURITY_INTRO: 'security_intro',
  ASK_AGE: 'ask_age',
  CONGRATS: 'congrats',
  THIKEE: 'thikee',
};

function Screen1({ onComplete }) {
  const [stage, setStage] = useState(STAGES.WELCOME);
  const [ageInput, setAgeInput] = useState('');
  const [error, setError] = useState('');
  const [errorKey, setErrorKey] = useState(0); // forces re-mount for shake replay

  // Auto-navigate after "Thikee chal"
  useEffect(() => {
    if (stage === STAGES.THIKEE) {
      const t = setTimeout(() => {
        if (onComplete) onComplete();
      }, 2600);
      return () => clearTimeout(t);
    }
  }, [stage, onComplete]);

  const handleOpenLetter = () => setStage(STAGES.SECURITY_INTRO);
  const handleStart = () => setStage(STAGES.ASK_AGE);

  const handleAgeSubmit = (e) => {
    e?.preventDefault?.();
    const value = ageInput.trim();

    if (value === CORRECT_AGE) {
      setError('');
      setStage(STAGES.CONGRATS);
    } else {
      setError('Boli na zut! 😏');
      setErrorKey((k) => k + 1);
    }
  };

  const handleAcchese = () => setStage(STAGES.THIKEE);

  // Decorative corner bows show on every stage EXCEPT the very first welcome
  const showCornerBows = stage !== STAGES.WELCOME;

  return (
    <section className="screen1">
      {/* Decorative bows in corners — appear from security_intro onward */}
      <AnimatePresence>
        {showCornerBows && (
          <>
            <motion.div
              className="screen1__bow screen1__bow--top-left"
              key="bow-tl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AnimatedBow size={110} delay={0.2} />
            </motion.div>
            <motion.div
              className="screen1__bow screen1__bow--bottom-right"
              key="bow-br"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AnimatedBow size={90} delay={0.5} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="screen1__container">
        <AnimatePresence mode="wait">
          {/* STAGE: WELCOME — Hi Chikki + floating letter + Open Your Letter */}
          {stage === STAGES.WELCOME && (
            <motion.div
              key="welcome"
              className="screen1__stage screen1__stage--welcome"
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <motion.h1
                className="screen1__greeting"
                initial={{ opacity: 0, y: 30, filter: 'blur(12px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              >
                Hi Chikki <span className="screen1__greeting-heart">💕</span>
              </motion.h1>

              <motion.p
                className="screen1__welcome-line"
                initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 2.3 }}
              >
                Today isn't just another day.
              </motion.p>

              <motion.div
                className="screen1__letter-wrap"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 2.3 }}
              >
                <AnimatedLetter size={180} delay={1.1} />
              </motion.div>

              <motion.p
                className="screen1__welcome-line screen1__welcome-line--soft"
                initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 2.3 }}
              >
                There's a little surprise waiting for you.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 6 }}
              >
                <Button
                  size="lg"
                  variant="primary"
                  onClick={handleOpenLetter}
                  floating
                  className="screen1__start-btn"
                >
                  Tap to open 💌
                </Button>
              </motion.div>
            </motion.div>
          )}

          {/* STAGE: SECURITY INTRO — But wait... + Chomu Start Kr */}
          {stage === STAGES.SECURITY_INTRO && (
            <motion.div
              key="security-intro"
              className="screen1__stage screen1__stage--intro"
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <motion.h2
                className="screen1__but-wait"
                initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              >
                But wait<span className="screen1__dots">...</span>
              </motion.h2>

              <motion.p
                className="screen1__intro-line screen1__intro-line--smirk"
                initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 1 }}
              >
                Did you really think I'd let you open it that easily? <span className="screen1__smirk">😏</span>
              </motion.p>

              <motion.div
                className="screen1__intro-block"
                initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 4 }}
              >
                <p className="screen1__intro-line">
                  To unlock your letter,
                </p>
                <p className="screen1__intro-line">
                  you must first pass a <span className="screen1__highlight">security check</span> by cracking
                </p>
                <p className="screen1__intro-line">
                world's most easy password.
                </p>
              </motion.div>

              <motion.p
                className="screen1__intro-line screen1__intro-line--soft"
                initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 7.5 }}
              >
                Don't panic Chomu! 
                {/* <span className="screen1__wink">😉</span> */}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 9 }}
              >
                <Button
                  size="lg"
                  variant="primary"
                  onClick={handleStart}
                  floating
                  className="screen1__start-btn"
                >
                  Let's Start
                </Button>
              </motion.div>
            </motion.div>
          )}

          {/* STAGE: ASK AGE */}
          {stage === STAGES.ASK_AGE && (
            <motion.div
              key="ask-age"
              className="screen1__stage"
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <motion.h2
                className="screen1__label"
                initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                 Zut mat bol!
              </motion.h2>

              <motion.form
                className="screen1__form"
                onSubmit={handleAgeSubmit}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  className="screen1__input"
                  value={ageInput}
                  onChange={(e) => {
                    setAgeInput(e.target.value);
                    setError('');
                  }}
                  placeholder="Type your age…"
                  aria-label="Your real age"
                  autoFocus
                  maxLength={3}
                />
                <Button type="submit" size="md" variant="primary">
                  Submit
                </Button>
              </motion.form>

              <div className="screen1__error-wrap">
                <AnimatePresence mode="wait">
                  {error && (
                    <ErrorMessage key={errorKey} message={error} />
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* STAGE: CONGRATS */}
          {stage === STAGES.CONGRATS && (
            <motion.div
              key="congrats"
              className="screen1__stage"
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <motion.h1
                className="screen1__congrats"
                initial={{ opacity: 0, y: 30, filter: 'blur(12px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              >
                Congratulations!
                <br />
                You turned <span className="screen1__age">34</span> years old today
                <span className="screen1__heart"> ❤️</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <Button
                  size="lg"
                  variant="primary"
                  onClick={handleAcchese}
                  floating
                >
                  Chal jaldi kar!
                </Button>
              </motion.div>
            </motion.div>
          )}

          {/* STAGE: THIKEE CHAL */}
          {stage === STAGES.THIKEE && (
            <motion.div
              key="thikee"
              className="screen1__stage"
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <AnimatedText
                text="Thikee Chal ❤️"
                speed={90}
                floating
                className="screen1__thikee"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default Screen1;
