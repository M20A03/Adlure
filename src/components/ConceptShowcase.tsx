"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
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
          <p className="max-w-md text-sm text-[#6B665E]">
            Select a concept to inspect how Adlure approaches UK market entry, luxury positioning,
            and brand transformation.
          </p>
        </div>

        {/* Mobile-safe horizontal snap cards / Desktop 4-col visual grid */}
        <div className="flex md:grid md:grid-cols-4 gap-4 overflow-x-auto pb-3 md:pb-0 mb-6 snap-x">
          {BRAND_CONCEPTS.map((concept, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={concept.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group relative snap-start shrink-0 w-[76vw] sm:w-[260px] md:w-auto text-left rounded-2xl overflow-hidden border transition-all cursor-pointer ${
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
                  <span className="absolute top-3 left-3 rounded-full bg-[#141413]/85 px-2.5 py-0.5 font-mono text-[10px] text-[#F7F5F0]">
                    {concept.number}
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

        {/* Active Concept Detail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl border border-black/10 bg-white p-6 sm:p-9 shadow-sm"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-[#ECE8DF] px-3 py-1 font-mono text-[11px] text-[#141413]">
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

                <div className="grid grid-cols-3 gap-3 pt-3 border-t border-black/10">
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

              <div className="lg:col-span-5 rounded-xl border border-black/10 bg-[#F7F5F0] p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-black/10 pb-3">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#6B665E]">
                    Execution Scope
                  </span>
                  <span className="font-mono text-xs text-[#9A7B4F]">
                    {active.deliverables.length} Deliverables
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {active.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#141413]">
                      <CheckCircle2 className="h-4 w-4 text-[#9A7B4F] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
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
