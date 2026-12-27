import type { Metadata } from "next";
import NameTry from "@/components/store/NameTry";
import { Questions, Steps } from "@/components/store/sections";
import { PLAYABLE } from "@/lib/playable";
import { getTemplateBySlug } from "@/templates/registry";

export const metadata: Metadata = { title: "See your invitation free", description: "Type two names and see your own wedding invitation in seconds. Free to try." };

/** Where Instagram visitors land. /try?design=shaadi-highway opens on that design. */
export default function TryPage() {
  return (
    <>
      <NameTry solo picks={PLAYABLE.map(({ slug }) => ({ slug, name: getTemplateBySlug(slug)!.name }))} title="Type your names. See your invitation." sub="It is the real thing, not a sample picture. Tap the phone and play with it." />
      <Steps />
      <Questions />
    </>
  );
}
