"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { APP_NAME } from "@/lib/constants";
import LogoIcon from "@/components/shared/LogoIcon";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/templates", label: "Browse Designs" },
  { href: "/dashboard", label: "My Orders" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-warm-white/80 backdrop-blur-xl border-b border-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <LogoIcon className="w-10 h-10" />
            <span className="font-heading text-2xl font-semibold text-[#5c687d] tracking-wide" style={{ fontFamily: "'Dancing Script', 'Great Vibes', 'Cormorant', cursive" }}>
              {APP_NAME}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-warm-gray hover:text-charcoal transition-colors duration-300 text-sm font-medium tracking-wide"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/templates"
              className="btn-gold px-6 py-2.5 rounded-full text-xs font-semibold tracking-widest uppercase"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-charcoal hover:text-gold transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-warm-white/95 backdrop-blur-xl border-b border-gold/10 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-charcoal hover:text-gold transition-colors text-lg font-heading tracking-wide"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/templates"
                onClick={() => setIsOpen(false)}
                className="block btn-gold px-6 py-3 rounded-full text-xs font-semibold tracking-widest uppercase text-center mt-4"
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
