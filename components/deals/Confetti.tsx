"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const COLORS = ["#3b82f6", "#34d399", "#06b6d4", "#10b981", "#60a5fa", "#fbbf24"];

type ConfettiProps = {
  active: boolean;
};

export default function Confetti({ active }: ConfettiProps) {
  const [pieces] = useState(() =>
    Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 0.4,
      duration: 1.8 + Math.random() * 1.2,
      color: COLORS[i % COLORS.length],
      size: 6 + Math.random() * 8,
      rotate: Math.random() * 360,
    }))
  );

  if (!active) return null;

  return (
    <div className="fixed inset-0 z-[200] pointer-events-none overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-sm"
          style={{
            left: `${p.x}%`,
            top: -20,
            width: p.size,
            height: p.size * 0.6,
            background: p.color,
            boxShadow: `0 0 6px ${p.color}`,
          }}
          initial={{ y: -20, opacity: 1, rotate: 0 }}
          animate={{
            y: typeof window !== "undefined" ? window.innerHeight + 40 : 900,
            opacity: [1, 1, 0],
            rotate: p.rotate + 720,
            x: (Math.random() - 0.5) * 120,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: "easeIn",
          }}
        />
      ))}
    </div>
  );
}

export function useConfettiBurst(active: boolean, durationMs = 3500) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (active) {
      setShow(true);
      const t = setTimeout(() => setShow(false), durationMs);
      return () => clearTimeout(t);
    }
    setShow(false);
  }, [active, durationMs]);

  return show;
}
