import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useStore } from "@/store/jewelryStore";
import { JewelryCard } from "@/components/sections/JewelryCard";
import { Footer } from "@/components/layout/Footer";
import { Link } from "@tanstack/react-router";
import { Collection } from "@/components/sections/Collection";
import { CrownedRing3D } from "@/components/CrownedRing3D";

export const Route = createFileRoute("/collection")({
  component: CollectionPage,
  head: () => ({
    meta: [
      { title: "Collection — Zevar Gold & Diamonds" },
      { name: "description", content: "Browse the full Zevar collection — bridal sets, kadas, jhumkas and custom designs in 22K gold and certified diamonds." },
    ],
  }),
});

const categories = ["All", "22K Gold", "Diamond", "Bridal", "Kadas & Bangles", "Jhumkas", "Custom"];

function CollectionPage() {
  const { items } = useStore();

  return (
    <main className="relative">
      {/* Curated Static Collection */}
      <Collection />

      {/* Dynamic Grid (Additional Items) */}
      {items.length > 0 && (
        <section className="pb-24">
          <div className="container mx-auto px-6">
            <div className="mb-14 text-center">
              <CrownedRing3D />
              <div className="text-xs mt-8 uppercase tracking-[0.4em] text-[var(--gold)]">New Arrivals</div>
              <h2 className="font-serif-luxury mt-3 text-4xl sm:text-5xl">
                Fresh from the <span className="text-gold-gradient">Atelier</span>.
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item, i) => (
                <JewelryCard key={item.id} item={item} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
