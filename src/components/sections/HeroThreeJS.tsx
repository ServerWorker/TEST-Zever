import { Suspense, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Environment, ContactShadows, OrbitControls, Center } from "@react-three/drei";
import * as THREE from "three";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader";
import { MTLLoader } from "three/examples/jsm/loaders/MTLLoader";
import { WHATSAPP_URL } from "@/components/WhatsAppFab";

import ringObj from "@/assets/Ring.obj?url";
import ringMtl from "@/assets/Ring.mtl?url";

function RingModel() {
  const meshRef = useRef<THREE.Group>(null);
  const materials = useLoader(MTLLoader, ringMtl);
  const obj = useLoader(OBJLoader, ringObj, (loader) => {
    materials.preload();
    loader.setMaterials(materials);
  });

  obj.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      const name = child.name.toLowerCase();
      if (name.includes("diamond") || name.includes("stone") || name.includes("gem")) {
        child.material = new THREE.MeshPhysicalMaterial({
          color: 0xffffff,
          transmission: 1.0,
          ior: 2.4,
          thickness: 0.5,
          roughness: 0,
          metalness: 0,
          clearcoat: 1,
          envMapIntensity: 2.5,
        });
      } else {
        child.material = new THREE.MeshStandardMaterial({
          color: new THREE.Color("#D4AF37"),
          metalness: 1.0,
          roughness: 0.1,
          envMapIntensity: 2,
        });
      }
    }
  });

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.y = t * 0.4;
    meshRef.current.position.y = Math.sin(t * 0.8) * 0.1;
  });

  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  const responsiveScale = isMobile ? 0.6 : 1.1;

  return (
    <Center>
      <primitive object={obj} ref={meshRef} scale={responsiveScale} />
    </Center>
  );
}

export function HeroThreeJS() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-obsidian)" }} />
      <div className="absolute inset-0 -z-10 opacity-25">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-[var(--gold)] blur-[160px]" />
        <div className="absolute right-1/4 bottom-1/4 h-80 w-80 rounded-full bg-[var(--accent)] blur-[140px]" />
      </div>

      <div className="container mx-auto grid grid-cols-1 items-center gap-10 px-6 py-24 lg:grid-cols-2">
        {/* Left — text */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.2 }}
          className="z-10 space-y-8 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-[var(--gold)]/30 bg-[var(--gold)]/5 px-4 py-1.5 text-xs uppercase tracking-[0.35em] text-[var(--gold)]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--gold)]" />
            Hyderabad · Est. Heritage
          </div>

          <div>
            <h1 className="font-playfair text-6xl font-bold leading-[0.92] sm:text-7xl lg:text-8xl">
              <span className="block shimmer-gold">ZEVAR</span>
              <span className="block text-foreground/88 mt-1">Gold &amp; Diamonds</span>
            </h1>
            <p className="font-script mt-4 text-3xl text-[var(--gold)]">Reflect your Heritage</p>
          </div>

          <p className="max-w-lg text-base leading-relaxed text-muted-foreground lg:mx-0 mx-auto">
            Hand-crafted heirlooms from Hyderabad. Where three generations of heritage
            meets the precision of modern luxury.
          </p>

          <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
            <Link
              to="/collection"
              className="hero-cta-glass group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-[var(--gold)] transition-all"
            >
              Explore Collection <span>→</span>
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-[var(--obsidian)] shadow-gold transition hover:shadow-gold-lg"
            >
              WhatsApp Inquiry
            </a>
          </div>
        </motion.div>

        {/* Right — R3F Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, delay: 0.3 }}
          className="relative h-[450px] sm:h-[650px] w-full flex items-center justify-center"
        >
          <Canvas camera={{ position: [0, 0, 7], fov: 35 }} dpr={[1, 2]}>
            <Suspense fallback={null}>
              {/* Strategic Lighting for Sparkle */}
              <ambientLight intensity={0.4} />
              <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={3} castShadow />
              <pointLight position={[-10, 5, 5]} intensity={2} color="#fff" />
              <pointLight position={[0, 0, 5]} intensity={1.5} color="#ffd700" /> {/* Front sparkle light */}
              
              <RingModel />
              
              <Environment preset="city" />
              <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={15} blur={2.5} far={2} />
              <OrbitControls enableZoom={false} makeDefault />
            </Suspense>
          </Canvas>
          <div className="pointer-events-none absolute inset-0 rounded-full bg-[var(--gold)]/5 blur-3xl -z-10" />
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
        <div className="text-[10px] uppercase tracking-[0.5em] text-[var(--gold)]/60">Scroll</div>
        <div className="mx-auto mt-2 h-10 w-[1px] bg-gradient-to-b from-[var(--gold)] to-transparent" />
      </div>
    </section>
  );
}
