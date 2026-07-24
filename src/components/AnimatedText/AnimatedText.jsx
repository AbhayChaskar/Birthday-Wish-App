import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './AnimatedText.css';

/**
 * Typewriter-style animated text with optional float effect.
 *
 * Props:
 *  - text: string to type
 *  - speed: ms per character (default 70)
 *  - delay: ms before typing starts (default 0)
 *  - floating: continuous float animation
 *  - onComplete: called once typing finishes
 *  - className: additional class
 */
function AnimatedText({
  text = '',
  speed = 70,
  delay = 0,
  floating = false,
  onComplete,
  className = '',
}) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed('');
    setDone(false);

    let i = 0;
    let typeTimer;

    const startTimer = setTimeout(() => {
      typeTimer = setInterval(() => {
        i += 1;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(typeTimer);
          setDone(true);
          if (onComplete) onComplete();
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(startTimer);
      if (typeTimer) clearInterval(typeTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, speed, delay]);

  return (
    <motion.div
      className={`animated-text ${floating ? 'animated-text--floating' : ''} ${className}`}
      initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="animated-text__content">{displayed}</span>
      {!done && <span className="animated-text__cursor" aria-hidden="true" />}
    </motion.div>
  );
}

export default AnimatedText;
