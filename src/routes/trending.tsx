import { createFileRoute } from "@tanstack/react-router";
import { TrendingMarquee } from "@/components/sections/TrendingMarquee";
import { Footer } from "@/components/layout/Footer";
import { LazyImage } from "@/components/LazyImage";
import jewel1 from "@/assets/jewel-1.png";
import jewel2 from "@/assets/jewel-2.png";
import jewel3 from "@/assets/jewel-3.png";
import jewel4 from "@/assets/jewel-4.png";
import choker from "@/assets/jewel-choker.png";

export const Route = createFileRoute("/trending")({
  component: TrendingPage,
  head: () => ({
    meta: [
      { title: "Trending Now — Zevar Gold & Diamonds" },
      { name: "description", content: "Fresh from the Zevar workshop — the latest 22K gold and diamond pieces trending in Hyderabad." },
      { property: "og:title", content: "Trending Now — Zevar Gold & Diamonds" },
      { property: "og:description", content: "Discover the latest pieces hand-crafted at Zevar by Sohail Jewellers, Hyderabad." },
    ],
  }),
});

const editorial = [
  {
    img: choker,
    tag: "Most loved this week",
    title: "The Bridal Choker",
    desc: "Hand-strung uncut polki, finished in 22K with a detachable centre motif.",
  },
  {
    img: jewel4,
    tag: "Just delivered",
    title: "Temple Long-set",
    desc: "A six-piece temple set commissioned for a winter wedding in Hyderabad.",
  },
];

const looks = [jewel1, jewel2, jewel3, jewel4];

function TrendingPage() {
  return (
    <main className="relative">
      {/* Intro */}
      <section className="relative pt-28 pb-10 sm:pt-36">
        <div className="container mx-auto px-6 text-center">
          <div className="text-xs uppercase tracking-[0.4em] text-[var(--gold)]">@zevargoldanddiamonds</div>
          <h1 className="font-serif-luxury mt-4 text-5xl sm:text-6xl lg:text-7xl">
            Fresh from the <span className="text-gold-gradient">workshop</span>.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            New arrivals, behind-the-bench moments and limited-run pieces — updated
            every week, straight from our Hyderabad workshop.
          </p>
        </div>
      </section>

      <TrendingMarquee />

      {/* Editorial dual */}
      <section className="py-24">
        <div className="container mx-auto grid grid-cols-1 gap-10 px-6 md:grid-cols-2">
          {editorial.map((e) => (
            <article key={e.title} className="group">
              <div className="relative overflow-hidden rounded-3xl border border-[var(--gold)]/15">
                <LazyImage src={e.img} alt={e.title} className="aspect-[4/5] transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="mt-5">
                <div className="text-[10px] uppercase tracking-[0.4em] text-[var(--gold)]/80">{e.tag}</div>
                <h3 className="font-serif-luxury mt-2 text-3xl">{e.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{e.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Look-book grid */}
      <section className="border-t border-[var(--gold)]/10 bg-[var(--obsidian-2)] py-20">
        <div className="container mx-auto px-6">
          <div className="mb-10 text-center">
            <div className="text-xs uppercase tracking-[0.4em] text-[var(--gold)]">This season's lookbook</div>
            <h2 className="font-serif-luxury mt-3 text-4xl sm:text-5xl">
              Worn, photographed, <span className="text-gold-gradient">loved</span>.
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {looks.map((l, i) => (
              <LazyImage key={i} src={l} alt="Lookbook" className="aspect-square rounded-xl border border-[var(--gold)]/15" />
            ))}
          </div>
          <div className="mt-10 text-center">
            <a
              href="https://www.instagram.com/zevargoldanddiamonds/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/40 px-7 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--gold)] hover:bg-[var(--gold)]/10 transition"
            >
              Follow on Instagram ↗
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
