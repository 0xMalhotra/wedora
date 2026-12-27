"use client";

import { createContext, useContext } from "react";
import type { Launch } from "@/lib/launch";
import { priceNow } from "@/lib/price";
import { formatPrice } from "@/lib/utils";

const Context = createContext<Launch>({ price: 0, left: 0 });
export const LaunchProvider = ({ launch, children }: { launch: Launch; children: React.ReactNode }) => <Context.Provider value={launch}>{children}</Context.Provider>;
export const useLaunch = () => useContext(Context);

export function LaunchStrip() {
  const { price, left } = useLaunch();
  if (!left) return null;
  return <p className="st-strip">Launch price: any design for {formatPrice(price)}. {left === 1 ? "1 place" : `${left} places`} left.</p>;
}

export function Price({ price, big, once }: { price: number; big?: boolean; once?: boolean }) {
  const now = priceNow(price, useLaunch());
  return (
    <div className={`st-price${big ? " big" : ""}`}>
      {formatPrice(now)}
      {now < price ? <small>launch price, then {formatPrice(price)}</small> : once && <small>one payment</small>}
    </div>
  );
}
