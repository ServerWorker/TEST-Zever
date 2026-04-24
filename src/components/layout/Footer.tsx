import { Link } from "@tanstack/react-router";
import logo from "@/assets/zevar-logo.png";
import { WHATSAPP_URL } from "@/components/WhatsAppFab";

const navCols = [
  {
    title: "Explore",
    links: [
      { to: "/", label: "Home" },
      { to: "/trending", label: "Trending" },
      { to: "/collection", label: "Collection" },
      { to: "/experience", label: "Experience" },
    ],
  },
  {
    title: "House of Zevar",
    links: [
      { to: "/about", label: "About" },
      { to: "/reviews", label: "Reviews" },
      { to: "/contact", label: "Visit Showroom" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-[var(--gold)]/15 bg-[var(--obsidian-2)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ background: "var(--gradient-gold)", opacity: 0.6 }} />

      <div className="container mx-auto grid grid-cols-1 gap-12 px-6 py-16 lg:grid-cols-12">
        {/* Brand */}
        <div className="lg:col-span-5">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="Zevar" className="h-12 w-12 rounded-full object-cover shadow-gold" />
            <div>
              <div className="font-serif-luxury text-2xl tracking-[0.3em] text-[var(--gold)]">ZEVAR</div>
              <div className="font-script text-base text-foreground/70">by Sohail Jewellers</div>
            </div>
          </Link>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
            Hand-crafted 22K gold and certified diamond heirlooms from Hyderabad.
            Three generations of South-Asian goldsmithing, reimagined for the
            modern bride and collector.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--obsidian)] shadow-gold transition hover:shadow-gold-lg"
            >
              WhatsApp Inquiry
            </a>
            <a
              href="https://www.instagram.com/zevargoldanddiamonds/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/40 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--gold)] transition hover:bg-[var(--gold)]/10"
            >
              Instagram
            </a>
          </div>
        </div>

        {/* Nav columns */}
        {navCols.map((col) => (
          <div key={col.title} className="lg:col-span-2">
            <div className="text-[10px] uppercase tracking-[0.4em] text-[var(--gold)]/80">{col.title}</div>
            <ul className="mt-5 space-y-3">
              {col.links.map((l) => {
                if ('href' in l) {
                  return (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-foreground/80 transition hover:text-[var(--gold)]"
                      >
                        {l.label}
                      </a>
                    </li>
                  );
                }
                return (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="text-sm text-foreground/80 transition hover:text-[var(--gold)]"
                    >
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        {/* Visit */}
        <div className="lg:col-span-3">
          <div className="text-[10px] uppercase tracking-[0.4em] text-[var(--gold)]/80">Visit</div>
          <div className="mt-5 space-y-3 text-sm text-foreground/80">
            <p className="leading-relaxed">
              Opp: Metro Hospital, 8-1-21/6,<br />7 Tombs Rd, Surya Nagar,<br />Toli Chowki, Hyderabad, 500008
            </p>
            <p>Mon – Sat · 11:00 AM – 9:00 PM</p>
            <a
              href="https://maps.google.com/?q=Zevar+by+Sohail+Jewellers+Tolichowki"
              target="_blank"
              rel="noreferrer"
              className="inline-block text-[var(--gold)] hover:underline"
            >
              Get directions ↗
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--gold)]/10">
        <div className="container mx-auto flex flex-col items-center justify-between gap-3 px-6 py-6 text-[10px] uppercase tracking-[0.3em] text-muted-foreground sm:flex-row">
          <div>© {new Date().getFullYear()} Zevar by Sohail Jewellers</div>
          <div className="font-script normal-case tracking-normal text-sm text-[var(--gold)]/80">Reflect your Heritage</div>
          <div>Hand-crafted in Hyderabad</div>
        </div>
      </div>
    </footer>
  );
}
