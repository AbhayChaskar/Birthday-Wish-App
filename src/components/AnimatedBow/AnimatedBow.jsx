import { motion } from 'framer-motion';
import './AnimatedBow.css';

/**
 * Animated decorative pink bow.
 * The bow itself unfurls with a multi-stage animation (scale + rotate + sway)
 * and then settles into a gentle continuous sway with a subtle shimmer.
 *
 * Props:
 *  - size: pixel size of the bow (default 120)
 *  - delay: delay before animation starts (s)
 *  - className: extra class
 */
function AnimatedBow({ size = 120, delay = 0, className = '' }) {
  return (
    <motion.div
      className={`animated-bow ${className}`}
      style={{ width: size, height: size }}
      initial={{ opacity: 0, scale: 0, rotate: -180 }}
      animate={{
        opacity: 1,
        scale: [0, 1.2, 0.9, 1.05, 1],
        rotate: [-180, 15, -10, 5, 0],
      }}
      transition={{
        duration: 1.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
        times: [0, 0.4, 0.65, 0.85, 1],
      }}
    >
      <motion.div
        className="animated-bow__inner"
        animate={{ rotate: [0, -3, 3, -2, 2, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: delay + 1.6,
        }}
      >
        <img
          src="/images/pink-bow.png"
          alt="Pink ribbon bow"
          className="animated-bow__image"
          draggable="false"
        />
      </motion.div>
    </motion.div>
  );
}

export default AnimatedBow;
