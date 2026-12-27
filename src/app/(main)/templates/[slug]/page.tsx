import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Maximize2 } from "lucide-react";
import DesignCard, { forCard } from "@/components/store/DesignCard";
import { Price } from "@/components/store/Launch";
import LivePhone from "@/components/store/LivePhone";
import { Questions } from "@/components/store/sections";
import { place, posterOf } from "@/lib/playable";
import { getActiveTemplates, getAllTemplateSlugs, getTemplateBySlug } from "@/templates/registry";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => getAllTemplateSlugs().map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const design = getTemplateBySlug((await params).slug);
  if (!design) return {};
  return { title: `${design.name} wedding invitation`, description: design.description, openGraph: { title: `${design.name} wedding invitation`, description: design.description, images: posterOf(design.slug) } };
}

export default async function DesignPage({ params }: Props) {
  const design = getTemplateBySlug((await params).slug);
  if (!design?.isActive) notFound();
  const others = getActiveTemplates().sort((a, b) => place(a.slug) - place(b.slug)).filter((t) => t.slug !== design.slug);
  const alike = [...others.filter((t) => t.categories.some((c) => design.categories.includes(c))), ...others].filter((t, i, all) => all.indexOf(t) === i).slice(0, 4);

  return (
    <>
      <div className="st-wrap">
        <nav className="st-crumbs" aria-label="You are here"><Link href="/templates">All designs</Link> / {design.name}</nav>
        <div className="st-product">
          <div className="show"><LivePhone slug={design.slug} name={design.name} eager /></div>
          <div>
            <h1>{design.name}</h1>
            <p className="st-lead" style={{ marginBottom: 20 }}>{design.description}</p>
            <Price price={design.price} big once />
            <div className="buy">
              <Link href={`/preview/${design.slug}`} className="st-btn wide">Make it with your names <ArrowRight size={20} aria-hidden /></Link>
              <a href={`/render/${design.slug}`} target="_blank" rel="noopener noreferrer" className="st-btn line wide"><Maximize2 size={18} aria-hidden /> Open the sample full screen</a>
            </div>
            <p className="mt-3 text-center text-muted-foreground">Free to try. You pay only when you like it.</p>
            <hr />
            <h2>In this design</h2>
            <ul className="st-list">{design.features.map((f) => <li key={f}><Check aria-hidden />{f}</li>)}</ul>
            <hr />
            <h2>With every design</h2>
            <ul className="st-list">
              {["Up to 10 functions, each with its own date, time and venue", "Directions in Google Maps and RSVP on WhatsApp", "A link with your names, online the moment you pay", "Changes any time after paying, free"].map((f) => <li key={f}><Check aria-hidden />{f}</li>)}
            </ul>
          </div>
        </div>
      </div>
      <section className="st-sec" style={{ paddingTop: 0 }}>
        <div className="st-wrap">
          <h2>You might also like</h2>
          <div className="st-grid">{alike.map((t) => <DesignCard key={t.slug} design={forCard(t)} />)}</div>
        </div>
      </section>
      <Questions />
      <div className="st-stick"><Price price={design.price} /><Link href={`/preview/${design.slug}`} className="st-btn">Make yours</Link></div>
    </>
  );
}
