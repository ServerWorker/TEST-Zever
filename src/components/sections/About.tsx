import { motion } from "framer-motion";
import logo from "@/assets/zevar-logo.png";
import jewelStones from "@/assets/jewel-stones.png";
import jewelChoker from "@/assets/jewel-choker.png";
import jewelBangles from "@/assets/jewel-bangles.png";
import { LazyImage } from "@/components/LazyImage";

const milestones = [
  { year: "1968", title: "The First Workbench", desc: "Sohail Jewellers opens a single karigar bench in Hyderabad." },
  { year: "1992", title: "A Family Atelier", desc: "The second generation expands into a full atelier — bridal sets, temple jewellery and custom commissions." },
  { year: "2014", title: "Zevar is Born", desc: "Zevar — meaning 'ornament' — launches as the contemporary face of a half-century craft tradition." },
  { year: "Today", title: "Heritage, Re-Imagined", desc: "Hand-set 22K gold, certified diamonds and virtual consultations for clients across the globe." },
];

const values = [
  {
    title: "Hand-set, never mass-made",
    desc: "Every stone is set by a karigar. Every weld is finished by hand. No two Zevar pieces are identical.",
  },
  {
    title: "BIS hallmarked, always",
    desc: "100% BIS hallmarked 22K gold. Every diamond comes with its independent grading certificate.",
  },
  {
    title: "A lifetime of after-care",
    desc: "Free polishing, re-stringing and minor restoration for the lifetime of the piece.",
  },
];

export function About() {
  return (
    <>
      {/* Intro */}
      <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36">
        <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-obsidian)" }} />
        <div className="absolute inset-0 -z-10 opacity-30">
          <div className="absolute left-1/3 top-1/4 h-96 w-96 rounded-full bg-[var(--gold)] blur-[160px]" />
        </div>

        <div className="container mx-auto grid grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <div className="text-xs uppercase tracking-[0.4em] text-[var(--gold)]">Since 1968</div>
            <h1 className="font-serif-luxury mt-4 text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
              A legacy <br /> measured in <span className="text-gold-gradient">karats</span>.
            </h1>
            <p className="font-script mt-5 text-3xl text-[var(--gold)]">Reflect your Heritage</p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              Three generations ago, our grandfather opened a single karigar bench
              in Hyderabad. Today, Zevar by Sohail Jewellers continues
              that quiet obsession with craft — setting every stone by hand, polishing
              every weld, and carrying centuries of South-Asian goldsmithing into the
              modern era.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative mx-auto"
          >
            <div className="absolute inset-0 rounded-full bg-[var(--gold)] opacity-25 blur-3xl" />
            <img
              src={logo}
              alt="Zevar by Sohail Jewellers"
              className="relative h-72 w-72 rounded-full object-cover shadow-gold-lg sm:h-96 sm:w-96"
            />
          </motion.div>
        </div>
      </section>

      {/* Story split */}
      <section className="relative py-20 border-y border-[var(--gold)]/10 bg-[var(--obsidian-2)]">
        <div className="container mx-auto grid grid-cols-1 gap-14 px-6 lg:grid-cols-2 lg:items-center">
          <div className="grid grid-cols-2 gap-4">
            <LazyImage src={jewelChoker} alt="Bridal choker" className="aspect-[3/4] rounded-2xl border border-[var(--gold)]/20" />
            <LazyImage src={jewelStones} alt="Stone set" className="mt-10 aspect-[3/4] rounded-2xl border border-[var(--gold)]/20" />
            <LazyImage src={jewelBangles} alt="Kada pair" className="aspect-square rounded-2xl border border-[var(--gold)]/20 col-span-2" />
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.4em] text-[var(--gold)]">The craft</div>
            <h2 className="font-serif-luxury mt-3 text-4xl sm:text-5xl">
              Where the karigar is still <span className="text-gold-gradient">the artist</span>.
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              In a world rushing toward machine-stamped jewellery, our atelier
              still belongs to the karigar. A single Zevar bridal set can pass
              through the hands of seven craftsmen — the goldsmith, the stone-setter,
              the engraver, the polisher, the meenakar, the stringer and finally,
              the master who signs off on every gram.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              We don't chase trends. We chase the feeling you get when a piece is so
              perfectly balanced, so quietly luxurious, that it becomes part of your
              own story — and one day, your daughter's.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="font-serif-luxury text-3xl text-[var(--gold)]">55+</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Years of craft</div>
              </div>
              <div>
                <div className="font-serif-luxury text-3xl text-[var(--gold)]">3</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Generations</div>
              </div>
              <div>
                <div className="font-serif-luxury text-3xl text-[var(--gold)]">22K</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">BIS Hallmarked</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative py-24">
        <div className="container mx-auto px-6">
          <div className="mb-16 text-center">
            <div className="text-xs uppercase tracking-[0.4em] text-[var(--gold)]">A timeline</div>
            <h2 className="font-serif-luxury mt-3 text-4xl sm:text-5xl">
              Marked in <span className="text-gold-gradient">gold</span>.
            </h2>
          </div>

          <div className="relative mx-auto max-w-4xl">
            <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-[var(--gold)]/0 via-[var(--gold)]/40 to-[var(--gold)]/0 md:left-1/2" />
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className={`relative mb-12 grid grid-cols-1 gap-4 pl-12 md:grid-cols-2 md:pl-0 md:gap-12 ${
                  i % 2 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className={`md:text-right ${i % 2 ? "md:text-left" : ""}`}>
                  <div className="font-serif-luxury text-4xl text-[var(--gold)]">{m.year}</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.3em] text-muted-foreground">Chapter {String(i + 1).padStart(2, "0")}</div>
                </div>
                <div>
                  <h3 className="font-serif-luxury text-2xl">{m.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{m.desc}</p>
                </div>
                <div className="absolute left-2.5 top-2 h-3 w-3 rounded-full bg-[var(--gold)] shadow-gold md:left-1/2 md:-translate-x-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative py-20 border-t border-[var(--gold)]/10 bg-[var(--obsidian-2)]">
        <div className="container mx-auto px-6">
          <div className="mb-12 text-center">
            <div className="text-xs uppercase tracking-[0.4em] text-[var(--gold)]">What we promise</div>
            <h2 className="font-serif-luxury mt-3 text-4xl sm:text-5xl">
              The Zevar <span className="text-gold-gradient">guarantee</span>.
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="glass-gold rounded-3xl p-8">
                <h3 className="font-serif-luxury text-2xl">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
