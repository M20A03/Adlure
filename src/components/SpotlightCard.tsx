"use client";

import { useRef, useState } from "react";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  featured?: boolean;
}

/**
 * 21st.dev-inspired mouse-tracking radial spotlight + optional animated border beam.
 */
export function SpotlightCard({
  children,
  className = "",
  featured = false,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setPos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0E0E14] transition-all duration-300 hover:border-[#D4AF37]/45 ${className}`}
    >
      {/* Animated conic border beam for featured cards */}
      {featured && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[1px] rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background:
              "radial-gradient(400px circle at var(--mx, 50%) var(--my, 50%), rgba(212,175,55,0.28), transparent 45%)",
          }}
        />
      )}

      {/* Mouse-tracking radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.opacity,
          background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(212, 175, 55, 0.12), transparent 45%)`,
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
