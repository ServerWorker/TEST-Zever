import { motion } from "framer-motion";
import type { JewelryItem } from "@/store/jewelryStore";
import { WHATSAPP_URL } from "@/components/WhatsAppFab";
import { useStore } from "@/store/jewelryStore";

interface JewelryCardProps {
  item: JewelryItem;
  index: number;
}

export function JewelryCard({ item, index }: JewelryCardProps) {
  const { isAdminLoggedIn, removeItem } = useStore();

  const whatsappMsg = encodeURIComponent(
    `Hello Zevar! I'm interested in "${item.title}" (${item.material}) priced at ${item.price}. Could you share more details?`
  );
  const inquiryUrl = `${WHATSAPP_URL}&text=${whatsappMsg}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-[var(--gold)]/15 bg-[var(--card)] shadow-card-luxury transition-all duration-500 hover:-translate-y-2 hover:border-[var(--gold)]/35 hover:shadow-gold"
    >
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={item.imageUrl}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
          style={{ objectFit: "cover" }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

        {/* Price tag */}
        <div className="absolute right-4 top-4 rounded-full border border-[var(--gold)]/40 bg-[var(--obsidian)]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[var(--gold)] backdrop-blur-md">
          {item.price}
        </div>

        {/* Admin delete */}
        {isAdminLoggedIn && (
          <button
            onClick={() => removeItem(item.id)}
            className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-red-600/80 text-white backdrop-blur-md transition hover:bg-red-500"
            title="Remove item"
          >
            ✕
          </button>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <div className="text-[10px] uppercase tracking-[0.4em] text-[var(--gold)]/70">{item.material}</div>
          <h3 className="font-playfair mt-1 text-2xl text-foreground/95">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">{item.description}</p>
        </div>

        <a
          href={inquiryUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--obsidian)] shadow-gold transition-all duration-300 hover:shadow-gold-lg"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.464 3.488" />
          </svg>
          Inquire via WhatsApp
        </a>
      </div>
    </motion.div>
  );
}
