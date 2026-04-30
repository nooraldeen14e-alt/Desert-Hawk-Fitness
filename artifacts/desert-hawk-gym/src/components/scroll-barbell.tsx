import { useRef, useEffect, useState } from "react";
import { motion, useSpring, useTransform, animate } from "framer-motion";

// Plate config: visual radius, colour, weight (kg per side)
const PLATES = [
  { r: 56, color: "#ff5500", rim: "#cc3300", weight: 20 },
  { r: 48, color: "#cc3300", rim: "#992200", weight: 15 },
  { r: 40, color: "#ff7700", rim: "#cc5500", weight: 10 },
  { r: 32, color: "#ff9900", rim: "#cc7700", weight:  5 },
];

const BAR_WEIGHT = 20;

function totalKg(loaded: number) {
  return BAR_WEIGHT + PLATES.slice(0, loaded).reduce((s, p) => s + p.weight, 0) * 2;
}

// ── Single plate (SVG, slides in from side) ──────────────────────
function Plate({
  x,
  side,
  cfg,
  visible,
}: {
  x: number;
  side: "left" | "right";
  cfg: (typeof PLATES)[0];
  visible: boolean;
}) {
  const offscreen = side === "right" ? x + 280 : x - 280;
  return (
    <motion.g
      initial={{ translateX: offscreen - x }}
      animate={{ translateX: visible ? 0 : offscreen - x }}
      transition={{ type: "spring", stiffness: 90, damping: 18 }}
    >
      {/* Plate body */}
      <ellipse cx={x} cy={0} rx={10} ry={cfg.r} fill={cfg.color} />
      {/* Highlight rim */}
      <ellipse
        cx={x}
        cy={0}
        rx={10}
        ry={cfg.r}
        fill="none"
        stroke={cfg.rim}
        strokeWidth={2}
      />
      {/* Sheen */}
      <ellipse
        cx={x - 3}
        cy={-cfg.r * 0.35}
        rx={3}
        ry={cfg.r * 0.22}
        fill="rgba(255,255,255,0.18)"
      />
    </motion.g>
  );
}

// ── Animated weight counter ──────────────────────────────────────
function KgCounter({ target }: { target: number }) {
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    const ctrl = animate(display, target, {
      duration: 0.6,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return ctrl.stop;
  }, [target]);

  return <>{display}</>;
}

// ── Main exported section ────────────────────────────────────────
export function ScrollBarbell() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [platesLoaded, setPlatesLoaded] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const sectionH = el.offsetHeight - window.innerHeight;
      const scrolled = -rect.top;
      const pct = Math.min(Math.max(scrolled / sectionH, 0), 1);
      setProgress(pct);
      setPlatesLoaded(Math.min(PLATES.length, Math.floor(pct * (PLATES.length + 0.99))));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const kg = totalKg(platesLoaded);

  // Right-side plate X positions (stacking outward from collar)
  const collarR = 128;
  const collarL = -128;
  const plateSpacing = 22;

  return (
    <section ref={sectionRef} className="relative" style={{ height: "350vh" }}>
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center bg-black overflow-hidden">

        {/* Ambient glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 45% at 50% 58%, rgba(255,85,0,0.13) 0%, transparent 70%)",
          }}
        />

        {/* Label */}
        <p className="font-display uppercase tracking-[0.3em] text-gray-500 text-xs mb-3 z-10">
          Scroll to Load the Bar
        </p>
        <h2 className="font-display uppercase text-white text-4xl md:text-6xl tracking-widest mb-10 z-10 text-center">
          Build Your <span className="text-primary">Strength</span>
        </h2>

        {/* SVG Barbell */}
        <div className="w-full max-w-3xl z-10 px-4">
          <svg
            viewBox="-350 -80 700 160"
            width="100%"
            xmlns="http://www.w3.org/2000/svg"
            overflow="visible"
          >
            <defs>
              <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e0e0e0" />
                <stop offset="40%" stopColor="#aaaaaa" />
                <stop offset="100%" stopColor="#666666" />
              </linearGradient>
              <linearGradient id="knurlGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#555555" />
                <stop offset="100%" stopColor="#222222" />
              </linearGradient>
              <linearGradient id="collarGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#444444" />
                <stop offset="100%" stopColor="#111111" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Drop shadow */}
            <ellipse cx={0} cy={72} rx={280} ry={10} fill="rgba(0,0,0,0.5)" />

            {/* ── Right plates (drawn back-to-front, innermost last) ── */}
            {[...PLATES].reverse().map((cfg, ri) => {
              const i = PLATES.length - 1 - ri;
              const x = collarR + 12 + i * plateSpacing + 10;
              return (
                <Plate key={`r${i}`} x={x} side="right" cfg={cfg} visible={i < platesLoaded} />
              );
            })}

            {/* ── Left plates ── */}
            {[...PLATES].reverse().map((cfg, ri) => {
              const i = PLATES.length - 1 - ri;
              const x = collarL - 12 - i * plateSpacing - 10;
              return (
                <Plate key={`l${i}`} x={x} side="left" cfg={cfg} visible={i < platesLoaded} />
              );
            })}

            {/* Bar shaft */}
            <rect x={-315} y={-6} width={630} height={12} fill="url(#barGrad)" rx={3} />

            {/* Centre knurl */}
            <rect x={-55} y={-8} width={110} height={16} fill="url(#knurlGrad)" rx={2} />
            {/* Knurl lines */}
            {Array.from({ length: 14 }).map((_, i) => (
              <line
                key={i}
                x1={-52 + i * 8}
                y1={-8}
                x2={-52 + i * 8}
                y2={8}
                stroke="rgba(255,255,255,0.06)"
                strokeWidth={1}
              />
            ))}

            {/* Collars */}
            <rect x={collarR} y={-14} width={20} height={28} fill="url(#collarGrad)" rx={2} />
            <rect x={collarL - 20} y={-14} width={20} height={28} fill="url(#collarGrad)" rx={2} />

            {/* Bar end caps */}
            <rect x={-330} y={-8} width={18} height={16} fill="#888" rx={3} />
            <rect x={312} y={-8} width={18} height={16} fill="#888" rx={3} />
          </svg>
        </div>

        {/* Weight display */}
        <div className="z-10 mt-8 flex flex-col items-center gap-3">
          <p className="font-display uppercase tracking-widest text-4xl md:text-5xl text-primary tabular-nums">
            <KgCounter target={kg} /> kg
          </p>
          <p className="font-sans text-gray-500 text-xs uppercase tracking-[0.25em]">
            {platesLoaded === 0
              ? "Bare bar — keep scrolling"
              : platesLoaded === PLATES.length
              ? "Fully loaded — you're ready"
              : `Loading… ${PLATES.length - platesLoaded} plate${PLATES.length - platesLoaded !== 1 ? "s" : ""} to go`}
          </p>

          {/* Plate indicator dots */}
          <div className="flex gap-3 mt-2 items-center">
            {PLATES.map((p, i) => (
              <motion.div
                key={i}
                animate={{
                  scale: i < platesLoaded ? 1 : 0.7,
                  opacity: i < platesLoaded ? 1 : 0.3,
                }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                style={{
                  width: 12 + (PLATES.length - i) * 3,
                  height: 12 + (PLATES.length - i) * 3,
                  borderRadius: "50%",
                  background: i < platesLoaded ? p.color : "transparent",
                  border: `2px solid ${i < platesLoaded ? p.color : "#333"}`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Progress bar */}
        <div className="absolute bottom-8 w-64 h-px bg-gray-800">
          <motion.div
            className="h-full bg-primary"
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
      </div>
    </section>
  );
}
