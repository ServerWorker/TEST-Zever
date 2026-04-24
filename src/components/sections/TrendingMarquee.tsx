import jewel1 from "@/assets/jewel-1.png";
import jewel2 from "@/assets/jewel-2.png";
import jewel3 from "@/assets/jewel-3.png";
import jewel4 from "@/assets/jewel-4.png";
import jewel5 from "@/assets/jewel-5.png";
import bangles from "@/assets/jewel-bangles.png";
import earrings from "@/assets/jewel-earrings.png";
import choker from "@/assets/jewel-choker.png";

const items = [
  { img: jewel1, name: "Heritage Haaram" },
  { img: bangles, name: "Royal Kada Pair" },
  { img: earrings, name: "Filigree Jhumkas" },
  { img: choker, name: "Bridal Choker" },
  { img: jewel4, name: "Temple Long-set" },
  { img: jewel2, name: "Geometric Rani" },
  { img: jewel3, name: "Floral Pendant" },
  { img: jewel5, name: "Festive Long-chain" },
];

export function TrendingMarquee() {
  const loop = [...items, ...items];
  return (
    <section className="relative overflow-hidden border-y border-[var(--gold)]/15 bg-[var(--obsidian-2)] py-20">
      <div className="container mx-auto mb-10 flex items-end justify-between px-6">
        <div>
          <div className="text-xs uppercase tracking-[0.4em] text-[var(--gold)]">Fresh from the workshop</div>
          <h2 className="font-serif-luxury mt-2 text-4xl sm:text-5xl">
            Trending <span className="text-gold-gradient">Now</span>
          </h2>
        </div>
        <a
          href="https://www.instagram.com/zevargoldanddiamonds/"
          target="_blank"
          rel="noreferrer"
          className="hidden text-xs uppercase tracking-[0.3em] text-[var(--gold)]/80 hover:text-[var(--gold)] sm:inline-block"
        >
          @zevargoldanddiamonds ↗
        </a>
      </div>

      <div className="group relative">
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-[var(--obsidian-2)] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-[var(--obsidian-2)] to-transparent" />

        <div className="animate-marquee flex gap-6 group-hover:[animation-play-state:paused]">
          {loop.map((it, i) => (
            <div
              key={i}
              className="relative flex-shrink-0 overflow-hidden rounded-2xl border border-[var(--gold)]/20 bg-[var(--card)]"
              style={{ width: 280, height: 360 }}
            >
              <img src={it.img} alt={it.name} className="h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-5">
                <div className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]/80">New</div>
                <div className="font-serif-luxury text-xl text-white">{it.name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}