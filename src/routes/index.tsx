import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { HeroThreeJS } from "@/components/sections/HeroThreeJS";
import { Footer } from "@/components/layout/Footer";
import { WHATSAPP_URL } from "@/components/WhatsAppFab";
import { LazyImage } from "@/components/LazyImage";
import jewel1 from "@/assets/jewel-1.png";
import jewel3 from "@/assets/jewel-3.png";
import bangles from "@/assets/jewel-bangles.png";
import choker from "@/assets/jewel-choker.png";
import earrings from "@/assets/jewel-earrings.png";
import stones from "@/assets/jewel-stones.png";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Zevar Gold & Diamonds — Reflect your Heritage | Hyderabad" },
      {
        name: "description",
        content:
          "Hand-crafted 22K gold and diamond jewelry from Zevar by Sohail Jewellers, Hyderabad. Bridal sets, kadas, jhumkas and custom designs.",
      },
      { property: "og:title", content: "Zevar Gold & Diamonds — Hyderabad" },
      {
        property: "og:description",
        content:
          "Reflect your Heritage. Heirloom 22K gold & certified diamonds, hand-crafted in Hyderabad.",
      },
    ],
  }),
});

const pillars = [
  { k: "55+", v: "Years of craft" },
  { k: "3", v: "Generations" },
  { k: "22K", v: "BIS Hallmarked" },
  { k: "100%", v: "Certified diamonds" },
];

const categories = [
  { img: choker, name: "Bridal Chokers", to: "/collection" as const },
  { img: bangles, name: "Kadas & Bangles", to: "/collection" as const },
  { img: earrings, name: "Jhumkas", to: "/collection" as const },
  { img: jewel1, name: "Long Haarams", to: "/collection" as const },
  { img: stones, name: "Stone-set", to: "/collection" as const },
  { img: jewel3, name: "Pendants", to: "/collection" as const },
];

function Index() {
  return (
    <main className="relative">
      <HeroThreeJS />

      {/* Pillars strip */}
      <section className="border-y border-[var(--gold)]/10 bg-[var(--obsidian-2)] py-10">
        <div className="container mx-auto grid grid-cols-2 gap-8 px-6 md:grid-cols-4">
          {pillars.map((p) => (
            <div key={p.v} className="text-center">
              <div className="font-serif-luxury text-3xl text-[var(--gold)] sm:text-4xl">{p.k}</div>
              <div className="mt-1 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{p.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Story brief */}
      <section className="relative py-24">
        <div className="container mx-auto grid grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-xs uppercase tracking-[0.4em] text-[var(--gold)]">Our story</div>
            <h2 className="font-serif-luxury mt-3 text-4xl sm:text-5xl">
              A bench in <span className="text-gold-gradient">Hyderabad</span>,<br /> a legacy in gold.
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Three generations ago, our grandfather opened a single karigar bench
              in Hyderabad. Today, Zevar by Sohail Jewellers continues
              that quiet obsession with craft — every stone hand-set, every weld
              hand-finished, every piece signed off by a master.
            </p>
            <Link
              to="/about"
              className="mt-7 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[var(--gold)] hover:gap-3 transition-all"
            >
              Read our story <span>→</span>
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            <LazyImage src={jewel1} alt="Heritage haaram" className="aspect-[3/4] rounded-2xl border border-[var(--gold)]/20" />
            <LazyImage src={stones} alt="Polki ruby set" className="mt-12 aspect-[3/4] rounded-2xl border border-[var(--gold)]/20" />
          </div>
        </div>
      </section>

      {/* Categories grid */}
      <section className="relative border-t border-[var(--gold)]/10 bg-[var(--obsidian-2)] py-24">
        <div className="container mx-auto px-6">
          <div className="mb-14 flex flex-col items-end justify-between gap-4 sm:flex-row">
            <div>
              <div className="text-xs uppercase tracking-[0.4em] text-[var(--gold)]">Browse by category</div>
              <h2 className="font-serif-luxury mt-3 text-4xl sm:text-5xl">
                Find your <span className="text-gold-gradient">silhouette</span>.
              </h2>
            </div>
            <Link
              to="/collection"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[var(--gold)] hover:gap-3 transition-all"
            >
              View full collection <span>→</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {categories.map((c) => (
              <Link
                key={c.name}
                to={c.to}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-[var(--gold)]/15"
              >
                <LazyImage src={c.img} alt={c.name} className="absolute inset-0 transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="text-[10px] uppercase tracking-[0.4em] text-[var(--gold)]/80">Shop</div>
                  <div className="font-serif-luxury text-2xl text-white">{c.name}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-28">
        <div className="absolute inset-0 -z-10 opacity-30">
          <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--gold)] blur-[180px]" />
        </div>
        <div className="container mx-auto max-w-3xl px-6 text-center">
          <div className="text-xs uppercase tracking-[0.4em] text-[var(--gold)]">By appointment</div>
          <h2 className="font-serif-luxury mt-3 text-4xl sm:text-6xl">
            A piece, made <span className="text-gold-gradient">just for you</span>.
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted-foreground">
            Book a private virtual consultation, or visit our showroom in Toli Chowki.
            Bring a sketch, a memory, or just a feeling — we'll translate it into 22K gold.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--obsidian)] shadow-gold hover:shadow-gold-lg transition"
            >
              Visit Showroom
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/40 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--gold)] hover:bg-[var(--gold)]/10 transition"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
