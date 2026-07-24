import { useEffect, useRef, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

import Particles from "../../components/Particles/Particles";
import FloatingButton from "../../components/FloatingButton/FloatingButton";
import Confetti from "../../components/Confetti/Confetti";
import FloatingHearts from "../../components/FloatingHearts/FloatingHearts";
import Cake from "../../components/Cake/Cake";
import AnimatedBow from "../../components/AnimatedBow/AnimatedBow";

import { useAudio } from "../../hooks/useAudio";

import "./Screen3.css";

/* ── Balloons ─────────────────────────────────────────────── */
const BALLOON_COLORS = [
  ['#ff6b9d','#e0457a'], ['#ffd700','#e6b800'], ['#7ec8e3','#4aa8cc'],
  ['#b388ff','#8c55ff'], ['#ff8a65','#e0622e'], ['#80cbc4','#4db6ac'],
  ['#f48fb1','#ec407a'], ['#a5d6a7','#66bb6a'],
];

function Balloons({ active }) {
  const balloons = useMemo(() => Array.from({ length: 14 }, (_, i) => ({
    id: i,
    left: 3 + (i / 13) * 94,
    delay: i * 0.3,
    duration: 5 + Math.random() * 4,
    size: 38 + Math.random() * 24,
    sway: 18 + Math.random() * 22,
    colors: BALLOON_COLORS[i % BALLOON_COLORS.length],
  })), []);

  if (!active) return null;

  return (
    <div className="balloons" aria-hidden="true">
      {balloons.map((b) => (
        <motion.div
          key={b.id}
          className="balloon"
          style={{ left: `${b.left}%`, bottom: '-120px' }}
          initial={{ y: 0, x: 0, opacity: 0, scale: 0.4 }}
          animate={{
            y: [0, -window.innerHeight - 160],
            x: [0, b.sway, -b.sway, b.sway * 0.5, 0],
            opacity: [0, 1, 1, 1, 0.6],
            scale: [0.4, 1, 1, 1],
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            ease: 'easeInOut',
            repeat: Infinity,
            repeatDelay: 0.8,
            times: [0, 0.1, 0.5, 0.9, 1],
          }}
        >
          <svg width={b.size} height={b.size * 1.25} viewBox="0 0 60 75">
            {/* Balloon body */}
            <ellipse cx="30" cy="28" rx="26" ry="28" fill={b.colors[0]} />
            {/* Sheen */}
            <ellipse cx="21" cy="16" rx="8" ry="10" fill="white" opacity="0.28" />
            {/* Bottom knot */}
            <path d="M 28 56 Q 30 60, 32 56" fill={b.colors[1]} />
            {/* String */}
            <path d="M 30 56 Q 24 65, 30 75" stroke={b.colors[1]} strokeWidth="1.2"
              fill="none" strokeLinecap="round" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

/* ── Party Poppers ───────────────────────────────────────── */
function PartyPopper({ side, delay }) {
  const streaks = useMemo(() => Array.from({ length: 16 }, (_, i) => {
    const angle = (i / 16) * 180 + (side === 'left' ? -20 : 200);
    const rad = (angle * Math.PI) / 180;
    const len = 60 + Math.random() * 80;
    return {
      id: i,
      dx: Math.cos(rad) * len,
      dy: Math.sin(rad) * len,
      color: BALLOON_COLORS[i % BALLOON_COLORS.length][0],
      width: 2 + Math.random() * 3,
      delay: Math.random() * 0.3,
    };
  }), [side]);

  return (
    <motion.div
      className={`party-popper party-popper--${side}`}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: [0, 1, 1, 0], scale: [0, 1.2, 1, 0.8] }}
      transition={{ duration: 1.6, delay, repeat: Infinity, repeatDelay: 3 }}
    >
      <svg width="120" height="120" viewBox="-60 -60 120 120" overflow="visible">
        {streaks.map((s) => (
          <motion.line
            key={s.id}
            x1="0" y1="0"
            stroke={s.color}
            strokeWidth={s.width}
            strokeLinecap="round"
            initial={{ x2: 0, y2: 0, opacity: 0 }}
            animate={{ x2: s.dx, y2: s.dy, opacity: [0, 1, 1, 0] }}
            transition={{
              duration: 1.4,
              delay: delay + s.delay,
              repeat: Infinity,
              repeatDelay: 3,
            }}
          />
        ))}
        {/* Popper emoji body */}
        <text fontSize="28" textAnchor="middle" dominantBaseline="middle">
          {side === 'left' ? '🎉' : '🎊'}
        </text>
      </svg>
    </motion.div>
  );
}

function PartyPoppers({ active }) {
  if (!active) return null;
  return (
    <div className="party-poppers" aria-hidden="true">
      <PartyPopper side="left" delay={0} />
      <PartyPopper side="right" delay={0.5} />
      <PartyPopper side="left" delay={1.8} />
      <PartyPopper side="right" delay={2.2} />
    </div>
  );
}

/* ── Letter Screen ───────────────────────────────────────── */
function LetterScreen({ active }) {
  const [showPartner, setShowPartner] = useState(false);

  if (!active) return null;

  return (
    <motion.div
      className="letter-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: 'easeOut' }}
    >
      {/* inner wrapper — enables scroll while keeping card centered when content is short */}
      <div className="letter-screen__inner">
      <motion.div
        className="letter-card"
        initial={{ y: 60, scale: 0.9, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      >
        {/* Decorative top */}
        <div className="letter-card__header">
          <span className="letter-card__emoji">🎀</span>
          <span className="letter-card__emoji">✨</span>
          <span className="letter-card__emoji">🎀</span>
        </div>

        <div className="letter-card__body">
          <p className="letter-card__dear"><strong>Dear Aaku,</strong></p>

          <p>
            Happy Birthday to the person who somehow manages to be both a{' '}
            <strong>corporate girl</strong> and my <strong>favorite headache!</strong> 🎉❤️
          </p>

          <p>
            I was going to write something short, but then I realized someone as amazing
            (and annoyingly good-looking 😏) as you deserves a little extra effort.
          </p>

          <p>
            I honestly don't know how life would look without your random panchat jokes,
            constantly doing meri beizzati, and those conversations that somehow start
            with something tharki and end with us laughing over absolutely nothing.
          </p>

          <p>
            Thank you for being the kind of person who can make even the most ordinary days feel
            special. I hope this year brings you everything you've been wishing for success,
            happiness, lots of unforgettable memories. May your coffee always be strong, your
            meetings be short, and your weekends be long. 😄
          </p>

          <p>
            So go ahead, enjoy your day, eat way too much cake, take a million pictures, and make
            memories worth laughing about for years to come.
          </p>

          <p className="letter-card__closing">Stay amazing, Happy birthday cutie. 💖</p>
          <div className="letter-card__signature"><strong>Yours Troublemaker</strong></div>
          {/* <div className="letter-card__signature">
            <AnimatePresence mode="wait">
              {!showPartner ? (
                <motion.div
                  key="pre"
                  className="letter-card__sig-row"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="letter-card__sig-name">
                    <strong>Your Favorite Troublemaker</strong> 😉
                  </span>
                  <motion.button
                    className="letter-aeyy-btn"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setShowPartner(true)}
                  >
                    Aeyy 👀
                  </motion.button>
                </motion.div>
              ) : (
                <motion.p
                  key="reveal"
                  className="letter-card__partner-reveal"
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  🫶 <strong>partner in crime</strong> I mean... 😌✨
                </motion.p>
              )}
            </AnimatePresence>
          </div> */}
        </div>
      </motion.div>
      </div>{/* letter-screen__inner */}
    </motion.div>
  );
}

/* ── Screen3 ─────────────────────────────────────────────── */
function Screen3() {
  const [showCake, setShowCake] = useState(false);
  const [cakeCut, setCakeCut] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const timerRef = useRef(null);

  const { play: playMusic } = useAudio("/music/birthday-song.mp3", {
    loop: true,
    volume: 0.55,
  });

  const handleCutCake = () => {
    if (!showCake) {
      setShowCake(true);
      return;
    }
    if (!cakeCut) {
      setCakeCut(true);
      playMusic();
      setTimeout(() => {
        setCelebrate(true);
        timerRef.current = setTimeout(() => {
          setCelebrate(false);
          setShowLetter(true);
        }, 10000);
      }, 1500);
    }
  };

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return (
    <section className="screen3">
      <div className="screen3__bg" aria-hidden="true" />
      <div className="screen3__bg-overlay" aria-hidden="true" />
      <Particles count={32} />

      <div className="screen3__bow screen3__bow--top-left">
        <AnimatedBow size={120} delay={0.5} />
      </div>
      <div className="screen3__bow screen3__bow--bottom-right">
        <AnimatedBow size={100} delay={0.8} />
      </div>

      <div className="screen3__center">
        <motion.p
          className="screen3__subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.6 }}
        >
          Happy Birthday, chaman ♥
        </motion.p>

        <motion.h1
          className="screen3__date"
          initial={{ opacity: 0, y: 50, filter: "blur(16px)", scale: 0.9 }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
        >
          <span className="screen3__date-segment">24</span>
          <span className="screen3__date-divider">/</span>
          <span className="screen3__date-segment">07</span>
          <span className="screen3__date-divider">/</span>
          <span className="screen3__date-segment">92</span>
        </motion.h1>

        <motion.p
          className="screen3__label"
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          You're not old — you're a classic model with premium features.
        </motion.p>
      </div>

      {/* Cake overlay */}
      <AnimatePresence>
        {showCake && (
          <motion.div
            className="screen3__cake-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Cake cut={cakeCut} size={300} />
            {!cakeCut && (
              <motion.p
                className="screen3__cake-hint"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                Make a wish, then cut the cake ✨
              </motion.p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating button — hidden once letter shows */}
      {!showLetter && (
        <FloatingButton onClick={handleCutCake} disabled={cakeCut}>
          {!showCake ? "🎂 Cut Cake" : !cakeCut ? "🔪 Cut Now" : "✨ Celebrating ✨"}
        </FloatingButton>
      )}

      {/* Celebration effects */}
      <Confetti active={celebrate || showLetter} count={celebrate ? 100 : 60} />
      <FloatingHearts active={celebrate || showLetter} count={celebrate ? 26 : 16} />
      <Balloons active={celebrate || showLetter} />
      <PartyPoppers active={celebrate || showLetter} />

      {/* Letter screen */}
      <LetterScreen active={showLetter} />
    </section>
  );
}

export default Screen3;
