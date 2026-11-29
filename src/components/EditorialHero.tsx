"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { AdlureMark } from "./AdlureMark";
import { LondonFootpathScene } from "./LondonFootpathScene";
import { WorldEnvironmentBg } from "./WorldEnvironmentBg";

interface EditorialHeroProps {
  onOpenBooking: () => void;
}

const TYPEWRITER_PHRASES = [
  "Positioning your brand for UK luxury retail...",
  "Building presence, consumer trust & scale...",
  "Architecting your London market launch...",
];

/**
 * Light-mode editorial hero with a real London street & footpath environment
 * where multiple individual people walk and talk simultaneously about Adlure.
 */
export function EditorialHero({ onOpenBooking }: EditorialHeroProps) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [typedLen, setTypedLen] = useState(14);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const currentPhrase = TYPEWRITER_PHRASES[phraseIdx];
    if (prefersReduced) return;

    if (typedLen < currentPhrase.length) {
      const t = setTimeout(() => setTypedLen((n) => n + 1), 46);
      return () => clearTimeout(t);
    }

    const pause = setTimeout(() => {
      setTypedLen(0);
      setPhraseIdx((p) => (p + 1) % TYPEWRITER_PHRASES.length);
    }, 1800);
    return () => clearTimeout(pause);
  }, [typedLen, phraseIdx]);

  return (
    <section className="relative pt-24 sm:pt-28 pb-0 bg-[#FAFAFA] text-[#111827] overflow-hidden border-b border-black/10">
      <WorldEnvironmentBg />
      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 text-center">
        {/* Top Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs font-medium text-[#111827] shadow-2xs mb-5"
        >
          <span className="h-2 w-2 rounded-full bg-[#1B7A4E]" />
          <span>UK Growth &amp; Market Expansion</span>
        </motion.div>

        {/* Main Editorial Serif Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05, ease: "easeOut" }}
          className="font-serif text-5xl sm:text-6xl lg:text-[5rem] font-normal tracking-tight leading-[1.03] text-[#111827]"
        >
          Modern brands that{" "}
          <span className="italic text-[#1B7A4E]">scale in the UK.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
          className="mt-4 mx-auto max-w-2xl text-sm sm:text-base text-[#4B5563] leading-relaxed"
        >
          Adlure positions ambitious local businesses and international brands for the UK
          market, combining luxury identity, motion-led websites, and real-world brand
          activation in one growth partner.
        </motion.p>

        {/* CTA Button Group */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2 rounded-full bg-[#1B7A4E] px-6 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#15633E] active:scale-[0.98] cursor-pointer"
          >
            Book Strategy Call
            <ArrowRight className="h-4 w-4" />
          </button>

          <a
            href="#process"
            className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-6 py-3 text-sm font-medium text-[#111827] transition-colors hover:border-black/30 hover:bg-[#F3F4F6]"
          >
            <Play className="h-3.5 w-3.5 text-[#1B7A4E]" />
            See how it works
          </a>
        </motion.div>
      </div>

      {/* Central Hub + Live Typewriter Pill + Real London Footpath Environment */}
      <div className="relative z-10 mx-auto max-w-7xl mt-8 sm:mt-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 h-36 w-72 rounded-full bg-[#1B7A4E]/15 blur-2xl"
        />

        <div className="relative z-20 flex justify-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <AdlureMark size="lg" />
          </motion.div>
        </div>

        <div className="relative z-20 mt-4 flex justify-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.28 }}
            className="rounded-full border border-[#1B7A4E]/25 bg-white/95 backdrop-blur-sm px-4 py-2 shadow-md flex items-center gap-2 max-w-md"
          >
            <span className="shrink-0 rounded-full bg-[#E6F4ED] px-2.5 py-0.5 text-[11px] font-semibold text-[#1B7A4E]">
              AI · Brand Brief
            </span>
            <span className="text-xs sm:text-sm text-[#374151] truncate">
              {TYPEWRITER_PHRASES[phraseIdx].slice(0, typedLen)}
              <span className="inline-block w-0.5 h-3.5 bg-[#1B7A4E] ml-0.5 align-middle animate-pulse" />
            </span>
          </motion.div>
        </div>

        <LondonFootpathScene />
      </div>
    </section>
  );
}
