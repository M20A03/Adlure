"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { label: "Why Adlure", href: "#why" },
  { label: "Process", href: "#process" },
  { label: "Services", href: "#services" },
  { label: "Concepts", href: "#concepts" },
  { label: "Industries", href: "#industries" },
];

const SECTION_IDS = ["why", "process", "services", "concepts", "industries", "contact"];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const updateNav = () => {
      setScrolled(window.scrollY > 20);

      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40) {
        setActiveSection("contact");
        return;
      }

      let current: string | null = null;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 180) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateNav();
    window.addEventListener("scroll", updateNav, { passive: true });
    return () => window.removeEventListener("scroll", updateNav);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
          scrolled
            ? "py-3 bg-[#FAFAFA]/90 backdrop-blur-md border-b border-black/10"
            : "py-4 bg-[#FAFAFA]/80 backdrop-blur-xs"
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between">
          <a
            href="#"
            className="inline-flex items-center py-1"
          >
            <img
              src="/images/adlure-logo.png"
              alt="Adlure"
              className="h-7 sm:h-8 w-auto object-contain drop-shadow-[0_1px_2px_rgba(17,24,39,0.16)] brightness-95 contrast-105"
            />
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm text-[#4B5563]">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 transition-colors ${
                    isActive
                      ? "font-semibold text-[#1B7A4E]"
                      : "hover:text-[#111827]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute -bottom-0.5 inset-x-0 h-[2px] rounded-full bg-[#1B7A4E]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-5">
            <a
              href="#contact"
              className={`relative py-1 text-sm font-medium transition-colors ${
                activeSection === "contact"
                  ? "font-semibold text-[#1B7A4E]"
                  : "text-[#4B5563] hover:text-[#111827]"
              }`}
            >
              Contact
              {activeSection === "contact" && (
                <motion.span
                  layoutId="nav-active-underline"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute -bottom-0.5 inset-x-0 h-[2px] rounded-full bg-[#1B7A4E]"
                />
              )}
            </a>
            <button
              type="button"
              onClick={onOpenBooking}
              className="rounded-full bg-[#1B7A4E] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#15633E] cursor-pointer"
            >
              Book Strategy Call
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white text-[#111827]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-30 bg-[#FAFAFA] pt-24 px-6 pb-8 flex flex-col justify-between md:hidden"
          >
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((item, idx) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`font-serif text-3xl border-b border-black/10 pb-3 flex items-center justify-between transition-colors ${
                      isActive ? "text-[#1B7A4E]" : "text-[#111827]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#1B7A4E]">0{idx + 1}</span>
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className={`font-serif text-3xl border-b border-black/10 pb-3 flex items-center justify-between transition-colors ${
                  activeSection === "contact" ? "text-[#1B7A4E]" : "text-[#111827]"
                }`}
              >
                <span>Contact</span>
                <span className="font-mono text-xs text-[#1B7A4E]">06</span>
              </a>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="w-full rounded-full bg-[#1B7A4E] py-4 text-sm font-medium text-white"
              >
                Book Strategy Call
              </button>
              <p className="text-center font-mono text-xs text-[#4B5563]">
                London, United Kingdom · +44 7355 654712
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
