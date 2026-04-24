import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/sections/About";
import { Footer } from "@/components/layout/Footer";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About — Zevar Gold & Diamonds | Sohail Jewellers, Hyderabad" },
      {
        name: "description",
        content:
          "The story of Zevar by Sohail Jewellers — three generations of master karigars hand-crafting 22K gold and diamond heirlooms in Hyderabad.",
      },
      { property: "og:title", content: "About Zevar — A Legacy in Gold" },
      {
        property: "og:description",
        content:
          "Three generations. One obsession with craft. Discover the heritage behind Zevar Gold & Diamonds, Hyderabad.",
      },
    ],
  }),
});

function AboutPage() {
  return (
    <main className="relative">
      <About />
      <Footer />
    </main>
  );
}
