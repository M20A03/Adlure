import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#F7F5F0] text-[#141413] px-5 sm:px-8 py-20">
      <div className="mx-auto max-w-3xl space-y-6">
        <Link
          href="/"
          className="inline-block font-mono text-xs uppercase tracking-[0.18em] text-[#9A7B4F] hover:underline"
        >
          ← Back to Adlure
        </Link>
        <h1 className="font-serif text-4xl sm:text-5xl">Privacy Policy</h1>
        <p className="text-sm text-[#6B665E] leading-relaxed">
          Adlure respects your privacy and handles personal data in accordance with UK GDPR and the
          Data Protection Act 2018. Information submitted through our strategy intake or contact
          forms is used solely to respond to your enquiry and prepare brand growth proposals.
        </p>
        <p className="text-sm text-[#6B665E] leading-relaxed">
          For data access or deletion requests, contact{" "}
          <a href="mailto:adlure.ad@gmail.com" className="text-[#9A7B4F] underline">
            adlure.ad@gmail.com
          </a>
          .
        </p>
      </div>
    </main>
  );
}
