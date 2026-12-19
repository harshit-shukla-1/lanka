import { motion } from "framer-motion";

// Purely decorative: concentric orbits and a slowly turning arc.
const HeroVisual = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    <div className="grid-bg fade-mask absolute inset-0" />
    <div className="absolute left-1/2 top-[38%] h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px] md:left-[72%]" />
    <svg viewBox="0 0 600 600" className="absolute left-1/2 top-[40%] w-[680px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-60 md:left-[72%] md:w-[760px]">
      <defs>
        <linearGradient id="arc" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="hsl(43 74% 60%)" stopOpacity="0" />
          <stop offset="100%" stopColor="hsl(43 74% 60%)" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      {[90, 150, 210, 270].map((r) => (
        <circle key={r} cx="300" cy="300" r={r} fill="none" stroke="hsl(40 20% 96% / 0.08)" strokeWidth="1" />
      ))}
      <circle cx="300" cy="300" r="210" fill="none" stroke="hsl(43 74% 49% / 0.25)" strokeWidth="1" strokeDasharray="2 8" />
      <motion.g
        style={{ originX: "300px", originY: "300px" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        <path d="M300 30 A270 270 0 0 1 570 300" fill="none" stroke="url(#arc)" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="570" cy="300" r="3.5" fill="hsl(43 74% 60%)" />
      </motion.g>
      <motion.g
        style={{ originX: "300px", originY: "300px" }}
        animate={{ rotate: -360 }}
        transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="300" cy="150" r="2.5" fill="hsl(40 20% 96% / 0.6)" />
        <circle cx="90" cy="300" r="2" fill="hsl(40 20% 96% / 0.4)" />
      </motion.g>
      <circle cx="300" cy="300" r="4" fill="hsl(43 74% 49%)" />
    </svg>
  </div>
);

export default HeroVisual;
