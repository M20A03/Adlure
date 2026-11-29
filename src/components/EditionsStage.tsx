"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { PROCESS_STEPS } from "@/data/adlure";

/**
 * Compact, responsive 4-Phase Process section with shared-element `layoutId`
 * sliding tab indicator and curtain image reveal.
 */
export function EditionsStage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PROCESS_STEPS[activeIndex];

  return (
    <section
      id="process"
      className="py-16 sm:py-22 px-5 sm:px-8 bg-[#141413] text-[#F7F5F0]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C8A97E] mb-2">
              The Process
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight">
              Expansion, <span className="italic text-[#C8A97E]">perfected.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#A5A29B]">
            Four structured phases taking brands from initial UK market strategy to compounding
            digital and retail scale.
          </p>
        </div>

        {/* Phase Tabs with Smooth Shared-Element Indicator */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="relative text-left rounded-xl border border-white/10 p-4 transition-colors cursor-pointer overflow-hidden"
              >
                {isActive && (
                  <motion.div
                    layoutId="process-active-pill"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    className="absolute inset-0 rounded-xl border border-[#C8A97E] bg-[#22201D]"
                  />
                )}
                <div className="relative z-10">
                  <span className="font-mono text-[11px] text-[#C8A97E]">{step.number}</span>
                  <p className="font-serif text-xl sm:text-2xl mt-1 text-[#F7F5F0]">
                    {step.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Phase Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.number}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-2xl border border-white/10 bg-[#1B1A18] overflow-hidden"
          >
            <motion.div
              initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 relative min-h-[220px] sm:min-h-[280px]"
            >
              <img
                src={current.image}
                alt={current.title}
                className="h-full w-full object-cover"
              />
            </motion.div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C8A97E] mb-2">
                  Phase {current.number} · {current.subtitle}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#F7F5F0] mb-3">
                  {current.title}
                </h3>
                <p className="text-sm sm:text-base text-[#C4C0B8] leading-relaxed">
                  {current.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-4 border-t border-white/10">
                {current.outputs.map((output, i) => (
                  <motion.div
                    key={output}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 * i, duration: 0.3 }}
                    className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/25 px-3 py-2.5 text-xs text-[#F7F5F0]"
                  >
                    <Check className="h-3.5 w-3.5 text-[#C8A97E] shrink-0" />
                    <span>{output}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
