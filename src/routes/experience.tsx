import { createFileRoute } from "@tanstack/react-router";
import { Experience } from "@/components/sections/Experience";
import { Footer } from "@/components/layout/Footer";
import { WHATSAPP_URL } from "@/components/WhatsAppFab";

export const Route = createFileRoute("/experience")({
  component: ExperiencePage,
  head: () => ({
    meta: [
      { title: "The Zevar Experience — Virtual Consultations & Custom Designs" },
      { name: "description", content: "Virtual consultations, custom designs and heritage restoration by the master karigars at Zevar Hyderabad." },
      { property: "og:title", content: "The Zevar Experience" },
      { property: "og:description", content: "By appointment — virtual consultations, custom designs, heritage restoration." },
    ],
  }),
});

const steps = [
  { n: "01", t: "Tell us your vision", d: "WhatsApp us a sketch, a reference image, or just a feeling. We respond within the hour during showroom hours." },
  { n: "02", t: "Design & quote", d: "Our master karigar drafts a CAD or hand-sketch, with a transparent quote based on the day's gold rate." },
  { n: "03", t: "Hand-set craft", d: "Approval to finished piece in 4–6 weeks. We share live photos at every milestone — wax, casting, setting, polish." },
  { n: "04", t: "Delivered, certified", d: "BIS hallmarked and stone-certified. Free pan-India insured shipping, lifetime polish & restoration." },
];

const faqs = [
  { q: "Do you ship outside Hyderabad?", a: "Yes — fully insured, signature-on-delivery shipping across India and select international destinations." },
  { q: "Can I see pieces over video?", a: "Absolutely. Our 30-minute virtual consultations include 4K video close-ups, weight, certificate scans and the day's gold rate." },
  { q: "How is pricing calculated?", a: "Daily gold rate × net weight + making charges + hallmarking + GST. We share a written quote before any work begins." },
  { q: "Do you take old gold in exchange?", a: "Yes. We offer transparent live-melt valuations against new commissions. No hidden deductions." },
];

function ExperiencePage() {
  return (
    <main className="relative">
      {/* Intro */}
      <section className="relative pt-28 pb-12 sm:pt-36">
        <div className="container mx-auto max-w-3xl px-6 text-center">
          <div className="text-xs uppercase tracking-[0.4em] text-[var(--gold)]">By appointment</div>
          <h1 className="font-serif-luxury mt-4 text-5xl sm:text-6xl lg:text-7xl">
            A different way to <span className="text-gold-gradient">buy gold</span>.
          </h1>
          <p className="mx-auto mt-5 leading-relaxed text-muted-foreground">
            Whether you're across town or across the world, the Zevar experience is
            unhurried, transparent and entirely personal — the way buying heirloom
            jewellery should always have been.
          </p>
        </div>
      </section>

      <Experience />

      {/* How it works */}
      <section className="border-y border-[var(--gold)]/10 bg-[var(--obsidian-2)] py-24">
        <div className="container mx-auto px-6">
          <div className="mb-14 text-center">
            <div className="text-xs uppercase tracking-[0.4em] text-[var(--gold)]">How it works</div>
            <h2 className="font-serif-luxury mt-3 text-4xl sm:text-5xl">
              From sketch to <span className="text-gold-gradient">heirloom</span>.
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n} className="relative rounded-3xl border border-[var(--gold)]/20 bg-[var(--card)] p-7">
                <div className="font-serif-luxury text-5xl text-[var(--gold)]/40">{s.n}</div>
                <h3 className="font-serif-luxury mt-3 text-2xl">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className="container mx-auto max-w-3xl px-6">
          <div className="mb-12 text-center">
            <div className="text-xs uppercase tracking-[0.4em] text-[var(--gold)]">FAQ</div>
            <h2 className="font-serif-luxury mt-3 text-4xl sm:text-5xl">
              Everything you'd <span className="text-gold-gradient">ask first</span>.
            </h2>
          </div>
          <div className="divide-y divide-[var(--gold)]/15 border-y border-[var(--gold)]/15">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                  <span className="font-serif-luxury text-xl text-foreground/95">{f.q}</span>
                  <span className="mt-1 text-[var(--gold)] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-12 text-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--obsidian)] shadow-gold hover:shadow-gold-lg transition"
            >
              Book a consultation →
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
