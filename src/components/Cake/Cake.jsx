import { motion } from 'framer-motion';
import './Cake.css';

function Cake({ cut = false, size = 280 }) {
  return (
    <motion.div
      className={`cake ${cut ? 'cake--cut' : ''}`}
      style={{ width: size }}
      initial={{ opacity: 0, scale: 0.6, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <svg viewBox="0 0 220 240" xmlns="http://www.w3.org/2000/svg" className="cake__svg" aria-hidden="true">
        <defs>
          {/* Bottom tier gradient */}
          <linearGradient id="cg-btm" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f9c8da" />
            <stop offset="60%" stopColor="#f0a0be" />
            <stop offset="100%" stopColor="#e07898" />
          </linearGradient>
          {/* Mid tier gradient */}
          <linearGradient id="cg-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fbd8e8" />
            <stop offset="60%" stopColor="#f4b0cc" />
            <stop offset="100%" stopColor="#e890b0" />
          </linearGradient>
          {/* Top tier gradient */}
          <linearGradient id="cg-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde8f2" />
            <stop offset="60%" stopColor="#f8c8de" />
            <stop offset="100%" stopColor="#f0a8c8" />
          </linearGradient>
          {/* Frosting gradient */}
          <linearGradient id="cg-frost" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff5fb" />
            <stop offset="100%" stopColor="#fce8f4" />
          </linearGradient>
          {/* Interior cross-section gradient - shows sponge layers */}
          <linearGradient id="cg-interior" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffe8d6" />
            <stop offset="18%" stopColor="#ffe8d6" />
            <stop offset="20%" stopColor="#e07898" />
            <stop offset="22%" stopColor="#ffe8d6" />
            <stop offset="48%" stopColor="#ffd6b8" />
            <stop offset="50%" stopColor="#e07898" />
            <stop offset="52%" stopColor="#ffd6b8" />
            <stop offset="78%" stopColor="#ffe0c8" />
            <stop offset="80%" stopColor="#e07898" />
            <stop offset="82%" stopColor="#ffe0c8" />
            <stop offset="100%" stopColor="#ffd6b8" />
          </linearGradient>
          {/* Plate gradient */}
          <linearGradient id="cg-plate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#f0e4ea" />
          </linearGradient>
          {/* Blade gradient */}
          <linearGradient id="cg-blade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#d8d8e0" />
            <stop offset="40%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#b0b0c0" />
          </linearGradient>
          {/* Clip for main cake body (removes slice region) */}
          <clipPath id="cake-main-clip">
            <path fillRule="evenodd"
              d="M 18 148 L 202 148 L 202 215 L 18 215 Z
                 M 110 136 L 68 215 L 152 215 Z" />
          </clipPath>
          {/* Clip for mid tier */}
          <clipPath id="cake-mid-clip">
            <path fillRule="evenodd"
              d="M 48 96 L 172 96 L 172 150 L 48 150 Z
                 M 110 136 L 68 215 L 152 215 Z" />
          </clipPath>
        </defs>

        {/* ── Plate ── */}
        <ellipse cx="110" cy="218" rx="98" ry="11" fill="url(#cg-plate)" stroke="#d4a5b5" strokeWidth="1.5" />

        {/* ── Interior cross-section (behind the slice piece) ── */}
        <path
          d="M 110 136 L 68 215 L 152 215 Z"
          fill="url(#cg-interior)"
          opacity={cut ? 1 : 0}
          style={{ transition: 'opacity 0.3s 0.4s' }}
        />
        {/* Interior edge highlights */}
        {cut && <>
          <line x1="110" y1="136" x2="68" y2="215" stroke="#e07898" strokeWidth="1.5" opacity="0.6" />
          <line x1="110" y1="136" x2="152" y2="215" stroke="#e07898" strokeWidth="1.5" opacity="0.6" />
        </>}

        {/* ── Bottom tier (clipped when cut to show gap) ── */}
        <g clipPath={cut ? 'url(#cake-main-clip)' : undefined}>
          <rect x="18" y="148" width="184" height="67" rx="8" fill="url(#cg-btm)" />
          {/* Side shading */}
          <rect x="18" y="148" width="10" height="67" rx="0" fill="rgba(0,0,0,0.06)" />
          <rect x="192" y="148" width="10" height="67" rx="0" fill="rgba(0,0,0,0.08)" />
        </g>

        {/* Bottom tier top ellipse (frosting surface) */}
        <ellipse cx="110" cy="148" rx="92" ry="10" fill="url(#cg-frost)" />

        {/* Frosting drips on bottom tier */}
        <path
          d="M 26 158
             C 32 158, 36 172, 40 162
             C 44 152, 50 172, 56 162
             C 62 152, 68 172, 74 162
             C 80 152, 86 172, 92 162
             C 98 152, 104 172, 110 162
             C 116 152, 122 172, 128 162
             C 134 152, 140 172, 146 162
             C 152 152, 158 172, 164 162
             C 170 152, 176 172, 182 162
             C 186 155, 190 158, 194 158
             L 194 150 L 26 150 Z"
          fill="#fff5fb"
          opacity="0.92"
        />

        {/* ── Middle tier ── */}
        <rect x="48" y="96" width="124" height="54" rx="7" fill="url(#cg-mid)" />
        <rect x="48" y="96" width="8" height="54" fill="rgba(0,0,0,0.05)" />
        <rect x="164" y="96" width="8" height="54" fill="rgba(0,0,0,0.08)" />

        {/* Middle tier top */}
        <ellipse cx="110" cy="96" rx="62" ry="7" fill="url(#cg-frost)" />

        {/* Frosting drips mid */}
        <path
          d="M 52 106
             C 58 106, 62 118, 67 108
             C 72 98, 78 118, 84 108
             C 90 98, 96 118, 102 108
             C 108 98, 114 118, 120 108
             C 126 98, 132 118, 138 108
             C 144 98, 150 118, 156 108
             C 160 100, 165 106, 168 106
             L 168 98 L 52 98 Z"
          fill="#fff5fb"
          opacity="0.92"
        />

        {/* Roses on mid tier */}
        {[72, 110, 148].map((cx, i) => (
          <g key={i} transform={`translate(${cx}, 123)`}>
            <circle r="7" fill="#d45878" opacity="0.9" />
            <circle r="4.5" fill="#e87898" />
            <circle r="2.5" fill="#f4a0b8" />
            <circle r="1" fill="#ffd0e0" />
          </g>
        ))}

        {/* ── Top tier ── */}
        <rect x="76" y="60" width="68" height="38" rx="6" fill="url(#cg-top)" />
        <rect x="76" y="60" width="7" height="38" fill="rgba(0,0,0,0.04)" />
        <rect x="137" y="60" width="7" height="38" fill="rgba(0,0,0,0.07)" />

        {/* Top tier top */}
        <ellipse cx="110" cy="60" rx="34" ry="5" fill="url(#cg-frost)" />

        {/* Frosting drips top */}
        <path
          d="M 80 70
             C 85 70, 88 80, 93 72
             C 98 64, 103 80, 108 72
             C 113 64, 118 80, 123 72
             C 128 64, 132 70, 140 70
             L 140 62 L 80 62 Z"
          fill="#fff5fb"
          opacity="0.92"
        />

        {/* Pearl borders */}
        {[150, 160, 170, 180, 190].map((y, ri) =>
          (ri === 0 ? [28,50,72,94,116,138,160,182,198] :
           ri === 1 ? [52,72,96,120,144,162] :
           ri === 2 ? [80,98,114,134] :
           []).map((cx, ci) => (
            <circle key={`p${ri}${ci}`} cx={cx} cy={y} r="3.5"
              fill="white" stroke="#d4a5b5" strokeWidth="0.8" opacity="0.85" />
          ))
        )}

        {/* ── Candle ── */}
        <defs>
          <linearGradient id="cg-candle" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffe0b0" />
            <stop offset="50%" stopColor="#fff8e8" />
            <stop offset="100%" stopColor="#ffd080" />
          </linearGradient>
        </defs>
        <rect x="105" y="28" width="10" height="34" rx="3" fill="url(#cg-candle)" stroke="#f0c060" strokeWidth="0.5" />
        {/* Candle stripes */}
        <rect x="105" y="35" width="10" height="3" fill="#ffb8c8" opacity="0.6" />
        <rect x="105" y="44" width="10" height="3" fill="#ffb8c8" opacity="0.6" />
        {/* Wick */}
        <line x1="110" y1="28" x2="110" y2="22" stroke="#444" strokeWidth="1.2" strokeLinecap="round" />

        {/* ── Flame ── */}
        <motion.g
          style={{ transformOrigin: '110px 18px' }}
          animate={{
            scale: cut ? 0 : [1, 1.12, 0.94, 1.08, 1],
            opacity: cut ? 0 : 1,
          }}
          transition={{
            scale: { duration: 1.4, repeat: Infinity, ease: 'easeInOut' },
            opacity: { duration: 0.3 },
          }}
        >
          <ellipse cx="110" cy="16" rx="9" ry="14" fill="#ffcc00" opacity="0.25" />
          <ellipse cx="110" cy="17" rx="5.5" ry="10" fill="#ff9500" />
          <ellipse cx="110" cy="19" rx="3.2" ry="6.5" fill="#ffdd00" />
          <ellipse cx="110" cy="21" rx="1.5" ry="3" fill="#ffffff" opacity="0.8" />
        </motion.g>

        {/* ── Smoke (only when cut) ── */}
        {cut && [
          { dx1: -4, dx2: 5,  dx3: -3, delay: 0.35 },
          { dx1:  3, dx2: -4, dx3:  5, delay: 0.55 },
          { dx1: -2, dx2:  3, dx3: -6, delay: 0.75 },
        ].map((s, i) => (
          <motion.path
            key={i}
            /* wispy S-curve rising from wick tip */
            d={`M 110 22 C ${110 + s.dx1} 14, ${110 + s.dx2} 6, ${110 + s.dx3} -4`}
            fill="none"
            stroke="rgba(160,140,150,0.55)"
            strokeWidth={2.5 - i * 0.5}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0, y: 0 }}
            animate={{
              pathLength: [0, 1, 1],
              opacity:    [0, 0.65, 0],
              y:          [0, -8, -18],
            }}
            transition={{
              duration: 2.2,
              delay: s.delay,
              ease: 'easeOut',
              repeat: Infinity,
              repeatDelay: 0.4,
              times: [0, 0.45, 1],
            }}
          />
        ))}

        {/* ── Slice piece (sits on top of interior, animates away on cut) ── */}
        <motion.g
          initial={{ x: 0, y: 0, rotate: 0 }}
          animate={cut
            ? { x: 55, y: 28, rotate: 18 }
            : { x: 0, y: 0, rotate: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: cut ? 0.3 : 0 }}
          style={{ transformOrigin: '110px 175px' }}
        >
          {/* Slice exterior (matches bottom tier) */}
          <path d="M 110 136 L 68 215 L 152 215 Z" fill="url(#cg-btm)" />
          {/* Slice frosting top edge */}
          <path d="M 68 215 L 110 136 L 152 215" fill="none"
            stroke="#fff5fb" strokeWidth="3" strokeLinecap="round" />
          {/* Slice interior face - visible on cut side */}
          <path d="M 68 215 L 110 136 L 152 215 Z"
            fill="url(#cg-interior)" opacity="0" />
          {/* Slice shading */}
          <path d="M 110 136 L 68 215 L 90 215 Z" fill="rgba(0,0,0,0.06)" />
        </motion.g>

        {/* ── Knife ── */}
        <motion.g
          style={{ transformOrigin: '148px 148px' }}
          initial={{ x: 80, y: -80, rotate: 40, opacity: 0 }}
          animate={cut
            ? {
                x: [80, 10, 0, 0, -60],
                y: [-80, -30, 0, 10, 50],
                rotate: [40, 20, 10, 8, 5],
                opacity: [0, 1, 1, 1, 0],
              }
            : { x: 80, y: -80, rotate: 40, opacity: 0 }}
          transition={{ duration: 2.2, ease: 'easeInOut', times: [0, 0.25, 0.5, 0.75, 1] }}
        >
          {/* Blade */}
          <path d="M 138 80 L 158 80 L 154 148 L 142 148 Z" fill="url(#cg-blade)" stroke="#aaa" strokeWidth="0.8" />
          {/* Blade sheen */}
          <path d="M 144 84 L 148 84 L 145 144 L 143 144 Z" fill="white" opacity="0.5" />
          {/* Guard */}
          <rect x="134" y="148" width="28" height="5" rx="2" fill="#888" />
          {/* Handle */}
          <rect x="137" y="153" width="22" height="44" rx="5" fill="#5a3020" />
          <rect x="139" y="158" width="18" height="4" fill="#3a2010" opacity="0.7" />
          <rect x="139" y="170" width="18" height="4" fill="#3a2010" opacity="0.7" />
          <rect x="139" y="182" width="18" height="4" fill="#3a2010" opacity="0.7" />
        </motion.g>
      </svg>
    </motion.div>
  );
}

export default Cake;
