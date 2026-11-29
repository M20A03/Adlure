"use client";

import TopoBackground from "@/components/kokonutui/topo-background";

/**
 * Living daylight world-environment background using Kokonut UI's TopoBackground:
 * organic drifting topographic contours that rise under the cursor and ripple on click,
 * layered over a soft daylight London sky (zero grids).
 */
export function WorldEnvironmentBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-gradient-to-b from-[#FAFAFA] via-[#F4F8F5] to-[#FAFAFA]"
    >
      <TopoBackground
        className="absolute inset-0 h-full w-full bg-transparent opacity-70"
        interval={0.14}
        speed={0.45}
        interactive
        labels={false}
      >
        {null}
      </TopoBackground>

      {/* Soft radial highlight behind center headline for crisp legibility */}
      <div
        className="absolute left-1/2 top-24 -translate-x-1/2 h-[340px] w-[720px] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(250,250,250,0.88) 0%, rgba(250,250,250,0) 72%)",
        }}
      />
    </div>
  );
}
