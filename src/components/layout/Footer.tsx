import Link from "next/link";
import { APP_NAME, CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-warm-white/70">
      {/* Gold separator line */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center">
                <span className="text-charcoal font-heading text-sm font-bold">P</span>
              </div>
              <span className="font-heading text-xl font-semibold text-warm-white tracking-wide">
                {APP_NAME}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-warm-white/50">
              Beautiful digital wedding invitations crafted with elegance for modern couples.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-warm-white text-sm tracking-widest uppercase mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/templates", label: "Browse Designs" },
                { href: "/#how-it-works", label: "How It Works" },
                { href: "/#faq", label: "FAQ" },
                { href: "/#contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Designs */}
          <div>
            <h4 className="font-heading text-warm-white text-sm tracking-widest uppercase mb-4">
              Our Designs
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/templates/royal-udaivilas", label: "Royal Udaivilas" },
                { href: "/templates/floral-luxury", label: "Floral Elegance" },
                { href: "/templates/modern-minimal", label: "Modern Minimal" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-heading text-warm-white text-sm tracking-widest uppercase mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/legal/terms", label: "Terms & Conditions" },
                { href: "/legal/privacy", label: "Privacy Policy" },
                { href: "/legal/refunds", label: "Refund Policy" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-warm-white text-sm tracking-widest uppercase mb-4">
              Get in Touch
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-sm hover:text-gold transition-colors duration-300"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}
                  className="text-sm hover:text-gold transition-colors duration-300"
                >
                  {CONTACT_PHONE}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-warm-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-warm-white/40 flex items-center gap-2">
            <span>© {new Date().getFullYear()} {APP_NAME}. All rights reserved.</span>
            <span className="opacity-30">|</span>
            <Link href="/login" className="hover:text-gold transition-colors duration-300">
              Admin Login
            </Link>
          </p>
          <div className="flex items-center gap-1 text-xs text-warm-white/40">
            <span>Crafted with</span>
            <span className="text-gold">♥</span>
            <span>for your special day</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
