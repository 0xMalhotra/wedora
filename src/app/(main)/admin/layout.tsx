"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, Palette, LogOut } from "lucide-react";

const adminLinks = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/orders", label: "Orders", icon: Package },
  { href: "/admin/templates", label: "Templates", icon: Palette },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-cream/20 flex">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 bg-charcoal flex-col">
        <div className="p-6 border-b border-white/10">
          <Link href="/admin" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center">
              <span className="text-charcoal font-heading text-sm font-bold">P</span>
            </div>
            <span className="font-heading text-lg text-warm-white tracking-wide">Admin Panel</span>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {adminLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors ${
                  isActive
                    ? "bg-gold/15 text-gold"
                    : "text-warm-white/50 hover:text-warm-white/80 hover:bg-white/5"
                }`}
              >
                <link.icon className="w-4 h-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <Link href="/" className="flex items-center gap-3 px-4 py-3 text-warm-white/40 hover:text-warm-white/60 text-sm transition-colors">
            <LogOut className="w-4 h-4" />
            Back to Site
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto">
        {/* Mobile header */}
        <div className="md:hidden bg-charcoal p-4 flex items-center justify-between">
          <span className="font-heading text-warm-white">Admin Panel</span>
          <div className="flex gap-2">
            {adminLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`p-2 rounded-lg ${pathname === link.href ? "bg-gold/15 text-gold" : "text-warm-white/50"}`}
              >
                <link.icon className="w-4 h-4" />
              </Link>
            ))}
          </div>
        </div>

        {children}
      </div>
    </div>
  );
}
