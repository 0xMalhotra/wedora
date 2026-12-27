import type { Launch } from "./launch";

/** What a design costs today. Safe to use in the browser: the server works it out again before charging. */
export const priceNow = (price: number, launch: Launch) => (launch.left > 0 ? Math.min(price, launch.price) : price);
