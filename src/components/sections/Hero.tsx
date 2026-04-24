import { motion } from "framer-motion";
import logo from "@/assets/zevar-logo.png";
import hero from "@/assets/jewel-stones.png";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-obsidian)" }} />
      <div className="absolute inset-0 -z-10 opacity-40">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-[var(--gold)] blur-[140px]" />
        <div className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-[var(--accent)] blur-[160px]" />
      </div>

      {/* Slow rotating ornamental ring */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div className="animate-spin-slow h-[120vh] w-[120vh] rounded-full border border-[var(--gold)]/10" />
        <div className="absolute h-[80vh] w-[80vh] rounded-full border border-[var(--gold)]/15" />
      </div>

      <div className="container mx-auto grid grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2 }}
          className="space-y-7 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-[var(--gold)]/30 bg-[var(--gold)]/5 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-[var(--gold)]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--gold)]" /> Hyderabad · Est. Heritage
          </div>
          <h1 className="font-serif-luxury text-6xl font-bold leading-[0.95] sm:text-7xl lg:text-8xl">
            <span className="block shimmer-gold">ZEVAR</span>
            <span className="block text-foreground/90">Gold &amp; Diamonds</span>
          </h1>
          <p className="font-script text-3xl text-[var(--gold)]">Reflect your Heritage</p>
          <p className="max-w-lg text-base leading-relaxed text-muted-foreground lg:mx-0 mx-auto">
            Hand-crafted heirlooms from Hyderabad. Where heritage
            meets the precision of modern luxury.
          </p>
          <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
            <a
              href="#collection"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-gold px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-[var(--obsidian)] shadow-gold transition hover:shadow-gold-lg"
            >
              Explore Collection
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/40 px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-[var(--gold)] transition hover:bg-[var(--gold)]/10"
            >
              Visit Showroom
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 2.1 }}
          className="relative mx-auto flex max-w-md items-center justify-center"
        >
          {/* 3D floating logo */}
          <div className="animate-float-slow relative">
            <div className="absolute inset-0 rounded-full bg-[var(--gold)] opacity-30 blur-3xl" />
            <img
              src={logo}
              alt="Zevar by Sohail Jewellers"
              className="relative h-72 w-72 rounded-full object-cover shadow-gold-lg sm:h-96 sm:w-96"
              style={{ filter: "drop-shadow(0 30px 60px rgba(255,215,0,0.35))" }}
            />
          </div>
          {/* Floating jewel chip */}
          <motion.img
            src={hero}
            alt=""
            className="absolute -right-4 -bottom-6 h-40 w-40 rounded-2xl object-cover shadow-card-luxury sm:h-52 sm:w-52"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
        <div className="text-[10px] uppercase tracking-[0.5em] text-[var(--gold)]/70">Scroll</div>
        <div className="mx-auto mt-2 h-10 w-[1px] bg-gradient-to-b from-[var(--gold)] to-transparent" />
      </div>
    </section>
  );
}