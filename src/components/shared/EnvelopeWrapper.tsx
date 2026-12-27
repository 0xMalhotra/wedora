"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

interface EnvelopeWrapperProps {
  children: React.ReactNode;
  slug: string;
  /** The editor skips the envelope, so changes are visible while typing. */
  startOpen?: boolean;
}

export default function EnvelopeWrapper({ children, slug, startOpen = false }: EnvelopeWrapperProps) {
  const [tapped, setTapped] = useState(false);
  const isOpen = tapped || startOpen;

  const getTheme = (slug: string) => {
    const themes: Record<string, { bg: string, flap: string, bottomFlap: string, wax: string, waxBorder: string, waxText: string, textureOpacity: number }> = {
      "royal-udaivilas": { bg: "#E5DFD3", flap: "#DCD4C5", bottomFlap: "#E5DFD3", wax: "radial-gradient(circle at 35% 35%, #a50000, #7a0000 40%, #4a0000)", waxBorder: "#5a0000", waxText: "#ffd700", textureOpacity: 0.2 },
      "floral-luxury": { bg: "#FDF5F6", flap: "#F8EBEF", bottomFlap: "#FDF5F6", wax: "radial-gradient(circle at 35% 35%, #e6a8d7, #c77baf 40%, #a34e85)", waxBorder: "#8a3c6d", waxText: "#ffffff", textureOpacity: 0.1 },
      "modern-minimal": { bg: "#1a1a1a", flap: "#2a2a2a", bottomFlap: "#1a1a1a", wax: "radial-gradient(circle at 35% 35%, #f0f0f0, #cccccc 40%, #aaaaaa)", waxBorder: "#888888", waxText: "#111111", textureOpacity: 0.05 },
      "royal-mandala": { bg: "#361c24", flap: "#4a2632", bottomFlap: "#361c24", wax: "radial-gradient(circle at 35% 35%, #ffd700, #daa520 40%, #b8860b)", waxBorder: "#8b6508", waxText: "#5a0000", textureOpacity: 0.3 },
      "blush-garden": { bg: "#ffe4e1", flap: "#ffcbd1", bottomFlap: "#ffe4e1", wax: "radial-gradient(circle at 35% 35%, #ffb6c1, #ff69b4 40%, #db7093)", waxBorder: "#c71585", waxText: "#ffffff", textureOpacity: 0.1 },
      "midnight-palace": { bg: "#0f172a", flap: "#1e293b", bottomFlap: "#0f172a", wax: "radial-gradient(circle at 35% 35%, #ffd700, #daa520 40%, #b8860b)", waxBorder: "#8b6508", waxText: "#000000", textureOpacity: 0.1 },
      "emerald-forest": { bg: "#064e3b", flap: "#065f46", bottomFlap: "#064e3b", wax: "radial-gradient(circle at 35% 35%, #d4af37, #aa8a29 40%, #856a1b)", waxBorder: "#5e4b10", waxText: "#ffffff", textureOpacity: 0.2 },
      "ocean-breeze": { bg: "#e0f2fe", flap: "#bae6fd", bottomFlap: "#e0f2fe", wax: "radial-gradient(circle at 35% 35%, #38bdf8, #0284c7 40%, #0369a1)", waxBorder: "#075985", waxText: "#ffffff", textureOpacity: 0.1 },
      "desert-terracotta": { bg: "#ffedd5", flap: "#fed7aa", bottomFlap: "#ffedd5", wax: "radial-gradient(circle at 35% 35%, #f97316, #c2410c 40%, #9a3412)", waxBorder: "#7c2d12", waxText: "#ffffff", textureOpacity: 0.3 },
    };

    const wax = (light: string, mid: string, dark: string) => `radial-gradient(circle at 35% 35%, ${light}, ${mid} 40%, ${dark})`;
    const gold = { wax: wax("#ffd700", "#daa520", "#b8860b"), waxBorder: "#8b6508" };
    Object.assign(themes, {
      "crimson-silk": { bg: "#6e0813", flap: "#7f0f1c", bottomFlap: "#6e0813", ...gold, waxText: "#4a0208", textureOpacity: 0.2 },
      "golden-glamour": { bg: "#121213", flap: "#1c1b1a", bottomFlap: "#121213", ...gold, waxText: "#121213", textureOpacity: 0.1 },
      "vintage-bloom": { bg: "#e9d6b0", flap: "#dfc99c", bottomFlap: "#e9d6b0", wax: wax("#a3683a", "#7a4722", "#573015"), waxBorder: "#4a2811", waxText: "#fbeed3", textureOpacity: 0.4 },
      "lavender-haze": { bg: "#ece3f6", flap: "#dfd1ef", bottomFlap: "#ece3f6", wax: wax("#a27fca", "#7a53a6", "#5a3685"), waxBorder: "#4e2e75", waxText: "#ffffff", textureOpacity: 0.1 },
      "neon-nights": { bg: "#100823", flap: "#1b0e38", bottomFlap: "#100823", wax: wax("#ff8fe6", "#ff4fd2", "#b81f96"), waxBorder: "#5df0f5", waxText: "#16031a", textureOpacity: 0 },
      "rustic-charm": { bg: "#c9a87c", flap: "#ba9768", bottomFlap: "#c9a87c", wax: wax("#a3683a", "#6b4023", "#472812"), waxBorder: "#3a200e", waxText: "#fff3d2", textureOpacity: 0.4 },
      "winter-wonderland": { bg: "#dce9f3", flap: "#c8dbea", bottomFlap: "#dce9f3", wax: wax("#7fa9cc", "#33658f", "#1f4568"), waxBorder: "#173854", waxText: "#ffffff", textureOpacity: 0.1 },
    });

    return themes[slug] || { bg: "#E5DFD3", flap: "#DCD4C5", bottomFlap: "#E5DFD3", wax: "radial-gradient(circle at 35% 35%, #a50000, #7a0000 40%, #4a0000)", waxBorder: "#5a0000", waxText: "#ffd700", textureOpacity: 0.2 };
  };

  const theme = getTheme(slug);

  // Lumina and Heritage open straight onto their own full-screen scene
  const noEnvelope = ["punya-framer", "framer-premium", "shaadi-highway", "saat-phere", "radha-krishna"].includes(slug);

  // Prevent scrolling while envelope is closed
  useEffect(() => {
    if (!isOpen && !noEnvelope) {
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
    } else {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
    };
  }, [isOpen, noEnvelope]);

  if (noEnvelope) return <>{children}</>;

  return (
    <>
      {/* Template Content */}
      <div className={!isOpen ? "h-screen overflow-hidden opacity-0 pointer-events-none" : "opacity-100 transition-opacity duration-1000 delay-500"}>
        {children}
      </div>

      {/* Envelope Overlay */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center pointer-events-none bg-[#111]"
            initial={{ y: 0 }}
            exit={{ y: "100%", transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.4 } }}
          >
            {/* Envelope Back/Body */}
            <div className="absolute inset-0 pointer-events-auto flex items-center justify-center shadow-[0_-20px_50px_rgba(0,0,0,0.5)]" style={{ backgroundColor: theme.bg }}>
              {/* Texture */}
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] mix-blend-multiply" style={{ opacity: theme.textureOpacity }} />
            </div>

            {/* Left/Right Flaps */}
            <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
               <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="w-full h-full"
                style={{ color: theme.flap }}
              >
                <polygon points="0,0 0,100 50,50" fill="currentColor" />
                <polygon points="100,0 100,100 50,50" fill="currentColor" />
              </svg>
            </div>

            {/* Bottom Flap */}
             <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
               <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="w-full h-full"
                style={{ color: theme.bottomFlap, filter: "drop-shadow(0px -5px 15px rgba(0,0,0,0.05))" }}
              >
                <polygon points="0,100 100,100 50,50" fill="currentColor" />
              </svg>
            </div>

            {/* Top Flap */}
            <motion.div
              className="absolute top-0 left-0 w-full h-[50%] origin-top z-20 pointer-events-none"
              initial={{ rotateX: 0 }}
              exit={{ rotateX: 180, opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
              style={{ perspective: 1200 }}
            >
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="w-full h-full"
                style={{ color: theme.flap, filter: "drop-shadow(0px 10px 20px rgba(0,0,0,0.2))" }}
              >
                <polygon points="0,0 100,0 50,100" fill="currentColor" />
              </svg>
            </motion.div>

            {/* Wax Seal Button */}
            <motion.button
              className="absolute top-[50%] -translate-y-1/2 z-30 pointer-events-auto flex items-center justify-center w-24 h-24 rounded-full border-[3px] hover:brightness-110 transition-all cursor-pointer"
              initial={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              exit={{ scale: 1.5, opacity: 0, filter: "blur(10px)", transition: { duration: 0.5 } }}
              onClick={() => setTapped(true)}
              style={{
                boxShadow: "inset 0 0 15px rgba(0,0,0,0.6), 0 8px 20px rgba(0,0,0,0.4)",
                background: theme.wax,
                borderColor: theme.waxBorder,
                color: theme.waxText
              }}
            >
              <div className="flex flex-col items-center justify-center gap-1 opacity-90 drop-shadow-md">
                <Heart className="w-5 h-5 fill-current" />
                <span className="text-[9px] font-serif uppercase tracking-[0.2em] font-bold text-center leading-tight mt-1">
                  Tap to<br/>Open
                </span>
              </div>
            </motion.button>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
