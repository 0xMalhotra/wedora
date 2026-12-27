"use client";

import { formatPrice } from "@/lib/utils";
import { useLaunch } from "./Launch";

export function StartingPrice({ lowest, highest }: { lowest: number; highest: number }) {
  const { price, left } = useLaunch();
  return left > 0 ? (
    <>
      <div className="st-price big">{formatPrice(price)}</div>
      <p className="mt-2 text-muted-foreground">Any design, for our first buyers. {left === 1 ? "1 place" : `${left} places`} left. After that, designs are {formatPrice(lowest)} to {formatPrice(highest)}.</p>
    </>
  ) : (
    <>
      <div className="st-price big">{formatPrice(lowest)} <small>to {formatPrice(highest)}</small></div>
      <p className="mt-2 text-muted-foreground">Depending on the design.</p>
    </>
  );
}
