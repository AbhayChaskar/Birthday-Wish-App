import { motion } from 'framer-motion';
import './AnimatedLetter.css';

/**
 * Cute floating animated letter / envelope.
 *
 * Built as inline SVG so it always looks premium and crisp.
 * Surrounded by tiny sparkles and hearts that orbit gently.
 *
 * Props:
 *  - size: px width of the letter (default 180)
 *  - delay: animation start delay (s)
 *  - className: extra class
 */
function AnimatedLetter({ size = 180, delay = 0, className = '' }) {
  return (
    <motion.div
      className={`animated-letter ${className}`}
      style={{ width: size, height: size * 0.85 }}
      initial={{ opacity: 0, scale: 0.6, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Continuous floating wrapper */}
      <motion.div
        className="animated-letter__float"
        animate={{
          y: [0, -12, 0],
          rotate: [-2, 2, -2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: delay + 1,
        }}
      >
        {/* Soft glow halo */}
        <span className="animated-letter__halo" aria-hidden="true" />

        {/* The envelope */}
        <svg
          viewBox="0 0 200 170"
          xmlns="http://www.w3.org/2000/svg"
          className="animated-letter__svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="env-body" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE1EC" />
              <stop offset="50%" stopColor="#F9D5E5" />
              <stop offset="100%" stopColor="#EED6F7" />
            </linearGradient>
            <linearGradient id="env-flap" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F6C6DE" />
              <stop offset="100%" stopColor="#D8B4FE" />
            </linearGradient>
            <linearGradient id="env-back" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F4B8CF" />
              <stop offset="100%" stopColor="#E0BBE4" />
            </linearGradient>
            <radialGradient id="seal-grad" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#D65A8A" />
              <stop offset="60%" stopColor="#B76E79" />
              <stop offset="100%" stopColor="#8B5A66" />
            </radialGradient>
          </defs>

          {/* Envelope back / body */}
          <rect
            x="15"
            y="40"
            width="170"
            height="115"
            rx="8"
            fill="url(#env-body)"
            stroke="rgba(183, 110, 121, 0.25)"
            strokeWidth="1"
          />

          {/* Letter sticking out the top */}
          <rect
            x="30"
            y="25"
            width="140"
            height="55"
            rx="3"
            fill="#FFFDFA"
            stroke="rgba(183, 110, 121, 0.15)"
            strokeWidth="1"
          />
          <line x1="42" y1="40" x2="158" y2="40" stroke="#F4B8CF" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
          <line x1="42" y1="50" x2="140" y2="50" stroke="#F4B8CF" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
          <line x1="42" y1="60" x2="150" y2="60" stroke="#F4B8CF" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
          <line x1="42" y1="70" x2="120" y2="70" stroke="#F4B8CF" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />

          {/* Envelope front pocket */}
          <path
            d="M 15 80 L 100 135 L 185 80 L 185 155 Q 185 163 177 163 L 23 163 Q 15 163 15 155 Z"
            fill="url(#env-back)"
            stroke="rgba(183, 110, 121, 0.3)"
            strokeWidth="1"
          />

          {/* Top flap (closed) */}
          <path
            d="M 15 48 L 100 100 L 185 48 L 185 42 Q 185 38 181 38 L 19 38 Q 15 38 15 42 Z"
            fill="url(#env-flap)"
            stroke="rgba(183, 110, 121, 0.3)"
            strokeWidth="1"
          />

          {/* Wax seal — heart shape */}
          <g transform="translate(100, 95)">
            <circle r="18" fill="url(#seal-grad)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
            <path
              d="M 0 4
                 C -3 -2, -10 -2, -10 -8
                 C -10 -12, -6 -14, -3 -12
                 C -1 -10, 0 -9, 0 -7
                 C 0 -9, 1 -10, 3 -12
                 C 6 -14, 10 -12, 10 -8
                 C 10 -2, 3 -2, 0 4 Z"
              fill="#FFE1EC"
              opacity="0.95"
            />
          </g>
        </svg>

        {/* Sparkles orbiting the letter */}
        <span className="animated-letter__sparkle animated-letter__sparkle--1" aria-hidden="true">✦</span>
        <span className="animated-letter__sparkle animated-letter__sparkle--2" aria-hidden="true">✧</span>
        <span className="animated-letter__sparkle animated-letter__sparkle--3" aria-hidden="true">✦</span>
        <span className="animated-letter__sparkle animated-letter__sparkle--4" aria-hidden="true">✧</span>
        <span className="animated-letter__heart-emoji animated-letter__heart-emoji--1" aria-hidden="true">♥</span>
        <span className="animated-letter__heart-emoji animated-letter__heart-emoji--2" aria-hidden="true">♥</span>
      </motion.div>
    </motion.div>
  );
}

export default AnimatedLetter;
