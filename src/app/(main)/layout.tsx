import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FooterGate from "./FooterGate";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
      <main className="pt-16 md:pt-20">{children}</main>
      <FooterGate>
        <Footer />
      </FooterGate>
      <WhatsAppButton />
    </>
  );
}
