import { WHATSAPP_URL } from "@/components/WhatsAppFab";

const experiences = [
  {
    title: "Virtual Consultation",
    desc: "Browse our vault from the comfort of your home. Our master jeweller will walk you through every facet on a private video call.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="2" y="6" width="14" height="12" rx="2" />
        <path d="M22 8l-6 4 6 4V8z" />
      </svg>
    ),
  },
  {
    title: "Custom Designs",
    desc: "Bring us a memory, a sketch, or a story. Our karigars translate it into hand-set 22K gold and certified diamonds.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7l3-7z" />
      </svg>
    ),
  },
  {
    title: "Heritage Restoration",
    desc: "Family heirlooms re-polished, re-strung, and re-imagined — preserving sentiment with contemporary craftsmanship.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
];

export function Experience() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--gold)] blur-[180px]" />
      </div>

      <div className="container mx-auto px-6">
        <div className="mb-16 text-center">
          <div className="text-xs uppercase tracking-[0.4em] text-[var(--gold)]">By appointment</div>
          <h2 className="font-serif-luxury mt-3 text-5xl sm:text-6xl">
            The Zevar <span className="text-gold-gradient">Experience</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {experiences.map((e) => (
            <div
              key={e.title}
              className="glass-gold group relative overflow-hidden rounded-3xl p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-gold"
            >
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[var(--gold)]/10 blur-2xl transition-all group-hover:bg-[var(--gold)]/25" />
              <div className="relative">
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--gold)]/30 bg-[var(--gold)]/10 text-[var(--gold)]">
                  {e.icon}
                </div>
                <h3 className="font-serif-luxury text-2xl">{e.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{e.desc}</p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[var(--gold)] transition hover:gap-3"
                >
                  Book now <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}