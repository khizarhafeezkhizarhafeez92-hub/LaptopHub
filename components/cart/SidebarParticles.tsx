"use client";

import { motion } from "framer-motion";

export default function SidebarParticles() {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    x: `${8 + (i * 5.2) % 88}%`,
    y: `${10 + (i * 7.3) % 80}%`,
    size: 2 + (i % 4),
    delay: i * 0.3,
    duration: 4 + (i % 5),
    color: ["#3b82f6", "#34d399", "#06b6d4"][i % 3],
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full blur-[1px]"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 8px ${p.color}`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.7, 0.2],
            scale: [1, 1.4, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
