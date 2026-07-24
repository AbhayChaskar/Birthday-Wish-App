import { motion } from 'framer-motion';
import { shake } from '../../animations/variants';
import './ErrorMessage.css';

function ErrorMessage({ message, show = true }) {
  if (!show || !message) return null;

  return (
    <motion.div
      className="error-message"
      variants={shake}
      initial="hidden"
      animate="visible"
      role="alert"
      aria-live="polite"
    >
      <span className="error-message__icon" aria-hidden="true">⚠</span>
      <span className="error-message__text">{message}</span>
    </motion.div>
  );
}

export default ErrorMessage;
