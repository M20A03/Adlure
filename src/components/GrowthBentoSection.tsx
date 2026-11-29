"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface ScenarioData {
  id: string;
  label: string;
  targetLift: string;
  roas: string;
  bars: number[];
  linePath: string;
  areaPath: string;
  forecastPath: string;
  points: { month: string; value: string; x: number; y: number }[];
}

const SCENARIOS: ScenarioData[] = [
  {
    id: "fmcg",
    label: "UK Retail / FMCG",
    targetLift: "+115%",
    roas: "3.8x",
    bars: [38, 62, 54, 82, 95],
    linePath: "M20 126 C65 118, 95 104, 140 86 C175 72, 195 66, 214 56",
    areaPath: "M20 126 C65 118, 95 104, 140 86 C175 72, 195 66, 214 56 L214 142 L20 142 Z",
    forecastPath: "M214 56 C242 42, 260 32, 282 22",
    points: [
      { month: "M1", value: "+18%", x: 20, y: 126 },
      { month: "M2", value: "+39%", x: 84, y: 105 },
      { month: "M3", value: "+61%", x: 148, y: 83 },
      { month: "M4", value: "+84%", x: 214, y: 56 },
      { month: "M5", value: "+115%", x: 282, y: 22 },
    ],
  },
  {
    id: "beauty",
    label: "Beauty D2C",
    targetLift: "+168%",
    roas: "4.4x",
    bars: [44, 72, 68, 90, 98],
    linePath: "M20 130 C68 110, 98 92, 142 74 C178 60, 198 50, 214 42",
    areaPath: "M20 130 C68 110, 98 92, 142 74 C178 60, 198 50, 214 42 L214 142 L20 142 Z",
    forecastPath: "M214 42 C240 30, 262 22, 282 16",
    points: [
      { month: "M1", value: "+24%", x: 20, y: 130 },
      { month: "M2", value: "+56%", x: 84, y: 98 },
      { month: "M3", value: "+88%", x: 148, y: 72 },
      { month: "M4", value: "+124%", x: 214, y: 42 },
      { month: "M5", value: "+168%", x: 282, y: 16 },
    ],
  },
  {
    id: "hospitality",
    label: "Mayfair Dining",
    targetLift: "+142%",
    roas: "5.1x",
    bars: [50, 66, 78, 86, 94],
    linePath: "M20 122 C62 114, 98 96, 144 80 C176 68, 196 58, 214 48",
    areaPath: "M20 122 C62 114, 98 96, 144 80 C176 68, 196 58, 214 48 L214 142 L20 142 Z",
    forecastPath: "M214 48 C240 36, 262 26, 282 18",
    points: [
      { month: "M1", value: "+21%", x: 20, y: 122 },
      { month: "M2", value: "+48%", x: 84, y: 99 },
      { month: "M3", value: "+74%", x: 148, y: 78 },
      { month: "M4", value: "+104%", x: 214, y: 48 },
      { month: "M5", value: "+142%", x: 282, y: 18 },
    ],
  },
];

const BAR_LABELS = ["Brand", "Web", "PR", "Ads", "Retail"];

/**
 * High-impact motion-driven Growth Infrastructure Bento:
 * - Interactive scenario switcher morphing the Bezier curve, area fill, bars & KPIs
 * - Continuous glowing pulse streams & radial ROAS gauge
 * - Hover/tap-scrubbable chart milestones
 */
export function GrowthBentoSection() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [activePoint, setActivePoint] = useState(4);
  const scenario = SCENARIOS[scenarioIdx];
  const currentPt = scenario.points[activePoint];

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;
    const t = setInterval(() => {
      setScenarioIdx((prev) => (prev + 1) % SCENARIOS.length);
    }, 5200);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="services"
      className="relative py-16 sm:py-22 px-5 sm:px-8 bg-[#0B0D0C] text-[#F7F5F0] border-t border-white/10 overflow-hidden"
    >
      {/* Subtle architectural grid & top emerald atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 75% 45% at 50% 0%, rgba(27,122,78,0.20), transparent 70%), linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 48px 48px, 48px 48px",
        }}
      />
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header + Interactive Scenario Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#4ADE80] mb-2.5">
              Growth Infrastructure
            </p>
            <h2 className="text-3xl sm:text-5xl font-medium tracking-tight">
              Everything Your Brand{" "}
              <span className="font-serif italic font-normal text-[#4ADE80]">
                Needs To Scale
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {SCENARIOS.map((s, idx) => {
              const isActive = idx === scenarioIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setScenarioIdx(idx)}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#1B7A4E] text-white"
                      : "border border-white/15 bg-white/[0.03] text-[#A5A29B] hover:text-white"
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Row Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* TOP WIDE CARD: Live Attribution Flow + Morphing Bar Report */}
          <div className="lg:col-span-12 rounded-2xl border border-white/12 bg-gradient-to-b from-[#161A18] to-[#101211] shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] p-6 sm:p-8 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-8">
              {/* Left: Animated Multi-Node Pulse Flow */}
              <div
                className="lg:col-span-7 relative h-48 rounded-xl border border-white/10 bg-[#0A0E0C] overflow-hidden flex items-center justify-between px-5 sm:px-10"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 65% 50%, rgba(27,122,78,0.16), transparent 60%), linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
                  backgroundSize: "100% 100%, 24px 24px, 24px 24px",
                }}
              >
                <svg
                  viewBox="0 0 500 180"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <path
                    d="M75 40 C150 40, 175 90, 245 90"
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M75 90 L245 90"
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M75 140 C150 140, 175 90, 245 90"
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1.5"
                  />
                  {/* Dual traveling emerald pulses */}
                  <motion.path
                    d="M75 40 C150 40, 175 90, 245 90 L440 90"
                    fill="none"
                    stroke="#4ADE80"
                    strokeWidth="2.2"
                    strokeDasharray="22 140"
                    animate={{ strokeDashoffset: [162, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.path
                    d="M75 140 C150 140, 175 90, 245 90 L440 90"
                    fill="none"
                    stroke="#1B7A4E"
                    strokeWidth="2"
                    strokeDasharray="16 140"
                    animate={{ strokeDashoffset: [156, 0] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: "linear", delay: 0.7 }}
                  />
                </svg>

                <div className="relative z-10 flex flex-col gap-3">
                  {["Brand Audit", "UK Retail", "Creators"].map((label) => (
                    <div
                      key={label}
                      className="rounded-lg border border-white/15 bg-[#1E1E1C] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#E5E3DC]"
                    >
                      {label}
                    </div>
                  ))}
                </div>

                {/* Pulsing Central Adlure Core */}
                <div className="relative z-10 flex items-center justify-center">
                  <motion.div
                    animate={{ scale: [1, 1.18, 1], opacity: [0.35, 0.08, 0.35] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 rounded-xl bg-[#4ADE80]"
                  />
                  <div className="relative rounded-xl border border-[#4ADE80]/50 bg-[#1B7A4E] px-4 py-2.5 flex items-center gap-2.5 shadow-[0_0_25px_rgba(27,122,78,0.5)]">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-white text-[#1B7A4E] font-serif italic text-sm font-semibold">
                      A
                    </span>
                    <span className="font-mono text-xs tracking-[0.16em] text-white">
                      ADLURE CORE
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Morphing Bar-Chart Report */}
              <div
                className="lg:col-span-5 rounded-xl border border-white/10 bg-[#0A0E0C] p-5"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 85% 20%, rgba(74,222,128,0.12), transparent 55%)",
                }}
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9E9B93]">
                    {scenario.label} · INDEX
                  </span>
                  <span className="rounded-full bg-[#1B7A4E]/25 px-2.5 py-0.5 font-mono text-[10px] text-[#4ADE80]">
                    ROAS {scenario.roas}
                  </span>
                </div>

                <div className="flex items-end justify-between gap-3 h-28 pt-2">
                  {BAR_LABELS.map((label, i) => {
                    const heightPct = scenario.bars[i];
                    return (
                      <div
                        key={label}
                        className="flex-1 flex flex-col items-center gap-2 h-full justify-end"
                      >
                        <motion.div
                          animate={{ height: `${heightPct}%` }}
                          transition={{ type: "spring", stiffness: 180, damping: 20 }}
                          className={`w-full rounded-t-md relative overflow-hidden ${
                            i === BAR_LABELS.length - 1
                              ? "bg-gradient-to-t from-[#1B7A4E] to-[#4ADE80]"
                              : "bg-gradient-to-t from-white/15 to-white/35"
                          }`}
                        />
                        <span className="font-mono text-[10px] text-[#8E8B84]">{label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/10">
              <div>
                <h3 className="text-base font-semibold text-[#F7F5F0] mb-1">
                  Unified Brand &amp; Growth Execution
                </h3>
                <p className="text-sm text-[#9E9B93] leading-relaxed">
                  Align identity, website design, retail positioning, and paid acquisition in one
                  coordinated UK launch system without fragmented agencies.
                </p>
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#F7F5F0] mb-1">
                  Real-Time Channel Attribution
                </h3>
                <p className="text-sm text-[#9E9B93] leading-relaxed">
                  Track how creative direction, creator drops, and performance ads compound
                  across awareness, direct bookings, and retail sell-through.
                </p>
              </div>
            </div>
          </div>

          {/* BOTTOM LEFT CARD: Omnichannel Hub + Animated Radial Gauge */}
          <div className="lg:col-span-6 rounded-2xl border border-white/12 bg-gradient-to-b from-[#161A18] to-[#101211] shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] p-6 sm:p-8 flex flex-col justify-between">
            <div
              className="relative h-60 rounded-xl border border-white/10 bg-[#0A0E0C] mb-6 flex items-center justify-center overflow-hidden"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 50%, rgba(27,122,78,0.2), transparent 62%), linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
                backgroundSize: "100% 100%, 24px 24px, 24px 24px",
              }}
            >
              <svg
                viewBox="0 0 320 200"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <path
                  d="M78 48 L160 100 L242 48 M78 152 L160 100 L242 152"
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1.5"
                />
                <motion.path
                  d="M78 48 L160 100 L242 152"
                  fill="none"
                  stroke="#4ADE80"
                  strokeWidth="2"
                  strokeDasharray="16 90"
                  animate={{ strokeDashoffset: [106, 0] }}
                  transition={{ duration: 2.1, repeat: Infinity, ease: "linear" }}
                />
                <motion.path
                  d="M242 48 L160 100 L78 152"
                  fill="none"
                  stroke="#1B7A4E"
                  strokeWidth="2"
                  strokeDasharray="16 90"
                  animate={{ strokeDashoffset: [0, 106] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
                />
              </svg>

              <div className="absolute top-5 left-5 rounded-lg border border-white/15 bg-[#1E1E1C] px-3 py-1.5 font-mono text-[10px] text-[#E5E3DC]">
                Meta &amp; Google
              </div>
              <div className="absolute top-5 right-5 rounded-lg border border-white/15 bg-[#1E1E1C] px-3 py-1.5 font-mono text-[10px] text-[#E5E3DC]">
                UK Pop-Ups
              </div>
              <div className="absolute bottom-5 left-5 rounded-lg border border-white/15 bg-[#1E1E1C] px-3 py-1.5 font-mono text-[10px] text-[#E5E3DC]">
                Creators &amp; PR
              </div>
              <div className="absolute bottom-5 right-5 rounded-lg border border-white/15 bg-[#1E1E1C] px-3 py-1.5 font-mono text-[10px] text-[#E5E3DC]">
                Web Flagship
              </div>

              {/* Center Hub with Animated Radial Progress Ring */}
              <div className="relative z-10 h-16 w-16 flex items-center justify-center">
                <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full -rotate-90">
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="3"
                  />
                  <motion.circle
                    cx="32"
                    cy="32"
                    r="28"
                    fill="none"
                    stroke="#4ADE80"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="176"
                    animate={{ strokeDashoffset: [176, 36, 176] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  />
                </svg>
                <div className="h-12 w-12 rounded-xl bg-[#1B7A4E] text-white flex items-center justify-center font-serif italic text-2xl font-semibold">
                  A
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-base font-semibold text-[#F7F5F0] mb-1">
                Omnichannel Growth Hub
              </h3>
              <p className="text-sm text-[#9E9B93] leading-relaxed">
                Connect paid media, retail sampling, influencer seeding, and conversion-focused
                web design into a single UK market engine.
              </p>
            </div>
          </div>

          {/* BOTTOM RIGHT CARD: Morphing Bezier Growth Chart with Glowing Beacon */}
          <div className="lg:col-span-6 rounded-2xl border border-white/12 bg-gradient-to-b from-[#161A18] to-[#101211] shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] p-6 sm:p-8 flex flex-col justify-between">
            <div
              className="relative h-60 rounded-xl border border-white/10 bg-[#0A0E0C] p-4 mb-6 flex flex-col justify-between overflow-hidden"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 82% 24%, rgba(74,222,128,0.16), transparent 58%), linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
                backgroundSize: "100% 100%, 24px 24px, 24px 24px",
              }}
            >
              {/* Top Live KPI Header */}
              <div className="flex items-center justify-between z-10">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9E9B93]">
                  {currentPt.month} · {scenario.label}
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`${scenario.id}-${currentPt.month}`}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-md bg-[#4ADE80] text-[#071F12] px-2.5 py-1 font-mono text-[11px] font-bold shadow"
                  >
                    goal {currentPt.value}
                  </motion.span>
                </AnimatePresence>
              </div>

              {/* Morphing SVG Chart */}
              <svg viewBox="0 0 300 145" className="w-full h-36 overflow-visible">
                <defs>
                  <linearGradient id="adlureChartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4ADE80" stopOpacity="0.42" />
                    <stop offset="100%" stopColor="#1B7A4E" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {[35, 70, 105].map((gy) => (
                  <line
                    key={gy}
                    x1="12"
                    y1={gy}
                    x2="288"
                    y2={gy}
                    stroke="rgba(255,255,255,0.07)"
                    strokeDasharray="3 3"
                  />
                ))}

                {/* Smoothly morphing Area Fill */}
                <motion.path
                  animate={{ d: scenario.areaPath }}
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                  fill="url(#adlureChartGrad)"
                />

                {/* Smoothly morphing Main Curve */}
                <motion.path
                  animate={{ d: scenario.linePath }}
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                  fill="none"
                  stroke="#F7F5F0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />

                {/* Morphing Forecast Dashed Curve */}
                <motion.path
                  animate={{ d: scenario.forecastPath }}
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                  fill="none"
                  stroke="#4ADE80"
                  strokeWidth="2.6"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                />

                {/* Interactive Scrubbable Data Nodes + Pulsing Target Beacon */}
                {scenario.points.map((pt, idx) => {
                  const isActive = idx === activePoint;
                  const isTarget = idx === scenario.points.length - 1;
                  return (
                    <g
                      key={pt.month}
                      onMouseEnter={() => setActivePoint(idx)}
                      onClick={() => setActivePoint(idx)}
                      className="cursor-pointer"
                    >
                      <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                      {(isActive || isTarget) && (
                        <motion.circle
                          cx={pt.x}
                          cy={pt.y}
                          r="10"
                          fill="#4ADE80"
                          animate={{ scale: [0.8, 1.5, 0.8], opacity: [0.45, 0.1, 0.45] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        />
                      )}
                      <motion.circle
                        animate={{ cx: pt.x, cy: pt.y }}
                        transition={{ duration: 0.6, ease: "easeInOut" }}
                        r={isActive ? 5 : 3.5}
                        fill={isTarget ? "#4ADE80" : "#F7F5F0"}
                        stroke="#111110"
                        strokeWidth="1.5"
                      />
                    </g>
                  );
                })}
              </svg>

              <div className="flex items-center justify-between font-mono text-[10px] text-[#8E8B84]">
                <span>REALIZED</span>
                <span className="text-[#4ADE80]">
                  FORECAST ({scenario.targetLift} TARGET)
                </span>
              </div>
            </div>

            <div>
              <h3 className="text-base font-semibold text-[#F7F5F0] mb-1">
                Predictive UK Scale Insights
              </h3>
              <p className="text-sm text-[#9E9B93] leading-relaxed">
                Switch sectors or hover any milestone to see how phased positioning compounds
                into measurable UK revenue lift.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
