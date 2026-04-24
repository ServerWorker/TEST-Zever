import { Tilt3D } from "@/components/Tilt3D";
import { LazyImage } from "@/components/LazyImage";
import { WHATSAPP_URL } from "@/components/WhatsAppFab";
import jewel1 from "@/assets/jewel-1.png";
import jewel2 from "@/assets/jewel-2.png";
import jewel3 from "@/assets/jewel-3.png";
import jewel4 from "@/assets/jewel-4.png";
import jewel5 from "@/assets/jewel-5.png";
import bangles from "@/assets/jewel-bangles.png";
import earrings from "@/assets/jewel-earrings.png";
import choker from "@/assets/jewel-choker.png";
import stones from "@/assets/jewel-stones.png";

const collection = [
  { img: jewel1, name: "Heritage Haaram", category: "Long Necklace" },
  { img: jewel2, name: "Royal Rani Haar", category: "Long Necklace" },
  { img: choker, name: "Bridal Choker", category: "Choker" },
  { img: bangles, name: "Crown Kada", category: "Bangles" },
  { img: earrings, name: "Filigree Jhumka", category: "Earrings" },
  { img: jewel4, name: "Temple Long-Set", category: "Bridal" },
  { img: stones, name: "Polki & Ruby Set", category: "Stone Studded" },
  { img: jewel3, name: "Floral Pendant Rani", category: "Long Necklace" },
  { img: jewel5, name: "Festive Long Chain", category: "Long Necklace" },
];

export function Collection() {
  return (
    <section id="collection" className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center">
          <div className="text-xs uppercase tracking-[0.4em] text-[var(--gold)]">Curated for connoisseurs</div>
          <h2 className="font-serif-luxury mt-3 text-5xl sm:text-6xl">
            The <span className="text-gold-gradient">Collection</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Each piece is a quiet conversation between a master karigar and centuries of
            South-Asian goldsmithing tradition.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {collection.map((it, i) => (
            <Tilt3D key={i} className="group relative">
              <div className="relative overflow-hidden rounded-3xl border border-[var(--gold)]/20 bg-[var(--card)] shadow-card-luxury">
                <div className="relative aspect-[3/4]">
                  <LazyImage src={it.img} alt={it.name} className="h-full w-full" />
                  <div data-glow className="pointer-events-none absolute inset-0 transition-opacity" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/60 to-transparent p-6">
                    <div className="text-[10px] uppercase tracking-[0.4em] text-[var(--gold)]/90">{it.category}</div>
                    <h3 className="font-serif-luxury mt-1 text-2xl text-white">{it.name}</h3>
                  </div>
                  <div className="absolute right-4 top-4 rounded-full border border-[var(--gold)]/30 bg-black/40 px-3 py-1 text-[10px] uppercase tracking-widest text-[var(--gold)] backdrop-blur">
                    22K Gold
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-[var(--gold)]/15 p-5">
                  <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Price on inquiry</div>
                  <a
                    href={`${WHATSAPP_URL}%20-%20${encodeURIComponent(it.name)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-5 py-2 text-xs font-semibold uppercase tracking-widest text-[var(--obsidian)] transition hover:shadow-gold"
                  >
                    Inquire →
                  </a>
                </div>
              </div>
            </Tilt3D>
          ))}
        </div>
      </div>
    </section>
  );
}