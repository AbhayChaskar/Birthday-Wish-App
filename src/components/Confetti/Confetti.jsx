import { useMemo } from 'react';
import { motion } from 'framer-motion';
import './Confetti.css';

const CONFETTI_COLORS = [
  '#F9D5E5',
  '#EED6F7',
  '#D8B4FE',
  '#B76E79',
  '#FCE7F3',
  '#FFD700',
  '#FFFFFF',
];

const SHAPES = ['rect', 'circle', 'triangle'];

/**
 * Lightweight CSS/motion confetti.
 *
 * Props:
 *  - count: number of pieces (default 80)
 *  - active: render only when true
 */
function Confetti({ count = 80, active = true }) {
  const pieces = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 3 + Math.random() * 3,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      shape: SHAPES[i % SHAPES.length],
      size: 6 + Math.random() * 8,
      rotateStart: Math.random() * 360,
      rotateEnd: Math.random() * 720 - 360,
      drift: (Math.random() - 0.5) * 100,
    }));
  }, [count]);

  if (!active) return null;

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className={`confetti__piece confetti__piece--${p.shape}`}
          style={{
            left: `${p.left}%`,
            width: p.shape === 'triangle' ? 0 : p.size,
            height: p.shape === 'triangle' ? 0 : p.size,
            background: p.shape === 'triangle' ? 'transparent' : p.color,
            borderBottomColor: p.shape === 'triangle' ? p.color : 'transparent',
            borderLeftWidth: p.shape === 'triangle' ? p.size / 2 : 0,
            borderRightWidth: p.shape === 'triangle' ? p.size / 2 : 0,
            borderBottomWidth: p.shape === 'triangle' ? p.size : 0,
          }}
          initial={{
            y: -50,
            x: 0,
            rotate: p.rotateStart,
            opacity: 1,
          }}
          animate={{
            y: '110vh',
            x: p.drift,
            rotate: p.rotateEnd,
            opacity: [1, 1, 0.8, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'easeIn',
            repeat: Infinity,
            repeatDelay: 1.5,
          }}
        />
      ))}
    </div>
  );
}

export default Confetti;
