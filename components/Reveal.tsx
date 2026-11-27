"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Entrance for a single block of hero copy. The stagger is set by the caller
 * so the whole hero reads as one sequence rather than several unrelated
 * effects. Static under prefers-reduced-motion.
 */
export default function Reveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const reduce = useReducedMotion();

  if (reduce) return <>{children}</>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
