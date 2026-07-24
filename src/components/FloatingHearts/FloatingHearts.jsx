import { useMemo } from 'react';
import { motion } from 'framer-motion';
import './FloatingHearts.css';

/**
 * Continuous floating hearts rising from the bottom of the screen.
 *
 * Props:
 *  - count: number of hearts (default 18)
 *  - active: render only when true
 */
function FloatingHearts({ count = 18, active = true }) {
  const hearts = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 6,
      duration: 7 + Math.random() * 6,
      size: 18 + Math.random() * 28,
      swayAmplitude: 20 + Math.random() * 40,
      opacity: 0.55 + Math.random() * 0.4,
    }));
  }, [count]);

  if (!active) return null;

  return (
    <div className="floating-hearts" aria-hidden="true">
      {hearts.map((h) => (
        <motion.span
          key={h.id}
          className="floating-hearts__heart"
          style={{
            left: `${h.left}%`,
            fontSize: h.size,
          }}
          initial={{ y: '100vh', x: 0, opacity: 0, scale: 0.6 }}
          animate={{
            y: '-15vh',
            x: [0, h.swayAmplitude, -h.swayAmplitude, 0],
            opacity: [0, h.opacity, h.opacity, 0],
            scale: [0.6, 1, 1, 0.8],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            ease: 'easeInOut',
            repeat: Infinity,
          }}
        >
          ♥
        </motion.span>
      ))}
    </div>
  );
}

export default FloatingHearts;
