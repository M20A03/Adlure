"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const EXHIBITION_PANELS = [
  {
    num: "01",
    title: "Local Business Growth",
    tag: "UK Native",
    image: "/images/concept-hospitality.jpg",
    copy: "Modernising British hospitality, beauty, and retail brands to command premium pricing.",
  },
  {
    num: "02",
    title: "UK Market Expertise",
    tag: "Cultural Precision",
    image: "/images/hero-london.jpg",
    copy: "Deep fluency in British consumer psychology, aesthetic restraint, and editorial trust.",
  },
  {
    num: "03",
    title: "International Expansion",
    tag: "Cross-Border",
    image: "/images/concept-fmcg.jpg",
    copy: "Taking ambitious Indian & global brands from export-ready to Selfridges-ready.",
  },
  {
    num: "04",
    title: "Cinematic Production",
    tag: "Visual Gravity",
    image: "/images/concept-beauty.jpg",
    copy: "Motion-led digital flagships, campaign films, and tactile packaging direction.",
  },
];

interface HorizontalGalleryProps {
  onOpenBooking: () => void;
}

/**
 * GSAP ScrollTrigger horizontal exhibition strip:
 * scrolling vertically glides the gallery horizontally on desktop,
 * with clean touch-scroll snap on mobile.
 */
export function HorizontalGallery({ onOpenBooking }: HorizontalGalleryProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      if (!sectionRef.current || !trackRef.current) return;
      const track = trackRef.current;
      const distance = track.scrollWidth - window.innerWidth + 120;

      const tween = gsap.to(track, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${distance}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
        },
      });

      return () => tween.kill();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 lg:py-0 lg:h-screen flex flex-col justify-center bg-[#F4F1EA] text-[#0B0B0F] border-t border-black/10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl w-full px-5 sm:px-8 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#8C6D1F] mb-2">
            Positioning Exhibition
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight">
            Built In The UK. <span className="italic text-[#8C6D1F]">Designed For Scale.</span>
          </h2>
        </div>
        <button
          type="button"
          onClick={onOpenBooking}
          className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-[#0B0B0F] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F1EA] hover:bg-[#8C6D1F] transition-colors cursor-pointer"
        >
          Start Your Brief
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <div
        ref={trackRef}
        className="flex gap-5 sm:gap-7 px-5 sm:px-8 overflow-x-auto lg:overflow-visible snap-x pb-4 lg:pb-0"
      >
        {EXHIBITION_PANELS.map((panel) => (
          <div
            key={panel.num}
            className="snap-start shrink-0 w-[82vw] sm:w-[420px] lg:w-[460px] rounded-3xl overflow-hidden bg-[#0B0B0F] text-[#F4F1EA] shadow-xl group"
          >
            <div className="relative h-[240px] sm:h-[290px] overflow-hidden">
              <img
                src={panel.image}
                alt={panel.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F] via-transparent to-transparent" />
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-black/60 text-[#D4AF37]">
                  {panel.num}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-black/60 text-[#F4F1EA]">
                  {panel.tag}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-2">
              <h3 className="font-serif text-2xl sm:text-3xl text-[#F4F1EA]">{panel.title}</h3>
              <p className="text-xs sm:text-sm text-[#A5A4B0] leading-relaxed">{panel.copy}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
