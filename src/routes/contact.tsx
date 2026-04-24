import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";
import { WHATSAPP_URL } from "@/components/WhatsAppFab";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Visit Zevar — Toli Chowki, Hyderabad" },
      { name: "description", content: "Visit Zevar Gold & Diamonds at Toli Chowki, Hyderabad. WhatsApp inquiries welcome." },
      { property: "og:title", content: "Visit Zevar — Hyderabad Showroom" },
      { property: "og:description", content: "Find Zevar by Sohail Jewellers in Toli Chowki, Hyderabad." },
    ],
  }),
});

const channels = [
  { label: "WhatsApp", value: "Instant quotes & live photos", href: WHATSAPP_URL, cta: "Chat now" },
  { label: "Instagram", value: "@zevargoldanddiamonds", href: "https://www.instagram.com/zevargoldanddiamonds/", cta: "Follow" },
  { label: "Showroom", value: "Mon – Sat · 11 AM – 9 PM", href: "https://www.google.com/maps/place/Zevar+by+Sohail+Jewellers/@17.3989318,78.4139557,17z/", cta: "Directions" },
];

function ContactPage() {
  return (
    <main className="relative">
      {/* Intro */}
      <section className="relative pt-28 pb-12 sm:pt-36">
        <div className="container mx-auto max-w-3xl px-6 text-center">
          <div className="text-xs uppercase tracking-[0.4em] text-[var(--gold)]">Say hello</div>
          <h1 className="font-serif-luxury mt-4 text-5xl sm:text-6xl lg:text-7xl">
            Come visit us in <span className="text-gold-gradient">Toli Chowki</span>.
          </h1>
          <p className="mx-auto mt-5 leading-relaxed text-muted-foreground">
            The Zevar showroom is a small, quiet room above the workshop. Walk-ins
            are welcome, but we recommend booking a slot so a master karigar can
            sit with you personally.
          </p>
        </div>
      </section>

      {/* Channels */}
      <section className="pb-8">
        <div className="container mx-auto grid grid-cols-1 gap-4 px-6 md:grid-cols-3">
          {channels.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target="_blank"
              rel="noreferrer"
              className="glass-gold group flex items-center justify-between gap-4 rounded-2xl p-6 transition hover:shadow-gold"
            >
              <div>
                <div className="text-[10px] uppercase tracking-[0.4em] text-[var(--gold)]/80">{c.label}</div>
                <div className="mt-1 font-serif-luxury text-lg">{c.value}</div>
              </div>
              <div className="text-xs uppercase tracking-[0.3em] text-[var(--gold)] transition-all group-hover:translate-x-1">
                {c.cta} →
              </div>
            </a>
          ))}
        </div>
      </section>

      <Contact />

      <Footer />
    </main>
  );
}
