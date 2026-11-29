"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { BRAND_CONCEPTS } from "@/data/adlure";

interface ConceptShowcaseProps {
  onOpenBooking: (presetSector?: string) => void;
}

/**
 * Mobile-safe Strategic Brand Concepts showcase:
 * clean 4-card visual selector (horizontal scroll-snap on mobile, 4-col grid on desktop)
 * paired with a unified Alabaster/Stone blueprint panel.
 */
export function ConceptShowcase({ onOpenBooking }: ConceptShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = BRAND_CONCEPTS[activeIndex];

  return (
    <section
      id="concepts"
      className="py-16 sm:py-22 px-5 sm:px-8 bg-[#F7F5F0] text-[#141413] border-t border-black/10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9A7B4F] mb-2">
              Strategic Brand Concepts
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight">
              Blueprints for <span className="italic text-[#9A7B4F]">UK authority.</span>
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="max-w-md text-sm text-[#6B665E]">
              Select a concept to inspect how Adlure approaches UK market entry, luxury positioning,
              and brand transformation.
            </p>
            <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
              <button
                type="button"
                aria-label="Previous concept"
                onClick={() =>
                  setActiveIndex((i) => (i - 1 + BRAND_CONCEPTS.length) % BRAND_CONCEPTS.length)
                }
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-[#141413] transition-colors hover:border-[#9A7B4F] hover:text-[#9A7B4F] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="font-mono text-xs text-[#6B665E] min-w-[42px] text-center">
                0{activeIndex + 1}/0{BRAND_CONCEPTS.length}
              </span>
              <button
                type="button"
                aria-label="Next concept"
                onClick={() => setActiveIndex((i) => (i + 1) % BRAND_CONCEPTS.length)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-[#141413] transition-colors hover:border-[#9A7B4F] hover:text-[#9A7B4F] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile-safe horizontal snap cards / Desktop 4-col visual grid */}
        <div className="flex md:grid md:grid-cols-4 gap-4 overflow-x-auto -mx-5 px-5 md:mx-0 md:px-0 pb-3 md:pb-0 mb-6 snap-x snap-mandatory">
          {BRAND_CONCEPTS.map((concept, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={concept.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group relative snap-start shrink-0 w-[78vw] sm:w-[260px] md:w-auto text-left rounded-2xl overflow-hidden border transition-all cursor-pointer ${
                  isActive
                    ? "border-[#141413] shadow-lg bg-white"
                    : "border-black/10 bg-[#ECE8DF]/60 hover:border-black/30"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="concept-active-ring"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="pointer-events-none absolute inset-0 z-20 rounded-2xl ring-2 ring-[#9A7B4F]"
                  />
                )}
                <div className="relative h-36 sm:h-40 w-full overflow-hidden">
                  <img
                    src={concept.image}
                    alt={concept.title}
                    className={`h-full w-full object-cover transition-transform duration-500 ${
                      isActive ? "scale-105" : "group-hover:scale-105"
                    }`}
                  />
                  {/* Clockwise radial dial badge */}
                  <span className="absolute top-3 left-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#141413]/85 font-mono text-[10px] text-[#F7F5F0]">
                    <svg
                      viewBox="0 0 36 36"
                      className="absolute inset-0 h-full w-full -rotate-90 transition-transform duration-500 group-hover:rotate-0"
                      aria-hidden="true"
                    >
                      <circle
                        cx="18"
                        cy="18"
                        r="15.5"
                        fill="none"
                        stroke="rgba(247,245,240,0.18)"
                        strokeWidth="1.5"
                      />
                      {isActive && (
                        <motion.circle
                          key={`dial-${concept.id}`}
                          cx="18"
                          cy="18"
                          r="15.5"
                          fill="none"
                          stroke="#D4AF37"
                          strokeWidth="2"
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        />
                      )}
                    </svg>
                    <span className="relative z-10">{concept.number}</span>
                  </span>
                </div>
                <div className="p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A7B4F] mb-1">
                    {concept.sector.split("/")[0].trim()}
                  </p>
                  <p className="font-serif text-lg sm:text-xl leading-snug text-[#141413]">
                    {concept.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Concept Detail with Clockwise Iris-Open Reveal */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.25 }}
            className="animate-clockwise-open rounded-2xl border border-black/10 bg-white p-4 sm:p-9 shadow-sm"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#ECE8DF] px-3 py-1 font-mono text-[11px] text-[#141413]">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                      className="inline-block h-2.5 w-2.5 rounded-full border border-dashed border-[#9A7B4F]"
                      aria-hidden="true"
                    />
                    Concept {active.number}
                  </span>
                  <span className="font-mono text-xs text-[#6B665E]">{active.sector}</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-4xl text-[#141413]">
                  {active.title}
                </h3>

                <p className="text-sm sm:text-base text-[#6B665E] leading-relaxed">
                  {active.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-black/10 bg-[#F7F5F0] p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B665E] mb-1">
                      Before Adlure
                    </p>
                    <p className="text-xs sm:text-sm text-[#4A4742] leading-relaxed">
                      {active.transformation.before}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#9A7B4F]/40 bg-[#9A7B4F]/10 p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9A7B4F] mb-1">
                      After Positioning
                    </p>
                    <p className="text-xs sm:text-sm text-[#141413] leading-relaxed">
                      {active.transformation.after}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-3 pt-3 border-t border-black/10">
                  {active.metrics.map((metric) => (
                    <div key={metric.label}>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B665E]">
                        {metric.label}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-[#141413] mt-0.5">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-black/10 bg-[#F7F5F0] p-4 sm:p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-black/10 pb-3">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#6B665E]">
                    Execution Scope
                  </span>
                  <span className="font-mono text-xs text-[#9A7B4F]">
                    {active.deliverables.length} Deliverables
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {active.deliverables.map((item, i) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, delay: 0.08 + i * 0.04 }}
                      className="flex items-start gap-2.5 text-sm text-[#141413]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#9A7B4F] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onOpenBooking(active.sector)}
                  className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#141413] px-5 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#F7F5F0] transition-colors hover:bg-[#9A7B4F] cursor-pointer"
                >
                  Request This Blueprint
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
