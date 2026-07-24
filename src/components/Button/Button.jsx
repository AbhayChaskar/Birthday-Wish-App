import { motion } from 'framer-motion';
import './Button.css';

/**
 * Reusable premium button with gradient + glassmorphism + floating effect.
 *
 * Props:
 *  - children: button label
 *  - onClick: click handler
 *  - disabled: boolean
 *  - variant: 'primary' | 'soft' | 'glass'  (default primary)
 *  - size: 'sm' | 'md' | 'lg'               (default md)
 *  - floating: boolean — apply continuous float animation
 */
function Button({
  children,
  onClick,
  disabled = false,
  variant = 'primary',
  size = 'md',
  floating = false,
  className = '',
  ...rest
}) {
  return (
    <motion.button
      className={`btn btn--${variant} btn--${size} ${floating ? 'btn--floating' : ''} ${className}`}
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { scale: 1.05, y: -3 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      {...rest}
    >
      <span className="btn__inner">{children}</span>
      <span className="btn__shine" aria-hidden="true" />
    </motion.button>
  );
}

export default Button;
