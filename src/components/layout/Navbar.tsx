"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import Logo from "@/components/store/Logo";
import { createClient } from "@/lib/supabase/client";
import { track } from "@/lib/track";

const LINKS = [["/templates", "Designs"], ["/#how", "How it works"], ["/pricing", "Price"], ["/contact", "Help"]] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [supabase] = useState(createClient);
  const router = useRouter();
  const path = usePathname();

  useEffect(() => {
    track("visit");
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => setSignedIn(Boolean(session)));
    return () => subscription.unsubscribe();
  }, [supabase]);

  const signOut = async () => {
    setOpen(false);
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };
  const close = () => setOpen(false);
  const account = signedIn ? (
    <>
      <Link href="/dashboard" onClick={close} aria-current={path === "/dashboard" ? "page" : undefined}>My orders</Link>
      <button type="button" onClick={signOut}>Sign out</button>
    </>
  ) : <Link href="/login" onClick={close}>Sign in</Link>;

  return (
    <header className="st-head">
      <div className="st-wrap">
        <Logo />
        <nav className="st-nav" aria-label="Main">
          {LINKS.map(([href, label]) => <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>{label}</Link>)}
          {account}
        </nav>
        <button type="button" className="st-burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>
      {open && (
        <nav className="st-sheet" aria-label="Main">
          {LINKS.map(([href, label]) => <Link key={href} href={href} onClick={close}>{label}</Link>)}
          {account}
        </nav>
      )}
    </header>
  );
}
