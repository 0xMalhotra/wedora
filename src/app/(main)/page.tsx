import Link from "next/link";
import TemplateThumb from "@/components/shared/TemplateThumb";
import DesignCard, { forCard } from "@/components/store/DesignCard";
import { Price } from "@/components/store/Launch";
import NameTry from "@/components/store/NameTry";
import { Arrives, Facts, PriceBox, Questions, Steps } from "@/components/store/sections";
import { PLAYABLE } from "@/lib/playable";
import { getActiveTemplates } from "@/templates/registry";

const MORE = ["midnight-palace", "blush-garden", "crimson-silk", "golden-glamour", "ocean-breeze", "emerald-forest", "neon-nights", "vintage-bloom"];

export default function HomePage() {
  const all = getActiveTemplates();
  const find = (slug: string) => all.find((t) => t.slug === slug)!;
  return (
    <>
      <NameTry
        picks={PLAYABLE.map(({ slug }) => ({ slug, name: find(slug).name }))}
        title="Wedding invitations your guests can play with"
        sub="Push a swing, honk a truck, ring a temple bell. Every function, date and direction in one WhatsApp link."
      />
      <Facts />

      <section className="st-sec">
        <div className="st-wrap">
          <h2>Three they&apos;ll pass around the family</h2>
          <p className="st-lead">Guests tap, pull and scroll their way through your wedding.</p>
          <div className="st-three">
            {PLAYABLE.map(({ slug, play }) => (
              <article key={slug} className="st-play">
                <div className="st-thumb"><TemplateThumb slug={slug} name={find(slug).name} large /></div>
                <div className="body">
                  <h3>{find(slug).name}</h3>
                  <p>{play}</p>
                  <Price price={find(slug).price} />
                  <Link href={`/templates/${slug}`} className="st-btn yellow">See {find(slug).name}</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Arrives />
      <Steps />

      <section className="st-sec" style={{ paddingTop: 0 }}>
        <div className="st-wrap">
          <h2>More designs</h2>
          <div className="st-grid">{MORE.map((slug) => <DesignCard key={slug} design={forCard(find(slug))} />)}</div>
          <Link href="/templates" className="st-btn line mt-9">See all {all.length} designs</Link>
        </div>
      </section>

      <PriceBox />
      <Questions />
    </>
  );
}
