"use client";
import { useState as useFlagshipDeckState } from "react";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Check, ChevronDown, Mail, Phone } from "lucide-react";
import { EditorialHero } from "@/components/EditorialHero";
import { WhyAdlureBento } from "@/components/WhyAdlureBento";
import { EditionsStage } from "@/components/EditionsStage";
import { GrowthBentoSection } from "@/components/GrowthBentoSection";
import { Navbar } from "@/components/Navbar";
import { ConceptShowcase } from "@/components/ConceptShowcase";
import { StrategyDrawer } from "@/components/StrategyDrawer";
import HelixRibbonHero from "@/components/ui/helix-ribbon-hero";
import { ZoomParallax } from "@/components/ui/zoom-parallax";
import {
  FAQ_ITEMS,
  HELIX_INDUSTRY_PROJECTS,
  POSITIONING_PILLARS,
  ZOOM_PARALLAX_IMAGES,
} from "@/data/adlure";

export default function HomePage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [presetSector, setPresetSector] = useState<string | undefined>();
  const [enquirySent, setEnquirySent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  const openBooking = (sector?: string) => {
    setPresetSector(sector);
    setBookingOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-[#FAFAFA] text-[#111827]">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-white focus:p-3 focus:rounded-md">Skip to main content</a>
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-[#1B7A4E] origin-left z-50"
      />
      <Navbar onOpenBooking={() => openBooking()} />

      <main id="main-content" tabIndex={-1} className="pb-20 md:pb-0">
        {/* 1. SPLIT EDITORIAL HERO (Tight, responsive, zero dead gaps) */}
        <EditorialHero onOpenBooking={() => openBooking()} />

        {/* 2. POSITIONING */}
        <section className="py-14 sm:py-20 px-5 sm:px-8 border-t border-black/10 bg-[#ECE8DF]/55">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9A7B4F] mb-2">
                  Positioning
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight">
                  Built In The UK.{" "}
                  <span className="italic text-[#9A7B4F]">Designed For Modern Growth.</span>
                </h2>
              </div>
              <p className="max-w-md text-sm text-[#6B665E] leading-relaxed">
                From ambitious local businesses to international brands entering the UK market,
                Adlure creates premium presence, stronger visibility, and scalable growth.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {POSITIONING_PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="rounded-2xl border border-black/10 bg-white p-6 sm:p-7 transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs text-[#9A7B4F]">{pillar.number}</span>
                    <span className="rounded-full bg-[#F7F5F0] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B665E]">
                      {pillar.tag}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#141413] mb-2">{pillar.title}</h3>
                  <p className="text-sm text-[#6B665E] leading-relaxed">{pillar.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. WHY ADLURE (Scroll-Triggered 5-Card Bento Convergence) */}
        <WhyAdlureBento onOpenBooking={() => openBooking()} />

        {/* 4. THE PROCESS (Single Deep Charcoal Contrast Band) */}
        <EditionsStage />

        {/* 5. GROWTH INFRASTRUCTURE (Interactive Charts & Pulse Bento) */}
        <GrowthBentoSection />

        {/* 6. STRATEGIC BRAND CONCEPTS */}
        <ConceptShowcase onOpenBooking={(sector) => openBooking(sector)} />

        {/* 6B. ZOOM PARALLAX VISUAL GALLERY */}
        <section className="border-t border-black/10 bg-[#ECE8DF]/45">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-12 pb-4 text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1B7A4E] mb-2">
              Visual Immersion
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#141413]">
              Crafted to <span className="italic text-[#1B7A4E]">command attention.</span>
            </h2>
          </div>
          <ZoomParallax images={ZOOM_PARALLAX_IMAGES} />
        </section>

        {/* 7. INDUSTRIES WE SCALE (3D Helix Ribbon Showcase) */}
        <HelixRibbonHero
          id="industries"
          greeting="Industries"
          name="We Scale."
          portrait="/images/hero-london.jpg"
          portraitAlt="Adlure UK Growth Studio"
          projects={HELIX_INDUSTRY_PROJECTS}
          count="( 10 industries )"
          bio="Built for long-term brand growth, luxury market positioning, and real-world UK execution across 10+ high-growth sectors."
          scrollHint="Scroll to spin"
          background="#141413"
          foreground="#F7F5F0"
          screens={2}
          showNav={false}
          autoPlay
        />

        {/* 8. FAQ */}
        <section className="py-16 sm:py-20 px-5 sm:px-8 border-t border-black/10">
          <div className="mx-auto max-w-4xl">
            <div className="text-center mb-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9A7B4F] mb-2">
                Frequently Asked Questions
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight">
                Clarity before <span className="italic text-[#9A7B4F]">kickoff.</span>
              </h2>
            </div>

            <div className="space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-2xl border border-black/10 bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer"
                    >
                      <span className="font-medium text-sm sm:text-base text-[#141413]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#9A7B4F] shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 text-sm text-[#6B665E] leading-relaxed border-t border-black/5 pt-3">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

      <FlagshipSpatialDeck />
        {/* 9. CONTACT */}
        <section id="contact" className="py-16 sm:py-22 px-5 sm:px-8 border-t border-black/10 bg-[#ECE8DF]/55">
          <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9A7B4F]">
                Start Your Expansion
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.08]">
                Your Brand Deserves{" "}
                <span className="italic text-[#9A7B4F]">International Presence.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#6B665E] leading-relaxed max-w-lg">
                Tell us about your brand, business, or project. Whether you are a local UK business
                or an international brand, we&apos;ll help you build a stronger digital presence.
              </p>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#F7F5F0] hover:bg-[#9A7B4F] transition-colors cursor-pointer"
                >
                  Book Consultation
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

              <div className="pt-5 border-t border-black/10 flex flex-col sm:flex-row gap-4 sm:gap-8 text-sm text-[#141413]">
                <a
                  href="tel:+447355654712"
                  className="inline-flex items-center gap-2 hover:text-[#9A7B4F]"
                >
                  <Phone className="h-4 w-4 text-[#9A7B4F]" />
                  +44 7355 654712
                </a>
                <a
                  href="mailto:adlure.ad@gmail.com"
                  className="inline-flex items-center gap-2 hover:text-[#9A7B4F]"
                >
                  <Mail className="h-4 w-4 text-[#9A7B4F]" />
                  adlure.ad@gmail.com
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
              {enquirySent ? (
                <div className="py-10 text-center space-y-3">
                  <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#9A7B4F]/15 text-[#9A7B4F]">
                    <Check className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#141413]">Enquiry Sent</h3>
                  <p className="text-sm text-[#6B665E] max-w-sm mx-auto">
                    Thank you for reaching out. Our UK growth team will respond within one business
                    day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setEnquirySent(false)}
                    className="text-xs font-mono uppercase tracking-[0.14em] text-[#9A7B4F] hover:underline cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setEnquirySent(true);
                  }}
                  className="space-y-4"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#6B665E]">
                    Get In Touch
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      required
                      type="text"
                      placeholder="Full Name"
                      className="w-full rounded-xl border border-black/15 bg-[#F7F5F0]/60 px-4 py-3 text-sm text-[#141413] placeholder:text-[#8E8980] focus:border-[#9A7B4F] focus:outline-none"
                    />
                    <input
                      required
                      type="email"
                      placeholder="Email Address"
                      className="w-full rounded-xl border border-black/15 bg-[#F7F5F0]/60 px-4 py-3 text-sm text-[#141413] placeholder:text-[#8E8980] focus:border-[#9A7B4F] focus:outline-none"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Brand / Company Name"
                    className="w-full rounded-xl border border-black/15 bg-[#F7F5F0]/60 px-4 py-3 text-sm text-[#141413] placeholder:text-[#8E8980] focus:border-[#9A7B4F] focus:outline-none"
                  />
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us about your brand, goals, or UK expansion plans..."
                    className="w-full rounded-xl border border-black/15 bg-[#F7F5F0]/60 px-4 py-3 text-sm text-[#141413] placeholder:text-[#8E8980] focus:border-[#9A7B4F] focus:outline-none resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#141413] py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F7F5F0] transition-colors hover:bg-[#9A7B4F] cursor-pointer"
                  >
                    Send Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-black/10 bg-[#141413] text-[#F7F5F0] py-10 px-5 sm:px-8 pb-24 md:pb-10">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row justify-between gap-8">
          <div className="max-w-sm space-y-3">
            <img
              src="/images/adlure-logo.png"
              alt="Adlure"
              className="h-8 w-auto object-contain"
            />
            <p className="text-xs text-[#A5A29B] leading-relaxed">
              UK-Based Growth, Branding &amp; Market Expansion Agency helping local businesses and
              international brands build modern presence with strategy, creativity, and execution.
            </p>
          </div>

          <div className="flex flex-wrap gap-10 text-xs text-[#A5A29B]">
            <div className="space-y-2">
              <p className="font-mono uppercase tracking-[0.14em] text-[#F7F5F0]">Contact</p>
              <p>
                <a href="tel:+447355654712" className="hover:text-[#C8A97E]">
                  +44 7355 654712
                </a>
              </p>
              <p>
                <a href="mailto:adlure.ad@gmail.com" className="hover:text-[#C8A97E]">
                  adlure.ad@gmail.com
                </a>
              </p>
            </div>
            <div className="space-y-2">
              <p className="font-mono uppercase tracking-[0.14em] text-[#F7F5F0]">Legal</p>
              <p>
                <Link href="/privacy" className="hover:text-[#C8A97E]">
                  Privacy Policy
                </Link>
              </p>
              <p>
                <Link href="/terms" className="hover:text-[#C8A97E]">
                  Terms of Service
                </Link>
              </p>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-7xl mt-8 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-[#7C7972]">
          <p>© 2026 Adlure. All rights reserved.</p>
          <p>London, United Kingdom</p>
        </div>
      </footer>

      {/* MOBILE STICKY BOTTOM CTA BAR */}
      <div className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] inset-x-3 z-30 md:hidden">
        <div className="flex items-center gap-2 rounded-full border border-black/15 bg-[#F7F5F0]/95 backdrop-blur-lg p-1.5 shadow-xl">
          <a
            href="tel:+447355654712"
            aria-label="Call Adlure UK"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/15 text-[#141413]"
          >
            <Phone className="h-4 w-4 text-[#9A7B4F]" />
          </a>
          <button
            type="button"
            onClick={() => openBooking()}
            className="flex-1 rounded-full bg-[#141413] py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#F7F5F0]"
          >
            Book Strategy Call
          </button>
        </div>
      </div>

      <StrategyDrawer
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialSector={presetSector}
      />
    </div>
    </MotionConfig>
  );
}

// User-controlled spatial carousel; no global wheel/touch interception or animation loop.
function FlagshipSpatialDeck() {
  const items = [["Consumer brands","/images/industries/consumer.jpg","#contact"],["Fashion","/images/industries/fashion.jpg","#contact"],["Luxury","/images/industries/luxury.jpg","#contact"],["Retail","/images/industries/retail.jpg","#contact"],["Startups","/images/industries/startups.jpg","#contact"]];
  const [active, setActive] = useFlagshipDeckState(0);
  const move = (delta: number) => setActive(i => (i + delta + items.length) % items.length);
  return <section className="flagship-deck" aria-label="See the possibilities.">
    <style>{".flagship-deck{--deck-bg:#141413;--deck-fg:#f7f5f0;--deck-accent:#c8a97e;position:relative;isolation:isolate;background:var(--deck-bg);color:var(--deck-fg);padding:clamp(38px,7vw,94px) max(18px,5vw);overflow:hidden;text-align:center}.flagship-deck__eyebrow{color:var(--deck-accent);font-size:.72rem;letter-spacing:.18em;font-weight:700;text-transform:uppercase}.flagship-deck h2{font-size:clamp(2rem,5vw,4.4rem);font-weight:650;line-height:1.05;letter-spacing:-.045em;margin:.6rem auto 1.8rem;max-width:17ch;color:inherit}.flagship-deck__scene{position:relative;width:min(100%,900px);height:clamp(200px,39vw,390px);margin:0 auto;perspective:1100px;isolation:isolate}.flagship-deck__card{position:absolute;inset:0;margin:auto;width:min(64%,480px);height:80%;transform-style:preserve-3d;transition:transform 650ms cubic-bezier(.2,.75,.22,1),opacity 400ms;pointer-events:none;border-radius:12px;box-shadow:0 18px 55px #0004;background:var(--deck-bg);overflow:hidden;border:1px solid #8885}.flagship-deck__card img{width:100%;height:100%;object-fit:contain;display:block}.flagship-deck__controls{display:flex;align-items:center;justify-content:center;gap:clamp(14px,4vw,38px);margin-top:12px}.flagship-deck__controls button{border:1px solid currentColor;background:transparent;color:inherit;border-radius:50%;width:46px;height:46px;font-size:1.4rem;cursor:pointer;transition:background 180ms,color 180ms}.flagship-deck__controls button:hover{background:var(--deck-fg);color:var(--deck-bg)}.flagship-deck__controls button:focus-visible,.flagship-deck__link:focus-visible{outline:3px solid var(--deck-accent);outline-offset:5px}.flagship-deck__caption{display:grid;gap:4px;min-width:0;font-weight:650}.flagship-deck__caption small{color:var(--deck-accent);font-size:.75rem;letter-spacing:.12em}.flagship-deck__link{display:inline-block;color:inherit;text-decoration:underline;text-underline-offset:5px;margin-top:22px;font-size:.9rem}.flagship-deck__hint{font-size:.78rem;opacity:.8;margin-top:12px}.flagship-deck__scene:focus-visible{outline:2px solid var(--deck-accent)}@media(max-width:600px){.flagship-deck__card{width:76%;height:76%;border-radius:9px}.flagship-deck__scene{height:clamp(185px,55vw,320px)}}@media(prefers-reduced-motion:reduce){.flagship-deck__card,.flagship-deck__controls button{transition:none!important}.flagship-deck__card{transform:none!important}.flagship-deck__card[aria-hidden=true]{visibility:hidden}}"}</style>
    <p className="flagship-deck__eyebrow">A STUDY IN BRAND EXPRESSION</p><h2>See the possibilities.</h2>
    <div className="flagship-deck__scene" aria-hidden="true">
      {items.map(([title, src], i) => {
        let offset = (i - active + items.length) % items.length;
        if (offset > items.length / 2) offset -= items.length;
        const distance = Math.abs(offset);
        return <div key={title} className="flagship-deck__card" aria-hidden={distance !== 0} style={{transform: `translateX(${offset * 36}%) translateZ(${-distance * 120}px) rotateY(${-offset * 34}deg) rotateZ(${offset * 2}deg)`, opacity: distance > 2 ? 0 : distance === 0 ? 1 : .54, zIndex: 10 - distance}}><img src={src} alt="" loading="lazy" decoding="async" /></div>;
      })}
    </div>
    <div className="flagship-deck__controls"><button type="button" onClick={() => move(-1)} aria-label="Previous item">←</button><div className="flagship-deck__caption" aria-live="polite"><small>{String(active + 1).padStart(2,"0")} / {String(items.length).padStart(2,"0")}</small><span>{items[active][0]}</span></div><button type="button" onClick={() => move(1)} aria-label="Next item">→</button></div>
    <a className="flagship-deck__link" href={items[active][2]}>Explore more ↗</a>
  </section>;
}
