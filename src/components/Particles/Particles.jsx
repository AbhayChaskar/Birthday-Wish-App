import { useMemo } from 'react';
import { motion } from 'framer-motion';
import './Particles.css';

/**
 * Soft glowing floating particles for background atmosphere.
 *
 * Props:
 *  - count: number of particles (default 28)
 */
function Particles({ count = 28 }) {
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: 4 + Math.random() * 12,
      duration: 6 + Math.random() * 10,
      delay: Math.random() * 5,
      drift: (Math.random() - 0.5) * 60,
      opacity: 0.3 + Math.random() * 0.5,
    }));
  }, [count]);

  return (
    <div className="particles" aria-hidden="true">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="particles__dot"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, p.opacity, p.opacity, 0],
            scale: [0, 1, 1, 0],
            y: [0, -40, -80, -120],
            x: [0, p.drift, -p.drift, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'easeInOut',
            repeat: Infinity,
          }}
        />
      ))}
    </div>
  );
}

export default Particles;
