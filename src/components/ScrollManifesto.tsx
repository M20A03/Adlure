"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT =
  "Most agencies sell noise. Adlure architects cultural gravity — turning ambitious local businesses and international entrants into unmistakable UK luxury brands.";

export function ScrollManifesto() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>(".manifesto-word");
      gsap.fromTo(
        words,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            end: "bottom 45%",
            scrub: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const words = STATEMENT.split(" ");

  return (
    <section
      ref={containerRef}
      className="relative py-24 sm:py-36 px-5 sm:px-8 border-t border-white/10 bg-[#070709]"
    >
      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#D4AF37] mb-8">
          00 / The Adlure Standard
        </p>
        <p className="font-serif text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.18] tracking-tight text-[#F4F1EA]">
          {words.map((word, idx) => {
            const isGold = ["cultural", "gravity", "unmistakable", "UK", "luxury"].includes(
              word.replace(/[^a-zA-Z]/g, "")
            );
            return (
              <span
                key={`${word}-${idx}`}
                className={`manifesto-word inline-block mr-[0.26em] ${
                  isGold ? "italic text-[#D4AF37]" : ""
                }`}
              >
                {word}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
