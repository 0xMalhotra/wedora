import localFont from "next/font/local";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { LaunchProvider, LaunchStrip } from "@/components/store/Launch";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getLaunch } from "@/lib/launch";
import FooterGate from "./FooterGate";
import "./store.css";

const anek = localFont({
  src: "../../fonts/anek-latin.woff2",
  weight: "100 800",
  variable: "--font-anek",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

// The launch places left are counted again every minute
export const revalidate = 60;

export default async function MainLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={`store ${anek.variable}`}>
      <LaunchProvider launch={await getLaunch()}>
        <FooterGate><LaunchStrip /></FooterGate>
        <Navbar />
        <main>{children}</main>
        <FooterGate><Footer /></FooterGate>
        <WhatsAppButton />
      </LaunchProvider>
    </div>
  );
}
