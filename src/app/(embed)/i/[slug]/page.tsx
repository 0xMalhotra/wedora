import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getTemplateBySlug } from "@/templates/registry";
import { Metadata } from "next";
import InviteExtras from "@/templates/shared/InviteExtras";
import EnvelopeWrapper from "@/components/shared/EnvelopeWrapper";
import GlobalAnimationsWrapper from "@/components/shared/animations/GlobalAnimationsWrapper";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const supabase = await createClient();

  const { data } = await supabase
    .from("wedding_details")
    .select("bride_name, groom_name")
    .eq("url_slug", slug)
    .single();

  if (data) {
    return {
      title: `${data.bride_name} & ${data.groom_name} - Wedding Invitation`,
      description: `You are invited to the wedding of ${data.bride_name} and ${data.groom_name}.`,
    };
  }

  return {
    title: "Wedding Invitation",
  };
}

export default async function InvitePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const supabase = await createClient();

  // Try fetching by url_slug
  let { data: details, error } = await supabase
    .from("wedding_details")
    .select(`
      *,
      orders!inner ( template_slug )
    `)
    .eq("url_slug", slug)
    .single();

  // Fallback to order id if url_slug not found
  if (error || !details) {
    const { data: fallbackDetails, error: fallbackError } = await supabase
      .from("wedding_details")
      .select(`
        *,
        orders!inner ( template_slug, id )
      `)
      .eq("orders.id", slug)
      .single();

    if (fallbackError || !fallbackDetails) {
      return notFound();
    }
    details = fallbackDetails;
  }

  // Get the template component
  const templateSlug = details.orders.template_slug;
  const registryEntry = getTemplateBySlug(templateSlug);

  if (!registryEntry) {
    return notFound();
  }

  const TemplateComponent = (await registryEntry.component()).default;

  let parsedEvents = [];
  try {
    if (details.events_json) {
      parsedEvents = JSON.parse(details.events_json);
    }
  } catch (e) {
    console.error("Failed to parse events JSON", e);
  }

  // Map database details to TemplateProps
  const props = {
    brideName: details.bride_name,
    groomName: details.groom_name,
    weddingDate: details.wedding_date,
    venue: details.venue_name,
    venueCity: details.venue_city,
    googleMapsLink: details.google_maps_link,
    events: parsedEvents,
    brideParentsNames: details.bride_parents_names || details.bride_parents,
    groomParentsNames: details.groom_parents_names || details.groom_parents,
    rsvpPhone: details.rsvp_phone,
    rsvpWhatsApp: details.rsvp_whatsapp,
    photos: [],
    bridePhoto: details.bride_photo_url,
    groomPhoto: details.groom_photo_url,
    music: details.music_url,
  };

  return (
    <EnvelopeWrapper slug={templateSlug}>
      <GlobalAnimationsWrapper slug={templateSlug}>
        <TemplateComponent {...props} />
        <InviteExtras slug={templateSlug} invite={props} />
      </GlobalAnimationsWrapper>
    </EnvelopeWrapper>
  );
}
