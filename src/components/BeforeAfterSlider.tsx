"use client";

import { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

/**
 * Interactive Drag-to-Compare Transformation Slider (inspired by 21st.dev Image Comparison
 * shown in the reference reel): contrasts a generic template presence vs Adlure positioning.
 */
export function BeforeAfterSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(52);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.max(8, Math.min(92, raw)));
  };

  return (
    <section
      id="comparison"
      className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[#F4F1EA] text-[#0B0B0F]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#8C6D1F] mb-3">
              Interactive Comparison · Drag To Inspect
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05]">
              From overlooked template to{" "}
              <span className="italic text-[#8C6D1F]">luxury authority.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#4A4952] leading-relaxed">
            Drag the divider across the stage to compare a generic market-entry presence against
            Adlure&apos;s UK editorial positioning.
          </p>
        </div>

        <div
          ref={containerRef}
          onPointerDown={(e) => {
            setDragging(true);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (dragging) updateFromClientX(e.clientX);
          }}
          onPointerUp={() => setDragging(false)}
          onPointerLeave={() => setDragging(false)}
          className="relative h-[420px] sm:h-[520px] w-full rounded-3xl overflow-hidden border border-black/15 shadow-2xl select-none cursor-ew-resize touch-pan-y"
        >
          {/* RIGHT LAYER: AFTER (Adlure Luxury Positioning) */}
          <div className="absolute inset-0 bg-[#09090D] text-[#F4F1EA]">
            <img
              src="/images/concept-fmcg.jpg"
              alt="Adlure Luxury Positioning"
              className="h-full w-full object-cover opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/70" />
            <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 max-w-xs text-right space-y-2">
              <span className="inline-block rounded-full bg-[#D4AF37] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#070709]">
                After Adlure
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#F4F1EA]">
                Harrods-Grade Authority
              </h3>
              <p className="text-xs sm:text-sm text-[#D6D4DE]">
                Bespoke art direction, motion-first web flagship, and UK retail readiness.
              </p>
            </div>
          </div>

          {/* LEFT LAYER: BEFORE (Clipped by slider percentage) */}
          <div
            style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
            className="absolute inset-0 bg-[#E4E1D8] text-[#1A1A1F]"
          >
            <div className="h-full w-full flex flex-col justify-between p-6 sm:p-10 bg-[radial-gradient(#c7c4ba_1px,transparent_1px)] [background-size:20px_20px]">
              <div className="flex items-center justify-between border-b border-black/10 pb-3">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-black/50">
                  Generic Template Site
                </span>
                <span className="rounded bg-black/10 px-2 py-0.5 font-mono text-[10px] text-black/60">
                  Low Trust
                </span>
              </div>

              <div className="max-w-md space-y-3 my-auto">
                <div className="h-4 w-32 rounded bg-black/10" />
                <h3 className="text-2xl sm:text-4xl font-semibold tracking-tight text-black/75">
                  Static copy. Zero visual proof.
                </h3>
                <p className="text-xs sm:text-sm text-black/55 leading-relaxed">
                  Unstyled bullet lists, dead placeholder links, and generic stock layouts that
                  undercut your pricing power in the UK market.
                </p>
                <div className="flex gap-2 pt-2">
                  <div className="h-9 w-28 rounded bg-black/15" />
                  <div className="h-9 w-28 rounded border border-black/15" />
                </div>
              </div>

              <span className="inline-block w-fit rounded-full border border-black/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-black/60">
                Before Adlure
              </span>
            </div>
          </div>

          {/* Draggable Vertical Divider */}
          <div
            style={{ left: `${percent}%` }}
            className="absolute inset-y-0 -translate-x-1/2 w-0.5 bg-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.8)] pointer-events-none"
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-11 w-11 rounded-full bg-[#D4AF37] text-[#070709] shadow-xl flex items-center justify-center">
              <MoveHorizontal className="h-5 w-5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
