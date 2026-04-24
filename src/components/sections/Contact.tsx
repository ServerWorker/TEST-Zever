import logo from "@/assets/zevar-logo.png";
import { WHATSAPP_URL } from "@/components/WhatsAppFab";

export function Contact() {
  return (
    <section id="contact" className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="mb-12 text-center">
          <div className="text-xs uppercase tracking-[0.4em] text-[var(--gold)]">Visit the showroom</div>
          <h2 className="font-serif-luxury mt-3 text-5xl sm:text-6xl">
            Find <span className="text-gold-gradient">Zevar</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          <div className="glass-gold flex flex-col gap-6 rounded-3xl p-8 lg:col-span-2">
            <img src={logo} alt="Zevar" className="h-20 w-20 rounded-full object-cover shadow-gold" />
            <div>
              <div className="font-serif-luxury text-3xl">Zevar Gold &amp; Diamonds</div>
              <div className="font-script mt-1 text-2xl text-[var(--gold)]">by Sohail Jewellers</div>
            </div>

            <div className="space-y-5 border-t border-[var(--gold)]/15 pt-6">
              <div>
                <div className="text-[10px] uppercase tracking-[0.4em] text-[var(--gold)]/80">Address</div>
                <div className="mt-1 leading-relaxed text-foreground/90">
                  Opp: Metro Hospital, 8-1-21/6,<br />
                  7 Tombs Rd, Surya Nagar, Toli Chowki,<br />
                  Hyderabad, Telangana 500008
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.4em] text-[var(--gold)]/80">Hours</div>
                <div className="mt-1 text-foreground/90">Mon – Sat · 11:00 AM – 9:00 PM</div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[var(--obsidian)] shadow-gold transition hover:shadow-gold-lg"
                >
                  WhatsApp
                </a>
                <a
                  href="https://www.instagram.com/zevargoldanddiamonds/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/40 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[var(--gold)] transition hover:bg-[var(--gold)]/10"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-[var(--gold)]/20 shadow-card-luxury lg:col-span-3">
            <div className="absolute inset-0 z-10 pointer-events-none ring-1 ring-inset ring-[var(--gold)]/20 rounded-3xl" />
            <iframe
              title="Zevar Gold and Diamonds Hyderabad"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.575685513!2d78.41138077516362!3d17.398931783492822!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9782e284dc69%3A0x846efc8e7f6ed428!2sZevar%20by%20Sohail%20Jewellers!5e0!3m2!1sen!2sin!4v1713870000000!5m2!1sen!2sin"
              className="h-[500px] w-full"
              style={{ filter: "invert(0.92) hue-rotate(180deg) contrast(0.85) saturate(0.7)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

      </div>
    </section>
  );
}