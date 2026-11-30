"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface WhyAdlureBentoProps {
  onOpenBooking: () => void;
}

const BENTO_CARDS = [
  {
    id: "card-1",
    title: "UK Market Entry",
    subtitle: "Seamless penetration strategies for global brands",
    image: "/images/hero-london.jpg",
    gridClass: "md:col-span-7 md:row-span-1",
  },
  {
    id: "card-2",
    title: "Premium Brand Positioning",
    subtitle: "Luxury aesthetics & consumer trust",
    image: "/images/industries/luxury.jpg",
    gridClass: "md:col-span-3 md:row-span-1",
  },
  {
    id: "card-3",
    title: "Real-World Activation",
    subtitle: "Pop-ups & retail sampling",
    image: "/images/industries/retail.jpg",
    gridClass: "md:col-span-3 md:row-span-1",
  },
  {
    id: "card-4",
    title: "Performance & Scale",
    subtitle: "Data-driven acquisition built for ROI",
    image: "/images/concept-fmcg.jpg",
    gridClass: "md:col-span-4 md:row-span-1",
  },
  {
    id: "card-5",
    title: "Social & Creative Direction",
    subtitle: "Devoted UK communities",
    image: "/images/concept-beauty.jpg",
    gridClass: "md:col-span-3 md:row-span-1",
  },
];

/**
 * Scroll-triggered "Why Adlure" section:
 * 5 scattered perimeter cards converge into a full-bleed 5-card asymmetric
 * Bento Grid (70/30 top row, 30/40/30 bottom row) as the central text exits.
 */
export function WhyAdlureBento({ onOpenBooking }: WhyAdlureBentoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Reversed: Bento cards start assembled, then part outward on scroll to reveal "Book Strategy Call"
  const textScale = useTransform(scrollYProgress, [0.35, 0.82], [0.85, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.35, 0.82], [0, 1]);

  // Card 1 (Top-Left, 70%): starts assembled at 0%, parts outward top-left
  const c1X = useTransform(scrollYProgress, [0, 0.82], ["0%", "-12%"]);
  const c1Y = useTransform(scrollYProgress, [0, 0.82], ["0%", "-18%"]);
  const c1Scale = useTransform(scrollYProgress, [0, 0.82], [1, 0.58]);

  // Card 2 (Top-Right, 30%): starts assembled at 0%, parts outward top-right
  const c2X = useTransform(scrollYProgress, [0, 0.82], ["0%", "18%"]);
  const c2Y = useTransform(scrollYProgress, [0, 0.82], ["0%", "-16%"]);
  const c2Scale = useTransform(scrollYProgress, [0, 0.82], [1, 0.68]);

  // Card 3 (Bottom-Left, 30%): starts assembled at 0%, parts outward bottom-left
  const c3X = useTransform(scrollYProgress, [0, 0.82], ["0%", "-20%"]);
  const c3Y = useTransform(scrollYProgress, [0, 0.82], ["0%", "18%"]);
  const c3Scale = useTransform(scrollYProgress, [0, 0.82], [1, 0.66]);

  // Card 4 (Bottom-Center, 40%): starts assembled at 0%, parts downward below CTA buttons
  const c4X = useTransform(scrollYProgress, [0, 0.82], ["0%", "0%"]);
  const c4Y = useTransform(scrollYProgress, [0, 0.82], ["0%", "34%"]);
  const c4Scale = useTransform(scrollYProgress, [0, 0.82], [1, 0.56]);

  // Card 5 (Bottom-Right, 30%): starts assembled at 0%, parts outward bottom-right
  const c5X = useTransform(scrollYProgress, [0, 0.82], ["0%", "20%"]);
  const c5Y = useTransform(scrollYProgress, [0, 0.82], ["0%", "20%"]);
  const c5Scale = useTransform(scrollYProgress, [0, 0.82], [1, 0.65]);

  const cardMotion = [
    { x: c1X, y: c1Y, scale: c1Scale },
    { x: c2X, y: c2Y, scale: c2Scale },
    { x: c3X, y: c3Y, scale: c3Scale },
    { x: c4X, y: c4Y, scale: c4Scale },
    { x: c5X, y: c5Y, scale: c5Scale },
  ];

  const captionOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  return (
    <section id="why" className="bg-[#FAFAFA] text-[#111827] border-t border-black/10">
      {/* Desktop: Scroll-driven Bento convergence */}
      <div ref={containerRef} className="hidden md:block relative h-[220vh]">
        <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center p-4 lg:p-6">
          {/* Dead-Center Text */}
          <motion.div
            style={{ scale: textScale, opacity: textOpacity }}
            className="relative z-10 max-w-xl text-center px-6 pointer-events-auto"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1B7A4E] mb-3">
              Why Adlure
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl font-normal tracking-tight leading-[1.08] text-[#111827]">
              Unrivaled expertise for{" "}
              <span className="italic text-[#1B7A4E]">ambitious UK growth.</span>
            </h2>
            <p className="mt-3 text-sm lg:text-base text-[#4B5563] leading-relaxed">
              From market entry and luxury positioning to real-world activation and paid
              scale, five core pillars converge into one growth engine.
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 rounded-full bg-[#1B7A4E] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#15633E] transition-colors cursor-pointer"
              >
                Book Strategy Call
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <a
                href="#services"
                className="rounded-full border border-black/15 bg-white px-5 py-2.5 text-xs font-medium text-[#111827] hover:border-black/30 transition-colors"
              >
                Explore Services
              </a>
            </div>
          </motion.div>

          {/* Final 5-Card Asymmetric Bento Grid (70/30 top, 30/40/30 bottom) */}
          <div className="pointer-events-none absolute inset-4 lg:inset-6 grid grid-cols-10 grid-rows-2 gap-3">
            {BENTO_CARDS.map((card, idx) => (
              <motion.div
                key={card.id}
                style={cardMotion[idx]}
                className={`${card.gridClass} relative rounded-xl overflow-hidden shadow-lg bg-[#141413] will-change-transform`}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <motion.div
                  style={{ opacity: captionOpacity }}
                  className="absolute bottom-4 left-4 right-4 text-white"
                >
                  <p className="font-serif text-xl lg:text-2xl leading-tight">
                    {card.title}
                  </p>
                  <p className="text-xs text-white/80 mt-0.5">{card.subtitle}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile: Scroll-driven parting Bento revealing Book Strategy Call */}
      <MobileWhyAdlureBento onOpenBooking={onOpenBooking} />
    </section>
  );
}

function MobileWhyAdlureBento({ onOpenBooking }: WhyAdlureBentoProps) {
  const mobileRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: mobileRef,
    offset: ["start start", "end end"],
  });

  const textScale = useTransform(scrollYProgress, [0.38, 0.82], [0.88, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.38, 0.82], [0, 1]);
  const captionOpacity = useTransform(scrollYProgress, [0, 0.42], [1, 0]);

  const m1X = useTransform(scrollYProgress, [0, 0.82], ["0vw", "0vw"]);
  const m1Y = useTransform(scrollYProgress, [0, 0.82], ["0vh", "-26vh"]);
  const m1Scale = useTransform(scrollYProgress, [0, 0.82], [1, 0.56]);

  const m2X = useTransform(scrollYProgress, [0, 0.82], ["0vw", "-12vw"]);
  const m2Y = useTransform(scrollYProgress, [0, 0.82], ["0vh", "-26vh"]);
  const m2Scale = useTransform(scrollYProgress, [0, 0.82], [1, 0.52]);

  const m3X = useTransform(scrollYProgress, [0, 0.82], ["0vw", "12vw"]);
  const m3Y = useTransform(scrollYProgress, [0, 0.82], ["0vh", "-26vh"]);
  const m3Scale = useTransform(scrollYProgress, [0, 0.82], [1, 0.52]);

  const m4X = useTransform(scrollYProgress, [0, 0.82], ["0vw", "-10vw"]);
  const m4Y = useTransform(scrollYProgress, [0, 0.82], ["0vh", "24vh"]);
  const m4Scale = useTransform(scrollYProgress, [0, 0.82], [1, 0.54]);

  const m5X = useTransform(scrollYProgress, [0, 0.82], ["0vw", "10vw"]);
  const m5Y = useTransform(scrollYProgress, [0, 0.82], ["0vh", "24vh"]);
  const m5Scale = useTransform(scrollYProgress, [0, 0.82], [1, 0.54]);

  const mobileMotion = [
    { x: m1X, y: m1Y, scale: m1Scale, span: "col-span-2" },
    { x: m2X, y: m2Y, scale: m2Scale, span: "col-span-1" },
    { x: m3X, y: m3Y, scale: m3Scale, span: "col-span-1" },
    { x: m4X, y: m4Y, scale: m4Scale, span: "col-span-1" },
    { x: m5X, y: m5Y, scale: m5Scale, span: "col-span-1" },
  ];

  return (
    <div ref={mobileRef} className="md:hidden relative h-[185vh]">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center px-4 py-6">
        <motion.div
          style={{ scale: textScale, opacity: textOpacity }}
          className="relative z-20 max-w-sm text-center px-3 pointer-events-auto"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#1B7A4E] mb-2">
            Why Adlure
          </p>
          <h2 className="font-serif text-3xl font-normal tracking-tight leading-[1.08] text-[#111827]">
            Unrivaled expertise for{" "}
            <span className="italic text-[#1B7A4E]">ambitious UK growth.</span>
          </h2>
          <p className="mt-2.5 text-xs text-[#4B5563] leading-relaxed">
            Five core pillars built for UK market entry, luxury positioning, and scale.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1B7A4E] px-4 py-2 text-xs font-medium text-white hover:bg-[#15633E] transition-colors cursor-pointer"
            >
              Book Strategy Call
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <a
              href="#services"
              className="rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-medium text-[#111827]"
            >
              Explore Services
            </a>
          </div>
        </motion.div>

        <div className="pointer-events-none absolute z-0 inset-x-4 top-20 bottom-8 grid grid-cols-2 grid-rows-3 gap-2.5">
          {BENTO_CARDS.map((card, idx) => (
            <motion.div
              key={card.id}
              style={{
                x: mobileMotion[idx].x,
                y: mobileMotion[idx].y,
                scale: mobileMotion[idx].scale,
              }}
              className={`${mobileMotion[idx].span} relative rounded-xl overflow-hidden shadow-md bg-[#141413] will-change-transform`}
            >
              <img
                src={card.image}
                alt={card.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <motion.div
                style={{ opacity: captionOpacity }}
                className="absolute bottom-2.5 left-3 right-3 text-white"
              >
                <p className="font-serif text-base leading-tight">{card.title}</p>
                <p className="text-[10px] text-white/80 line-clamp-1">{card.subtitle}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
