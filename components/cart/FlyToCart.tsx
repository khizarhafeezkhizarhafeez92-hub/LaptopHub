"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useCart } from "@/context/CartContext";

const PARTICLE_COLORS = ["#3b82f6", "#34d399", "#06b6d4", "#10b981", "#60a5fa"];

function getCartTarget(): { x: number; y: number } {
  const btn = document.querySelector<HTMLElement>("[data-cart-icon]");
  if (!btn) return { x: window.innerWidth - 48, y: 36 };
  const rect = btn.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

export default function FlyToCart() {
  const { flyAnimation, onFlyComplete } = useCart();
  const [target, setTarget] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (flyAnimation) {
      setTarget(getCartTarget());
    }
  }, [flyAnimation]);

  const particles = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
        delay: i * 0.04,
        offsetX: (Math.random() - 0.5) * 60,
        offsetY: (Math.random() - 0.5) * 40,
        size: 4 + Math.random() * 6,
      })),
    [flyAnimation?.key]
  );

  if (!flyAnimation) return null;

  const { from, image, name, key } = flyAnimation;
  const startX = from.left + from.width / 2;
  const startY = from.top + from.height / 2;
  const midX = (startX + target.x) / 2 + (startY > target.y ? 80 : -80);
  const midY = Math.min(startY, target.y) - 120;

  return (
    <AnimatePresence mode="wait">
      <div key={key} className="fixed inset-0 z-[100] pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full blur-[1px]"
            style={{
              width: p.size,
              height: p.size,
              background: p.color,
              boxShadow: `0 0 12px ${p.color}`,
              left: startX,
              top: startY,
            }}
            initial={{ opacity: 0.9, scale: 1 }}
            animate={{
              x: [0, midX - startX + p.offsetX, target.x - startX],
              y: [0, midY - startY + p.offsetY, target.y - startY],
              opacity: [0.9, 0.7, 0],
              scale: [1, 0.6, 0],
            }}
            transition={{
              duration: 0.85,
              delay: p.delay,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        ))}

        <motion.div
          className="absolute z-10 rounded-xl overflow-hidden shadow-2xl"
          style={{
            width: from.width * 0.5,
            height: from.height * 0.5,
            left: startX,
            top: startY,
            x: "-50%",
            y: "-50%",
          }}
          initial={{ scale: 1, opacity: 1 }}
          animate={{
            x: [0, midX - startX, target.x - startX],
            y: [0, midY - startY, target.y - startY],
            scale: [1, 0.55, 0.15],
            opacity: [1, 0.95, 0.4],
            rotate: [0, -8, 12],
          }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          onAnimationComplete={onFlyComplete}
        >
          <div className="relative w-full h-full ring-2 ring-[#34d399]/80 rounded-xl overflow-hidden">
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover"
              sizes="200px"
              unoptimized
            />
            <motion.div
              className="absolute inset-0 bg-gradient-to-tr from-[#3b82f6]/40 via-transparent to-[#34d399]/40"
              animate={{ opacity: [0.3, 0.8, 0.2] }}
              transition={{ duration: 0.9 }}
            />
          </div>
          <motion.div
            className="absolute -inset-4 rounded-2xl"
            style={{
              background:
                "radial-gradient(circle, rgba(52,211,153,0.45) 0%, rgba(59,130,246,0.2) 40%, transparent 70%)",
            }}
            animate={{ scale: [1, 1.8, 0.5], opacity: [0.6, 0.3, 0] }}
            transition={{ duration: 0.9 }}
          />
        </motion.div>

        <motion.div
          className="absolute rounded-full"
          style={{
            left: target.x,
            top: target.y,
            width: 48,
            height: 48,
            x: "-50%",
            y: "-50%",
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 2.2, 0], opacity: [0, 0.6, 0] }}
          transition={{ duration: 0.7, delay: 0.75 }}
        >
          <div className="w-full h-full rounded-full bg-gradient-to-r from-[#3b82f6]/50 to-[#34d399]/50 blur-md" />
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
