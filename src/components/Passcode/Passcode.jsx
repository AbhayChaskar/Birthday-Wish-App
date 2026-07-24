import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Passcode.css';

const KEYPAD = [
  { num: '1', letters: '' },
  { num: '2', letters: 'A B C' },
  { num: '3', letters: 'D E F' },
  { num: '4', letters: 'G H I' },
  { num: '5', letters: 'J K L' },
  { num: '6', letters: 'M N O' },
  { num: '7', letters: 'P Q R S' },
  { num: '8', letters: 'T U V' },
  { num: '9', letters: 'W X Y Z' },
];

const PASSCODE_LENGTH = 6;

/**
 * iPhone-style passcode entry screen.
 *
 * Props:
 *  - correctCode: string of correct digits (default '010101')
 *  - onSuccess: callback fired after success animation completes
 */
function Passcode({ correctCode = '240792', onSuccess }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleDigit = useCallback(
    (digit) => {
      if (success || code.length >= PASSCODE_LENGTH) return;

      const next = code + digit;
      setCode(next);
      setError(false);

      if (next.length === PASSCODE_LENGTH) {
        if (next === correctCode) {
          setSuccess(true);
          setTimeout(() => {
            if (onSuccess) onSuccess();
          }, 1100);
        } else {
          // Wrong: shake + clear
          setError(true);
          setTimeout(() => {
            setCode('');
            setError(false);
          }, 700);
        }
      }
    },
    [code, correctCode, onSuccess, success]
  );

  const handleDelete = useCallback(() => {
    if (success) return;
    setCode((c) => c.slice(0, -1));
    setError(false);
  }, [success]);

  return (
    <div className="passcode">
      <h2 className="passcode__title">Enter Passcode</h2>

      <motion.div
        className={`passcode__dots ${error ? 'passcode__dots--error' : ''} ${success ? 'passcode__dots--success' : ''}`}
        animate={error ? { x: [0, -10, 10, -8, 8, -5, 5, 0] } : { x: 0 }}
        transition={{ duration: 0.5 }}
      >
        {Array.from({ length: PASSCODE_LENGTH }).map((_, i) => (
          <motion.div
            key={i}
            className={`passcode__dot ${i < code.length ? 'passcode__dot--filled' : ''}`}
            animate={i < code.length ? { scale: [1, 1.3, 1] } : { scale: 1 }}
            transition={{ duration: 0.25 }}
          />
        ))}
      </motion.div>

      <div className="passcode__keypad">
        {KEYPAD.map((key) => (
          <motion.button
            key={key.num}
            type="button"
            className="passcode__key"
            onClick={() => handleDigit(key.num)}
            whileTap={{ scale: 0.88 }}
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400, damping: 18 }}
            aria-label={`Number ${key.num}`}
          >
            <span className="passcode__key-num">{key.num}</span>
            {key.letters && (
              <span className="passcode__key-letters">{key.letters}</span>
            )}
          </motion.button>
        ))}

        {/* Empty cell on the bottom-left */}
        <div className="passcode__key passcode__key--empty" aria-hidden="true" />

        {/* Zero button */}
        <motion.button
          type="button"
          className="passcode__key"
          onClick={() => handleDigit('0')}
          whileTap={{ scale: 0.88 }}
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 400, damping: 18 }}
          aria-label="Number 0"
        >
          <span className="passcode__key-num">0</span>
        </motion.button>

        {/* Delete button */}
        <motion.button
          type="button"
          className="passcode__key passcode__key--delete"
          onClick={handleDelete}
          whileTap={{ scale: 0.88 }}
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 400, damping: 18 }}
          aria-label="Delete"
        >
          <span className="passcode__key-delete-icon">⌫</span>
        </motion.button>
      </div>

      <AnimatePresence>
        {success && (
          <motion.div
            className="passcode__success"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="passcode__success-check">✓</span>
            <span className="passcode__success-text">Unlocked</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Passcode;
