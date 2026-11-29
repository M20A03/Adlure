"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface CrowdWalker {
  id: string;
  image: string;
  alt: string;
  lane: "front" | "mid" | "back";
  duration: number;
  delay: number;
  bottom: number;
  widthClass: string;
  stepDuration: number;
  tag?: string;
  badgeClass?: string;
  quotes?: string[];
  hideOnMobile?: boolean;
}

const CROWD: CrowdWalker[] = [
  // FOREGROUND ROW (6 walkers)
  {
    id: "f1",
    image: "/images/walkers/walker-1.png",
    alt: "UK founder walking",
    lane: "front",
    duration: 22,
    delay: -1.5,
    bottom: 8,
    widthClass: "w-[74px] sm:w-[92px]",
    stepDuration: 0.72,
    tag: "UK Founder",
    badgeClass: "bg-[#DCFCE7] text-[#166534]",
    quotes: [
      "Adlure handled our UK launch in 90 days",
      "Our packaging stands out in London retail",
    ],
  },
  {
    id: "f2",
    image: "/images/walkers/walker-2.png",
    alt: "Creative director walking",
    lane: "front",
    duration: 24,
    delay: -5.5,
    bottom: 8,
    widthClass: "w-[72px] sm:w-[90px]",
    stepDuration: 0.76,
    tag: "Web & Motion",
    badgeClass: "bg-[#E0F2FE] text-[#075985]",
    quotes: [
      "Their motion-led site doubled our enquiries",
      "Feels like a Mayfair flagship, not a template",
    ],
  },
  {
    id: "f3",
    image: "/images/walkers/walker-1.png",
    alt: "Retail buyer walking",
    lane: "front",
    duration: 23,
    delay: -9.5,
    bottom: 8,
    widthClass: "w-[74px] sm:w-[92px]",
    stepDuration: 0.74,
    tag: "Pop-Up & PR",
    badgeClass: "bg-[#FEF3C7] text-[#92400E]",
    quotes: [
      "Creator seeding sold out week one",
      "Direct bookings jumped 3x after rebrand",
    ],
    hideOnMobile: true,
  },
  {
    id: "f4",
    image: "/images/walkers/walker-2.png",
    alt: "Beauty founder walking",
    lane: "front",
    duration: 25,
    delay: -13.5,
    bottom: 8,
    widthClass: "w-[70px] sm:w-[88px]",
    stepDuration: 0.78,
    tag: "Beauty D2C",
    badgeClass: "bg-[#FCE7F3] text-[#9D174D]",
    quotes: [
      "Paid social & positioning finally click",
      "Conversion rate jumped 2.8x in 6 weeks",
    ],
  },
  {
    id: "f5",
    image: "/images/walkers/walker-1.png",
    alt: "Luxury brand executive walking",
    lane: "front",
    duration: 21,
    delay: -17.5,
    bottom: 8,
    widthClass: "w-[74px] sm:w-[92px]",
    stepDuration: 0.7,
    tag: "Luxury Brand",
    badgeClass: "bg-[#E0F2FE] text-[#075985]",
    quotes: [
      "Best UK growth partner we have hired",
      "Turned our startup into a category leader",
    ],
    hideOnMobile: true,
  },
  {
    id: "f6",
    image: "/images/walkers/walker-2.png",
    alt: "Hospitality founder walking",
    lane: "front",
    duration: 24,
    delay: -21.5,
    bottom: 8,
    widthClass: "w-[72px] sm:w-[90px]",
    stepDuration: 0.75,
    hideOnMobile: true,
  },

  // MID-GROUND ROW (5 walkers)
  {
    id: "m1",
    image: "/images/walkers/walker-2.png",
    alt: "Midground pedestrian walking",
    lane: "mid",
    duration: 27,
    delay: -3,
    bottom: 18,
    widthClass: "w-[62px] sm:w-[78px]",
    stepDuration: 0.82,
  },
  {
    id: "m2",
    image: "/images/walkers/walker-1.png",
    alt: "Midground pedestrian walking",
    lane: "mid",
    duration: 26,
    delay: -8,
    bottom: 18,
    widthClass: "w-[62px] sm:w-[78px]",
    stepDuration: 0.8,
  },
  {
    id: "m3",
    image: "/images/walkers/walker-2.png",
    alt: "Midground pedestrian walking",
    lane: "mid",
    duration: 28,
    delay: -14,
    bottom: 18,
    widthClass: "w-[62px] sm:w-[78px]",
    stepDuration: 0.84,
    hideOnMobile: true,
  },
  {
    id: "m4",
    image: "/images/walkers/walker-1.png",
    alt: "Midground pedestrian walking",
    lane: "mid",
    duration: 27,
    delay: -19,
    bottom: 18,
    widthClass: "w-[62px] sm:w-[78px]",
    stepDuration: 0.81,
    hideOnMobile: true,
  },
  {
    id: "m5",
    image: "/images/walkers/walker-2.png",
    alt: "Midground pedestrian walking",
    lane: "mid",
    duration: 26,
    delay: -24,
    bottom: 18,
    widthClass: "w-[62px] sm:w-[78px]",
    stepDuration: 0.79,
    hideOnMobile: true,
  },

  // BACKGROUND ROW (5 walkers)
  {
    id: "b1",
    image: "/images/walkers/walker-1.png",
    alt: "Background pedestrian walking",
    lane: "back",
    duration: 31,
    delay: -2,
    bottom: 28,
    widthClass: "w-[50px] sm:w-[64px]",
    stepDuration: 0.9,
  },
  {
    id: "b2",
    image: "/images/walkers/walker-2.png",
    alt: "Background pedestrian walking",
    lane: "back",
    duration: 32,
    delay: -8,
    bottom: 28,
    widthClass: "w-[50px] sm:w-[64px]",
    stepDuration: 0.92,
  },
  {
    id: "b3",
    image: "/images/walkers/walker-1.png",
    alt: "Background pedestrian walking",
    lane: "back",
    duration: 30,
    delay: -14,
    bottom: 28,
    widthClass: "w-[50px] sm:w-[64px]",
    stepDuration: 0.88,
    hideOnMobile: true,
  },
  {
    id: "b4",
    image: "/images/walkers/walker-2.png",
    alt: "Background pedestrian walking",
    lane: "back",
    duration: 32,
    delay: -20,
    bottom: 28,
    widthClass: "w-[50px] sm:w-[64px]",
    stepDuration: 0.9,
    hideOnMobile: true,
  },
  {
    id: "b5",
    image: "/images/walkers/walker-1.png",
    alt: "Background pedestrian walking",
    lane: "back",
    duration: 31,
    delay: -26,
    bottom: 28,
    widthClass: "w-[50px] sm:w-[64px]",
    stepDuration: 0.89,
    hideOnMobile: true,
  },
];

/**
 * Busy crowded London footpath scene: 16 pedestrians across 3 depth lanes
 * all walking forward in the same direction (zero backward-facing walkers)
 * with live speech bubbles on foreground walkers.
 */
export function LondonFootpathScene() {
  const [quoteTick, setQuoteTick] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;
    const t = setInterval(() => setQuoteTick((n) => n + 1), 3600);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative w-full h-[300px] sm:h-[340px] lg:h-[365px] overflow-hidden mt-4 sm:mt-6">
      {/* 1. Subtle Photorealistic London Architecture Atmospheric Layer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/images/hero-london.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-[0.14] grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAFA] via-[#FAFAFA]/45 to-transparent" />
      </div>

      {/* 2. Perspective Footpath Pavement & Curb */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-14 sm:h-16 border-t-2 border-[#111827]/70 bg-[#EFECE4]"
      >
        <div
          className="h-full w-full opacity-30"
          style={{
            backgroundImage:
              "repeating-linear-gradient(112deg, transparent 0px, transparent 74px, #111827 74px, #111827 76px)",
          }}
        />
        <div className="absolute bottom-0 inset-x-0 h-3 bg-black/10 border-t border-black/15" />
      </div>

      {/* 3. Busy 16-Person Forward-Walking Crowd */}
      <div className="relative z-10 h-full w-full">
        {CROWD.map((char, idx) => {
          const quote =
            char.quotes && char.quotes[(quoteTick + idx) % char.quotes.length];
          const zIdx = char.lane === "back" ? 5 : char.lane === "mid" ? 12 : 20;
          const opacity = char.lane === "back" ? 0.42 : char.lane === "mid" ? 0.72 : 1;
          // walker-2 naturally faces left, so flip it once to face right (forward)
          const faceForward = char.image.includes("walker-2");

          return (
            <motion.div
              key={char.id}
              initial={{ x: "-12vw" }}
              animate={{ x: "105vw" }}
              transition={{
                duration: char.duration,
                repeat: Infinity,
                ease: "linear",
                delay: char.delay,
              }}
              style={{
                bottom: `${char.bottom}px`,
                zIndex: zIdx,
              }}
              className={`absolute left-0 flex flex-col items-center will-change-transform ${
                char.hideOnMobile ? "hidden md:flex" : "flex"
              }`}
            >
              {char.lane === "front" && char.tag && quote && (
                <div className={`relative z-30 ${idx % 2 === 1 ? "mb-6" : "mb-2"}`}>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${char.id}-${quoteTick % (char.quotes?.length || 1)}`}
                      initial={{ opacity: 0, y: 5, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4, scale: 0.96 }}
                      transition={{ duration: 0.25 }}
                      className="relative rounded-2xl border border-black/15 bg-white px-2.5 py-1 sm:px-3 sm:py-1.5 shadow-md flex items-center gap-1.5 max-w-[82vw] sm:max-w-none sm:whitespace-nowrap"
                    >
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold ${char.badgeClass}`}
                      >
                        {char.tag}
                      </span>
                      <span className="text-[10px] sm:text-[11px] font-medium text-[#111827] truncate">
                        &ldquo;{quote}&rdquo;
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rotate-45 border-r border-b border-black/15 bg-white"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}

              <div className={faceForward ? "-scale-x-100" : undefined}>
                <motion.img
                  src={char.image}
                  alt={char.alt}
                  animate={{ y: [0, -2, 0] }}
                  transition={{
                    duration: char.stepDuration,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: idx * 0.1,
                  }}
                  style={{ opacity }}
                  className={`${char.widthClass} h-auto object-contain select-none pointer-events-none`}
                />
              </div>

              <div
                aria-hidden="true"
                className={`-mt-1 h-2 rounded-full bg-black/15 blur-[2px] ${
                  char.lane === "back"
                    ? "w-7 opacity-40"
                    : char.lane === "mid"
                    ? "w-10 opacity-70"
                    : "w-12 sm:w-14"
                }`}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
