"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Mail, Phone, X } from "lucide-react";

interface StrategyDrawerProps {
  open: boolean;
  onClose: () => void;
  initialSector?: string;
}

const STAGES = [
  "International Brand Entering UK",
  "UK Local Business Scaling",
  "New Luxury / D2C Launch",
  "Startup Rebrand & Website",
];

const GOALS = [
  "Brand Positioning & Identity",
  "Premium Website & Motion",
  "UK Retail / Pop-Up Activation",
  "Performance Ads & Social Scale",
];

export function StrategyDrawer({ open, onClose, initialSector }: StrategyDrawerProps) {
  const [step, setStep] = useState(1);
  const [stage, setStage] = useState(STAGES[0]);
  const [goal, setGoal] = useState(GOALS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brand, setBrand] = useState(initialSector ?? "");
  const [submitted, setSubmitted] = useState(false);

  const resetAndClose = () => {
    setSubmitted(false);
    setStep(1);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl border border-black/10 bg-[#F7F5F0] text-[#141413] p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-black/10 pb-4 mb-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9A7B4F]">
                  Adlure Strategy Intake
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#141413] mt-0.5">
                  Book Your Strategy Call
                </h3>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close strategy modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/15 text-[#6B665E] hover:text-[#141413] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-5 text-center space-y-4">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#9A7B4F]/15 text-[#9A7B4F]">
                  <Check className="h-6 w-6" />
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-serif text-2xl text-[#141413]">Brief Received</h4>
                  <p className="text-sm text-[#6B665E] max-w-sm mx-auto">
                    Thank you, <span className="text-[#141413] font-medium">{name || "Partner"}</span>.
                    Our UK strategy team will review your{" "}
                    <span className="text-[#9A7B4F] font-medium">{stage}</span> brief and reply
                    within 24 hours.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="rounded-full bg-[#141413] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F7F5F0] cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex items-center gap-2">
                  {[1, 2, 3].map((s) => (
                    <div
                      key={s}
                      className={`h-1 flex-1 rounded-full transition-colors ${
                        s <= step ? "bg-[#9A7B4F]" : "bg-black/10"
                      }`}
                    />
                  ))}
                </div>

                {step === 1 && (
                  <div className="space-y-2.5">
                    <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#6B665E]">
                      Step 01 / Where is your brand today?
                    </p>
                    {STAGES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => {
                          setStage(item);
                          setStep(2);
                        }}
                        className={`w-full flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-all cursor-pointer ${
                          stage === item
                            ? "border-[#9A7B4F] bg-white text-[#141413]"
                            : "border-black/10 bg-white/60 text-[#4A4742] hover:border-black/30"
                        }`}
                      >
                        <span>{item}</span>
                        <ArrowRight className="h-4 w-4 text-[#9A7B4F]" />
                      </button>
                    ))}
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-2.5">
                    <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#6B665E]">
                      Step 02 / Primary Growth Focus
                    </p>
                    {GOALS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => {
                          setGoal(item);
                          setStep(3);
                        }}
                        className={`w-full flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-all cursor-pointer ${
                          goal === item
                            ? "border-[#9A7B4F] bg-white text-[#141413]"
                            : "border-black/10 bg-white/60 text-[#4A4742] hover:border-black/30"
                        }`}
                      >
                        <span>{item}</span>
                        <ArrowRight className="h-4 w-4 text-[#9A7B4F]" />
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-xs text-[#6B665E] hover:text-[#141413] cursor-pointer"
                    >
                      ← Back
                    </button>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-3">
                    <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#6B665E]">
                      Step 03 / Your Details
                    </p>
                    <input
                      required
                      type="text"
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#141413] placeholder:text-[#8E8980] focus:border-[#9A7B4F] focus:outline-none"
                    />
                    <input
                      required
                      type="email"
                      placeholder="Work Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#141413] placeholder:text-[#8E8980] focus:border-[#9A7B4F] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Brand / Company & Sector (Optional)"
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#141413] placeholder:text-[#8E8980] focus:border-[#9A7B4F] focus:outline-none"
                    />

                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="text-xs text-[#6B665E] hover:text-[#141413] cursor-pointer"
                      >
                        ← Back
                      </button>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F7F5F0] hover:bg-[#9A7B4F] cursor-pointer"
                      >
                        Confirm Brief
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#6B665E]">
                  <a href="tel:+447355654712" className="inline-flex items-center gap-1.5 hover:text-[#141413]">
                    <Phone className="h-3.5 w-3.5 text-[#9A7B4F]" /> +44 7355 654712
                  </a>
                  <a href="mailto:adlure.ad@gmail.com" className="inline-flex items-center gap-1.5 hover:text-[#141413]">
                    <Mail className="h-3.5 w-3.5 text-[#9A7B4F]" /> adlure.ad@gmail.com
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
