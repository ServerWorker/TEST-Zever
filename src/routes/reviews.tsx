import { createFileRoute } from "@tanstack/react-router";
import { Reviews } from "@/components/sections/Reviews";
import { Footer } from "@/components/layout/Footer";

export const Route = createFileRoute("/reviews")({
  component: ReviewsPage,
  head: () => ({
    meta: [
      { title: "Customer Wall — Zevar Gold & Diamonds" },
      { name: "description", content: "Read what Hyderabad says about Zevar by Sohail Jewellers — five-star reviews from brides, collectors and clients." },
      { property: "og:title", content: "Loved by Hyderabad — Zevar Reviews" },
      { property: "og:description", content: "Five-star reviews of craftsmanship, service and design at Zevar Gold & Diamonds." },
    ],
  }),
});

const stats = [
  { k: "4.9", v: "Average rating" },
  { k: "1,200+", v: "Happy clients" },
  { k: "97%", v: "Repeat customers" },
];

const featured = [
  {
    name: "Anjali R.",
    role: "Bride, Banjara Hills",
    text: "I came in for a single jhumka and walked out with a six-piece bridal set six months later. There is nobody in Hyderabad who does what Zevar does. The patience, the honesty, the design — flawless from start to finish.",
  },
  {
    name: "Mohammed F.",
    role: "Repeat client",
    text: "I've bought from many jewellers in Hyderabad. Zevar is the only one where the karigar himself sat with me, sketched the design, and personally hand-set every stone. That is something money used to be able to buy. Now it cannot — except here.",
  },
];

function Stars() {
  return (
    <div className="inline-flex gap-1 text-[var(--gold)]">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M12 2l2.95 6.99L22 10l-5.5 4.78L18 22l-6-3.7L6 22l1.5-7.22L2 10l7.05-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function ReviewsPage() {
  return (
    <main className="relative">
      {/* Intro */}
      <section className="relative pt-28 pb-12 sm:pt-36">
        <div className="container mx-auto px-6 text-center">
          <div className="text-xs uppercase tracking-[0.4em] text-[var(--gold)]">Customer wall</div>
          <h1 className="font-serif-luxury mt-4 text-5xl sm:text-6xl lg:text-7xl">
            What <span className="text-gold-gradient">Hyderabad</span> says.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            Five-star reviews from brides, collectors and three generations of
            families who keep coming back to our showroom.
          </p>

          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-6">
            {stats.map((s) => (
              <div key={s.v}>
                <div className="font-serif-luxury text-3xl text-[var(--gold)] sm:text-4xl">{s.k}</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Reviews />

      {/* Featured testimonials */}
      <section className="py-24">
        <div className="container mx-auto grid grid-cols-1 gap-8 px-6 md:grid-cols-2">
          {featured.map((f) => (
            <figure key={f.name} className="glass-gold rounded-3xl p-8">
              <Stars />
              <blockquote className="font-serif-luxury mt-5 text-2xl leading-relaxed text-foreground/95">
                "{f.text}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-[var(--gold)]/15 pt-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-gold text-base font-bold text-[var(--obsidian)]">
                  {f.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold">{f.name}</div>
                  <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{f.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
