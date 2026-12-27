/** The three designs guests can play with, and what they do in each. */
export const PLAYABLE = [
  { slug: "radha-krishna", play: "Push the swing, open a painted window for each function, row the boat to your venue." },
  { slug: "shaadi-highway", play: "Press the horn, then scroll to drive the truck from the haldi to the reception." },
  { slug: "saat-phere", play: "Ring the bell to open the temple, then walk the seven pheras around the fire." },
];

const ORDER = [...PLAYABLE.map((p) => p.slug), "royal-udaivilas", "royal-mandala", "punya-framer", "framer-premium"];
/** Where a design stands in the shop. New ones go last until they are given a place here. */
export const place = (slug: string) => (ORDER.includes(slug) ? ORDER.indexOf(slug) : ORDER.length);

/** Picture for links shared on WhatsApp. These three draw their cover from artwork on Framer, so they have no file yet. */
export const posterOf = (slug: string) => (["punya-framer", "framer-premium", "royal-udaivilas"].includes(slug) ? [] : [`/templates/${slug}/preview.jpg`]);
