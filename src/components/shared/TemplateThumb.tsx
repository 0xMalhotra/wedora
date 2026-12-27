import Image from "next/image";
import LuminaHero from "@/templates/punya-framer/Hero";
import HeritageHero from "@/templates/framer-premium/Hero";
import { art } from "@/templates/shared/art";
import { Fonts } from "@/templates/shared/Scenery";
import { demoInvite } from "@/templates/demo";

/** The real opening screen of a design, for cards and product pages. */
export default function TemplateThumb({ slug, name, large = false }: { slug: string; name: string; large?: boolean }) {
  const { brideName, groomName } = demoInvite;
  if (slug === "punya-framer" || slug === "framer-premium") {
    const Hero = slug === "punya-framer" ? LuminaHero : HeritageHero;
    return (
      <div className={`inv-poster ${slug === "punya-framer" ? "lum" : "her"}`} role="img" aria-label={`${name} preview`}>
        <Hero brideName={brideName} groomName={groomName} />
      </div>
    );
  }
  if (slug === "royal-udaivilas") {
    return (
      <div className="inv-poster" role="img" aria-label={`${name} preview`}>
        <Fonts />
        <div className="uda-poster" style={{ backgroundImage: `linear-gradient(#0A0E1A 12%, #0A0E1A66 60%, transparent), url(${art.nightPalace})` }}>
          <span>{groomName}</span>
          <small>✦</small>
          <span>{brideName}</span>
        </div>
      </div>
    );
  }
  return (
    <Image
      src={`/templates/${slug}/preview.jpg`}
      alt={`${name} preview`}
      fill
      sizes={large ? "(max-width: 1024px) 100vw, 448px" : "(max-width: 700px) 50vw, 380px"}
      className="object-cover object-top"
      priority={large}
    />
  );
}
