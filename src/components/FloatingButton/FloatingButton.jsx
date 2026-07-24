import { motion } from 'framer-motion';
import './FloatingButton.css';

/**
 * Floating action button anchored at the bottom of the viewport.
 * Has a continuous gentle floating animation and a pulsing glow.
 */
function FloatingButton({ children, onClick, disabled = false, ariaLabel }) {
  return (
    <motion.button
      type="button"
      className="floating-button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel || (typeof children === 'string' ? children : 'Action')}
      initial={{ opacity: 0, scale: 0, y: 60 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0, y: 60 }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
        delay: 0.4,
      }}
      whileHover={!disabled ? { scale: 1.07, y: -3 } : {}}
      whileTap={!disabled ? { scale: 0.93 } : {}}
    >
      <span className="floating-button__inner">{children}</span>
      <span className="floating-button__pulse" aria-hidden="true" />
    </motion.button>
  );
}

export default FloatingButton;
