import { motion } from 'framer-motion';

import Polaroid from '../../components/Polaroid/Polaroid';
import Passcode from '../../components/Passcode/Passcode';
import AnimatedBow from '../../components/AnimatedBow/AnimatedBow';

import './Screen2.css';

function Screen2({ onComplete }) {
  return (
    <section className="screen2">
      <motion.div
        className="screen2__bow screen2__bow--top"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <AnimatedBow size={100} delay={0.3} />
      </motion.div>

      <div className="screen2__container">
        {/* LEFT — Polaroid */}
        <motion.div
          className="screen2__left"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <Polaroid
            src="/images/birthday-photo.jpg"
            caption="A little memory ✨"
            tilt={-4}
          />
        </motion.div>

        {/* RIGHT — Passcode */}
        <motion.div
          className="screen2__right"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <Passcode correctCode="240792" onSuccess={onComplete} />
          <motion.p
            className="screen2__hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
          >
            Hint: The day you cried for the first time 💕
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

export default Screen2;
