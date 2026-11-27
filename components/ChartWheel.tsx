"use client";

import { motion, useReducedMotion } from "motion/react";

/* U+FE0E forces text presentation. Without it Windows swaps the zodiac signs
   for colour emoji tiles, which the planet glyphs never trigger. */
const TEXT = "︎";
const SIGNS = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"].map(
  (g) => g + TEXT,
);

/**
 * A plausible spread. Mercury sits 18 degrees from the Sun and Venus 38, both
 * inside the elongation each planet can actually reach, so the chart holds up
 * to anyone who reads it properly.
 */
const PLANETS = [
  { glyph: "☉", deg: 25, name: "Sun", lead: true },
  { glyph: "☿", deg: 7, name: "Mercury", lead: false },
  { glyph: "♀", deg: 63, name: "Venus", lead: false },
  { glyph: "☽", deg: 198, name: "Moon", lead: false },
  { glyph: "♂", deg: 112, name: "Mars", lead: false },
  { glyph: "♃", deg: 289, name: "Jupiter", lead: false },
  { glyph: "♄", deg: 334, name: "Saturn", lead: false },
];

/** Major aspects only, with the orbs a traditional reading would allow. */
const ASPECTS = [
  { angle: 180, orb: 6, hard: true },
  { angle: 120, orb: 6, hard: false },
  { angle: 90, orb: 5, hard: true },
  { angle: 60, orb: 4, hard: false },
];

const separation = (a: number, b: number) => {
  const d = Math.abs(a - b) % 360;
  return d > 180 ? 360 - d : d;
};

/** Every aspect the chart actually forms, worked out once at module load. */
const FOUND = PLANETS.flatMap((from, i) =>
  PLANETS.slice(i + 1).map((to, j) => {
    const d = separation(from.deg, to.deg);
    const match = ASPECTS.find((a) => Math.abs(d - a.angle) <= a.orb);
    return match ? { from: i, to: i + 1 + j, hard: match.hard } : null;
  }),
).filter((a): a is NonNullable<typeof a> => a !== null);

const C = 200;
const R_OUTER = 190;
const R_BAND = 158;
const R_GLYPH = 174;
const R_HOUSE_NUM = 144;
const R_PLANET = 118;
const R_ASPECT = 96;

/* Coordinates are rounded before they reach the DOM. Full-precision floats
   serialise differently on the server than in the browser, which React
   reports as a hydration mismatch. */
const round = (n: number) => Math.round(n * 1000) / 1000;

/**
 * Longitude to screen position. The Ascendant sits at the left, the way a
 * chart is drawn, and longitude increases anticlockwise from there, so the
 * first six houses fall below the horizon and the rest above.
 */
const pointAt = (deg: number, radius: number) => {
  const t = ((180 + deg) * Math.PI) / 180;
  return {
    x: round(C + Math.cos(t) * radius),
    y: round(C - Math.sin(t) * radius),
  };
};

/**
 * The brand mark: a whole sign chart, drawn flat and still. Each house holds
 * one sign, the way whole sign houses actually work.
 *
 * The wheel assembles itself once on load. Under prefers-reduced-motion the
 * finished chart renders immediately with no entrance at all.
 */
export default function ChartWheel({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  // Entrance timings, in seconds, so the sequence reads as one orchestrated
  // moment rather than several unrelated effects.
  const T = { rings: 0.2, signs: 1.0, houses: 1.3, planets: 1.9, aspects: 2.7 };

  const draw = (delay: number, duration: number) =>
    reduce
      ? { initial: false as const, animate: { pathLength: 1, opacity: 1 } }
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: {
            pathLength: { duration, delay, ease: [0.22, 1, 0.36, 1] as const },
            opacity: { duration: 0.3, delay },
          },
        };

  const fade = (delay: number) =>
    reduce
      ? { initial: false as const, animate: { opacity: 1, scale: 1 } }
      : {
          initial: { opacity: 0, scale: 0.7 },
          animate: { opacity: 1, scale: 1 },
          transition: {
            type: "spring" as const,
            stiffness: 150,
            damping: 15,
            delay,
          },
        };

  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      fill="none"
      role="img"
      aria-label="A whole sign astrological chart with its houses, signs and aspects drawn in"
    >
      <motion.circle
        cx={C}
        cy={C}
        r={R_OUTER}
        stroke="var(--color-platinum)"
        strokeOpacity="0.5"
        strokeWidth="1"
        {...draw(T.rings, 1.4)}
      />
      <motion.circle
        cx={C}
        cy={C}
        r={R_BAND}
        stroke="var(--color-platinum)"
        strokeOpacity="0.28"
        strokeWidth="1"
        {...draw(T.rings + 0.15, 1.4)}
      />
      <motion.circle
        cx={C}
        cy={C}
        r={R_ASPECT}
        stroke="var(--color-platinum)"
        strokeOpacity="0.16"
        strokeWidth="1"
        {...draw(T.houses, 1)}
      />

      {/* Degree ticks across the zodiac band, every 5 degrees. */}
      {Array.from({ length: 72 }, (_, i) => {
        const a = pointAt(i * 5, R_OUTER);
        const b = pointAt(i * 5, R_OUTER - (i % 6 === 0 ? 11 : 5));
        return (
          <motion.line
            key={`tick-${i}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="var(--color-platinum)"
            strokeOpacity={i % 6 === 0 ? 0.55 : 0.22}
            strokeWidth="1"
            {...draw(T.signs + i * 0.004, 0.4)}
          />
        );
      })}

      {/* Sign divisions, which in whole sign houses are the house cusps too. */}
      {Array.from({ length: 12 }, (_, i) => {
        const a = pointAt(i * 30, R_OUTER);
        const b = pointAt(i * 30, R_ASPECT);
        const isAngle = i % 3 === 0;
        return (
          <motion.line
            key={`cusp-${i}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="var(--color-platinum)"
            strokeOpacity={isAngle ? 0.42 : 0.14}
            strokeWidth="1"
            {...draw(T.houses + i * 0.03, 0.6)}
          />
        );
      })}

      {/* One sign per house, set in the middle of its own 30 degree span. */}
      {SIGNS.map((glyph, i) => {
        const { x, y } = pointAt(i * 30 + 15, R_GLYPH);
        return (
          <motion.text
            key={`sign-${i}`}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="17"
            fill="var(--color-silver)"
            style={{ transformOrigin: `${x}px ${y}px`, fontVariantEmoji: "text" }}
            {...fade(T.signs + i * 0.045)}
          >
            {glyph}
          </motion.text>
        );
      })}

      {/* House numbers, running from the Ascendant anticlockwise. */}
      {Array.from({ length: 12 }, (_, i) => {
        const { x, y } = pointAt(i * 30 + 15, R_HOUSE_NUM);
        return (
          <motion.text
            key={`house-${i}`}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="9"
            fill="var(--color-steel)"
            style={{ transformOrigin: `${x}px ${y}px` }}
            {...fade(T.houses + i * 0.03)}
          >
            {i + 1}
          </motion.text>
        );
      })}

      {FOUND.map((aspect, i) => {
        const a = pointAt(PLANETS[aspect.from].deg, R_ASPECT);
        const b = pointAt(PLANETS[aspect.to].deg, R_ASPECT);
        return (
          <motion.line
            key={`asp-${i}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="var(--color-silver)"
            strokeOpacity={aspect.hard ? 0.5 : 0.28}
            strokeWidth="1"
            strokeDasharray={aspect.hard ? undefined : "3 4"}
            {...draw(T.aspects + i * 0.09, 0.9)}
          />
        );
      })}

      {PLANETS.map((planet, i) => {
        const { x, y } = pointAt(planet.deg, R_PLANET);
        const tick = pointAt(planet.deg, R_BAND);
        return (
          <motion.g
            key={planet.name}
            style={{ transformOrigin: `${x}px ${y}px` }}
            {...fade(T.planets + i * 0.08)}
          >
            <line
              x1={x}
              y1={y}
              x2={tick.x}
              y2={tick.y}
              stroke="var(--color-platinum)"
              strokeOpacity="0.14"
              strokeWidth="1"
            />
            <circle cx={x} cy={y} r="14" fill="var(--color-smoke-900)" />
            <circle
              cx={x}
              cy={y}
              r="14"
              stroke={
                planet.lead ? "var(--color-signal)" : "var(--color-platinum)"
              }
              strokeOpacity={planet.lead ? 0.85 : 0.3}
              strokeWidth="1"
            />
            <text
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="15"
              fill={
                planet.lead ? "var(--color-signal)" : "var(--color-platinum)"
              }
              style={{ fontVariantEmoji: "text" }}
            >
              {planet.glyph}
            </text>
          </motion.g>
        );
      })}

      {/* The Ascendant, marked on the horizon where a chart puts it. */}
      <motion.g {...fade(T.aspects + 0.3)}>
        <line
          x1={C - R_OUTER - 6}
          y1={C}
          x2={C - R_BAND}
          y2={C}
          stroke="var(--color-signal)"
          strokeOpacity="0.8"
          strokeWidth="1.5"
        />
      </motion.g>
    </svg>
  );
}
