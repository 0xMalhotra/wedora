import type { Metadata } from "next";
import { PriceBox, Questions } from "@/components/store/sections";

export const metadata: Metadata = { title: "Price", description: "What a Wedora wedding invitation costs and what is included." };

export default function PricingPage() {
  return (
    <>
      <PriceBox />
      <Questions />
    </>
  );
}
