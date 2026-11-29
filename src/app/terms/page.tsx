import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#F7F5F0] text-[#141413] px-5 sm:px-8 py-20">
      <div className="mx-auto max-w-3xl space-y-6">
        <Link
          href="/"
          className="inline-block font-mono text-xs uppercase tracking-[0.18em] text-[#9A7B4F] hover:underline"
        >
          ← Back to Adlure
        </Link>
        <h1 className="font-serif text-4xl sm:text-5xl">Terms of Service</h1>
        <p className="text-sm text-[#6B665E] leading-relaxed">
          All creative concepts, strategic frameworks, and materials presented on this website are
          the intellectual property of Adlure. Client engagements, deliverables, and commercial
          terms are governed by individual master service agreements.
        </p>
        <p className="text-sm text-[#6B665E] leading-relaxed">
          For commercial enquiries, reach us at{" "}
          <a href="mailto:adlure.ad@gmail.com" className="text-[#9A7B4F] underline">
            adlure.ad@gmail.com
          </a>{" "}
          or{" "}
          <a href="tel:+447355654712" className="text-[#9A7B4F] underline">
            +44 7355 654712
          </a>
          .
        </p>
      </div>
    </main>
  );
}
