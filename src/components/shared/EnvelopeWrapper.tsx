"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

interface EnvelopeWrapperProps {
  children: React.ReactNode;
  slug: string;
}

export default function EnvelopeWrapper({ children, slug }: EnvelopeWrapperProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Framer templates handle their own entry/scroll
  if (slug === "punya-framer" || slug === "framer-premium") {
    return <>{children}</>;
  }

  // Prevent scrolling while envelope is closed
  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "hidden";
      // To handle iOS Safari bounce
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
    } else {
      document.body.style.overflow = "auto";
      document.body.style.position = "static";
    }
    return () => {
      document.body.style.overflow = "auto";
      document.body.style.position = "static";
    };
  }, [isOpen]);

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
            <div className="absolute inset-x-0 bottom-0 h-[80%] md:h-[90%] bg-[#E5DFD3] pointer-events-auto flex items-center justify-center shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
              {/* Texture */}
              <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] mix-blend-multiply" />
            </div>

            {/* Left/Right Flaps */}
            <div className="absolute inset-x-0 bottom-0 h-[80%] md:h-[90%] pointer-events-none z-0 overflow-hidden">
               <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="w-full h-full text-[#DCD4C5]"
              >
                <polygon points="0,0 0,100 50,50" fill="currentColor" />
                <polygon points="100,0 100,100 50,50" fill="currentColor" />
              </svg>
            </div>

            {/* Bottom Flap */}
             <div className="absolute inset-x-0 bottom-0 h-[80%] md:h-[90%] pointer-events-none z-10 overflow-hidden">
               <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="w-full h-full text-[#E5DFD3]"
                style={{ filter: "drop-shadow(0px -5px 15px rgba(0,0,0,0.05))" }}
              >
                <polygon points="0,100 100,100 50,30" fill="currentColor" />
              </svg>
            </div>

            {/* Top Flap */}
            <motion.div
              className="absolute top-[20%] md:top-[10%] left-0 w-full h-[50%] origin-top z-20 pointer-events-none"
              initial={{ rotateX: 0 }}
              exit={{ rotateX: 180, opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
              style={{ perspective: 1200 }}
            >
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="w-full h-full text-[#DCD4C5]"
                style={{ filter: "drop-shadow(0px 10px 20px rgba(0,0,0,0.2))" }}
              >
                <polygon points="0,0 100,0 50,100" fill="currentColor" />
              </svg>
            </motion.div>

            {/* Wax Seal Button */}
            <motion.button
              className="absolute top-[calc(20%+25%)] md:top-[calc(10%+25%)] -translate-y-1/2 z-30 pointer-events-auto flex items-center justify-center w-24 h-24 rounded-full border-[3px] border-[#5a0000] text-[#ffd700] hover:brightness-110 transition-all cursor-pointer"
              initial={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              exit={{ scale: 1.5, opacity: 0, filter: "blur(10px)", transition: { duration: 0.5 } }}
              onClick={() => setIsOpen(true)}
              style={{
                boxShadow: "inset 0 0 15px rgba(0,0,0,0.6), 0 8px 20px rgba(0,0,0,0.4)",
                background: "radial-gradient(circle at 35% 35%, #a50000, #7a0000 40%, #4a0000)"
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
