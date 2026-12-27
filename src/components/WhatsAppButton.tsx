"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CONTACT_WHATSAPP } from "@/lib/constants";
import Link from "next/link";

export default function WhatsAppButton() {
  const path = usePathname();
  // Stays out of the way of the first screen
  const [show, setShow] = useState(false);
  useEffect(() => {
    const look = () => setShow(window.scrollY > 500);
    look();
    window.addEventListener("scroll", look, { passive: true });
    return () => window.removeEventListener("scroll", look);
  }, []);
  // The editor and checkout keep their own buttons in this corner
  if (/^\/((preview|checkout|order)\/|admin|try)/.test(path) || !show) return null;

  const message = encodeURIComponent("Hi Wedora, I have a question about a wedding invitation.");
  
  const whatsappUrl = `https://wa.me/${CONTACT_WHATSAPP}?text=${message}`;

  return (
    <Link 
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="st-wa"
      data-up={/^\/templates\/./.test(path) || undefined}
      aria-label="Chat with us on WhatsApp"
    >
      {/* Custom WhatsApp Icon SVG for better accuracy than lucide-react */}
      <svg 
        viewBox="0 0 24 24" 
        width="28" 
        height="28" 
        stroke="currentColor" 
        strokeWidth="2" 
        fill="none" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className="w-8 h-8 fill-current"
      >
        <path d="M17.498 14.382c-.301-.15-1.767-.867-2.04-.966-.273-.101-.473-.15-.673.15-.197.295-.771.964-.944 1.162-.175.195-.349.21-.646.062-.301-.15-1.265-.464-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.523.146-.181.194-.301.297-.496.098-.202.049-.38-.029-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.195 2.105 3.195 5.1 4.485.714.3 1.27.48 1.704.629.714.227 1.365.195 1.88.121.574-.091 1.767-.721 2.016-1.426.255-.705.255-1.29.18-1.425-.074-.135-.27-.21-.57-.345m-5.446 7.443h-.016c-1.77 0-3.524-.48-5.055-1.38l-.36-.214-3.75.975 1.005-3.645-.239-.375a9.86 9.86 0 0 1-1.516-5.26c0-5.445 4.455-9.885 9.942-9.885 2.654 0 5.145 1.035 7.021 2.91 1.875 1.859 2.909 4.35 2.909 6.99-.004 5.444-4.46 9.885-9.935 9.885M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.101 11.893c0 2.096.549 4.14 1.595 5.945L0 24l6.335-1.65c1.74.95 3.719 1.445 5.71 1.445h.004c6.585 0 11.944-5.33 11.947-11.893 0-3.185-1.248-6.18-3.476-8.453"></path>
      </svg>
    </Link>
  );
}
