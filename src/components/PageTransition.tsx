import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import logo from "@/assets/zevar-logo.png";

const EASE = [0.65, 0, 0.35, 1] as const;

/**
 * Altroux-style preloader transition:
 *  - Solid black overlay fades in
 *  - Centered logo + name fade up
 *  - Animated gold underline seam draws from center outward
 *  - Whole overlay fades out, revealing the next page
 * No slide-wipe — exactly the centered logo glow style of altrouxstudio.com.
 */
export function RouteTransition({ children }: { children: ReactNode }) {
  const location = useLocation();
  const [overlayKey, setOverlayKey] = useState(0);
  const [showOverlay, setShowOverlay] = useState(false);
  const [displayChildren, setDisplayChildren] = useState<ReactNode>(children);

  useEffect(() => {
    // 1. Trigger transition
    setShowOverlay(true);
    setOverlayKey((k) => k + 1);

    // 2. Wait for overlay to be fully opaque (0.3s duration)
    // before swapping the content underneath
    const swapTimer = setTimeout(() => {
      setDisplayChildren(children);
    }, 350);

    // 3. Keep overlay visible for the full intended duration
    const hideTimer = setTimeout(() => {
      setShowOverlay(false);
    }, 1000);

    return () => {
      clearTimeout(swapTimer);
      clearTimeout(hideTimer);
    };
  }, [location.pathname, children]);

  return (
    <>
      <div key={location.pathname}>{displayChildren}</div>
      <AnimatePresence mode="wait">
        {showOverlay && (
          <motion.div
            key={overlayKey}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-0 z-[10000] flex items-center justify-center bg-[#050505]"
          >
            {/* Soft radial gold halo behind logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="pointer-events-none absolute h-[420px] w-[420px] rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(245,191,3,0.22) 0%, rgba(245,191,3,0.06) 35%, rgba(0,0,0,0) 70%)",
                filter: "blur(20px)",
              }}
            />

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
              className="relative flex flex-col items-center gap-3"
            >
              <img
                src={logo}
                alt="Zevar"
                className="h-16 w-16 rounded-full object-cover"
                style={{ boxShadow: "0 0 28px rgba(245,191,3,0.35)" }}
              />
              <div className="font-serif-luxury text-2xl font-semibold tracking-[0.5em] text-white sm:text-3xl">
                ZEVAR<span className="text-[var(--gold)]">.</span>
              </div>
              {/* Animated underline seam — draws from center outward */}
              <motion.div
                initial={{ scaleX: 0, opacity: 0.6 }}
                animate={{ scaleX: 1, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
                className="mt-1 h-[1px] w-44 origin-center"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, #F5BF03 50%, transparent 100%)",
                  boxShadow: "0 0 8px rgba(245,191,3,0.6)",
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}