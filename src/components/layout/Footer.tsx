import Link from "next/link";
import Logo from "@/components/store/Logo";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_WHATSAPP } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="st-foot">
      <div className="st-wrap">
        <div className="cols">
          <div>
            <Logo />
            <p className="mt-4 max-w-[34ch]">Wedding invitations for Indian families, shared as one link on WhatsApp.</p>
          </div>
          <div>
            <h2>Shop</h2>
            <Link href="/templates">All designs</Link>
            <Link href="/templates?collection=hindu">Hindu weddings</Link>
            <Link href="/pricing">Price</Link>
          </div>
          <div>
            <h2>Help</h2>
            <a href={`https://wa.me/${CONTACT_WHATSAPP}`} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
            <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}>{CONTACT_PHONE}</a>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            <Link href="/dashboard">My orders</Link>
          </div>
          <div>
            <h2>Company</h2>
            <Link href="/about">About Wedora</Link>
            <Link href="/legal/refunds">Refunds</Link>
            <Link href="/legal/terms">Terms</Link>
            <Link href="/legal/privacy">Privacy</Link>
          </div>
        </div>
        <p className="last">© {new Date().getFullYear()} Wedora. Payments by UPI, card and net banking through Razorpay.</p>
      </div>
    </footer>
  );
}
