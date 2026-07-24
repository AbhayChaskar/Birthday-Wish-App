# 🎀 Birthday Wish — A Romantic Surprise Experience

A premium, emotionally engaging birthday wish web application built with **React + Vite** and **Framer Motion**. Built as a sequence of interactive screens with smooth animations, transitions, and delightful micro-interactions.

---

## ✨ Features

- 🎀 **Multi-stage interactive flow** — start button → age validation → wish → polaroid + iPhone-style passcode → date reveal → cake cutting + celebration
- 💖 **Premium luxury romantic palette** — dusty rose, blush pink, mauve, soft lavender, rose gold, cream
- 🪞 **iPhone-style passcode** — glassmorphism keypad with semi-transparent buttons and press animations
- 📸 **Polaroid photo card** — white frame, washi tape, shadow, hover lift
- 🎂 **Animated cake** with knife-cutting animation built in SVG + Framer Motion
- 🎉 **Celebration effects** — floating hearts, confetti, sparkles, soft glowing particles
- 🎵 **Birthday music** with a beautiful floating "Cut Cake" button trigger
- 🎀 **Animated decorative pink bows** — entrance unfurl + continuous sway + shimmer + glow
- 📱 **Fully responsive** — mobile-first, premium on all screen sizes
- ♿ **Accessible** — proper ARIA labels, keyboard support, reduced-motion respected

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open in browser
# Vite will print a local URL (typically http://localhost:5173)
```

To build for production:

```bash
npm run build
npm run preview
```

---

## 🎵 Adding Music (Optional but recommended)

Drop your birthday song into:

```
public/music/birthday-song.mp3
```

If the file is missing, the cake-cutting animation still plays — music is just silently skipped.

---

## 🖼️ Replacing the Polaroid Photo

The polaroid in Screen 2 loads from:

```
public/images/birthday-photo.jpg
```

Replace this file with your own photo (any JPG/PNG renamed to `birthday-photo.jpg`).

---

## 🔐 Defaults

- **Correct age:** `34`
- **Passcode:** `010101`
- **Date displayed on Screen 3:** `01 / 01 / 01`

Change these in:
- `src/pages/Screen1/Screen1.jsx` → `CORRECT_AGE`
- `src/pages/Screen2/Screen2.jsx` → `correctCode` prop
- `src/pages/Screen3/Screen3.jsx` → date segments

---

## 📂 Folder Structure

```
birthday-wish-app/
├── public/
│   ├── images/
│   │   ├── background-balloons.png   ← Screen 3 background
│   │   ├── pink-bow.png              ← Animated decorative bow
│   │   └── birthday-photo.jpg        ← Polaroid photo (replace with your own)
│   └── music/
│       └── birthday-song.mp3         ← Drop your song here
├── src/
│   ├── components/
│   │   ├── AnimatedBow/              ← Sway + shimmer + glow bow
│   │   ├── AnimatedText/             ← Typewriter w/ gradient
│   │   ├── Button/                   ← Reusable premium button
│   │   ├── Cake/                     ← SVG cake + animated knife
│   │   ├── Confetti/                 ← Falling colored pieces
│   │   ├── ErrorMessage/             ← Shake-in error toast
│   │   ├── FloatingButton/           ← Bottom-anchored CTA
│   │   ├── FloatingHearts/           ← Rising hearts
│   │   ├── Particles/                ← Soft glowing background dots
│   │   ├── Passcode/                 ← iPhone-style keypad
│   │   └── Polaroid/                 ← Tilted photo card
│   ├── pages/
│   │   ├── Screen1/                  ← Start → age → wish flow
│   │   ├── Screen2/                  ← Polaroid + passcode
│   │   └── Screen3/                  ← Date reveal + cake
│   ├── hooks/
│   │   └── useAudio.js               ← Audio control hook
│   ├── animations/
│   │   └── variants.js               ← Shared Framer Motion variants
│   ├── styles/
│   │   ├── variables.css             ← Design tokens
│   │   └── global.css                ← Resets + base styles
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

Each component lives in its **own folder** with **its own external CSS file** — no inline styling, no shared style soup.

---

## 🎨 Design System

All design tokens live in **`src/styles/variables.css`** as CSS custom properties. Edit one file to retheme the whole app:

| Token | Value |
|---|---|
| `--color-dusty-rose` | `#C9A0A6` |
| `--color-blush-pink` | `#F9D5E5` |
| `--color-mauve-pink` | `#D4A5B5` |
| `--color-soft-lavender` | `#EED6F7` |
| `--color-rose-gold` | `#B76E79` |
| `--color-warm-white` | `#FFF8F3` |
| `--color-cream` | `#FDF6F0` |
| `--gradient-background` | dusty pink → blush → lavender |
| `--gradient-button` | blush → lavender pink → lavender |

Fonts are loaded from Google Fonts in `index.html`: **Playfair Display**, **Cormorant Garamond**, **Poppins**.

---

## 🧠 Architecture Notes

- **State-based screen routing** (no router needed) — `App.jsx` orchestrates which screen is mounted; `AnimatePresence` handles crossfade page transitions.
- **Each component is self-contained** — its own folder, its own `.jsx`, its own `.css`.
- **Animation language is centralized** in `src/animations/variants.js` so every fade/blur/slide feels consistent.
- **No external UI libraries** — only `framer-motion` for orchestration. All visuals are hand-built.

---

## ❤️ Made with love

Enjoy! May the recipient feel as special as they are.
