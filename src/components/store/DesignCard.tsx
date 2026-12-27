import Link from "next/link";
import TemplateThumb from "@/components/shared/TemplateThumb";
import type { TemplateRegistryEntry } from "@/templates/types";
import { Price } from "./Launch";

export type CardDesign = Pick<TemplateRegistryEntry, "slug" | "name" | "shortDescription" | "price" | "isNew" | "categories">;

/** Only what a card needs, so server pages can hand it to the browser. */
export const forCard = ({ slug, name, shortDescription, price, isNew, categories }: TemplateRegistryEntry): CardDesign => ({ slug, name, shortDescription, price, isNew, categories });

export default function DesignCard({ design }: { design: CardDesign }) {
  return (
    <Link href={`/templates/${design.slug}`} className="st-card">
      <div className="st-thumb">
        {design.isNew && <span className="tag">New</span>}
        <TemplateThumb slug={design.slug} name={design.name} />
      </div>
      <h3>{design.name}</h3>
      <p>{design.shortDescription}</p>
      <Price price={design.price} />
    </Link>
  );
}
