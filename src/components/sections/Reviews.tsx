const reviews = [
  { name: "Anjali R.", text: "Best collection in Hyderabad — the haaram I bought for my sister's wedding was breathtaking.", role: "Bride's Family" },
  { name: "Mohammed F.", text: "Exceptional craftsmanship. The kada was finished to perfection within the promised week.", role: "Repeat Client" },
  { name: "Priya S.", text: "Truly unique designs. Zevar reimagined my grandmother's necklace with so much love.", role: "Heritage Restoration" },
  { name: "Sania K.", text: "The most patient and honest jewellers in Hyderabad. Their virtual consultation was world-class.", role: "Virtual Client" },
  { name: "Ravi T.", text: "Finest gold work I've seen in years. Worth every minute of the visit.", role: "Collector" },
  { name: "Fatima A.", text: "From design to delivery — flawless. The jhumkas are now my everyday signature.", role: "Bride" },
];

function Stars() {
  return (
    <div className="flex gap-1 text-[var(--gold)]">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
          <path d="M12 2l2.95 6.99L22 10l-5.5 4.78L18 22l-6-3.7L6 22l1.5-7.22L2 10l7.05-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export function Reviews() {
  const loop = [...reviews, ...reviews];
  return (
    <section className="relative overflow-hidden border-y border-[var(--gold)]/15 bg-[var(--obsidian-2)] py-24">
      <div className="container mx-auto mb-12 px-6 text-center">
        <div className="text-xs uppercase tracking-[0.4em] text-[var(--gold)]">Customer wall</div>
        <h2 className="font-serif-luxury mt-3 text-5xl sm:text-6xl">
          Loved by <span className="text-gold-gradient">Hyderabad</span>
        </h2>
      </div>

      <div className="group relative">
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-[var(--obsidian-2)] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-[var(--obsidian-2)] to-transparent" />
        <div className="animate-marquee-slow flex gap-6 group-hover:[animation-play-state:paused]">
          {loop.map((r, i) => (
            <div
              key={i}
              className="glass-gold flex w-[360px] flex-shrink-0 flex-col gap-4 rounded-3xl p-7"
            >
              <Stars />
              <p className="font-serif-luxury text-lg leading-relaxed text-foreground/90">
                "{r.text}"
              </p>
              <div className="mt-auto flex items-center gap-3 border-t border-[var(--gold)]/15 pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-gold text-sm font-bold text-[var(--obsidian)]">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold">{r.name}</div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}