import type { Metadata } from "next";
import Pricing from "@/components/landing/Pricing";
import FAQ from "@/components/landing/FAQ";

export const metadata: Metadata = { title: "Pricing", description: "What a Wedora digital wedding invitation costs and what is included." };

export default function PricingPage() {
  return (
    <>
      <Pricing />
      <FAQ />
    </>
  );
}
