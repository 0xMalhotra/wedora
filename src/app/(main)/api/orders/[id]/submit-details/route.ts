import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params;
    const orderId = resolvedParams.id;
    const body = await req.json();
    
    const cookieStore = await cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll() {},
        },
      }
    );

    // 1. Verify the order belongs to the user and is awaiting details
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .select('id, user_id, order_status')
      .eq('id', orderId)
      .single();

    if (orderError || !order) {
      return NextResponse.json({ success: false, error: "Order not found" }, { status: 404 });
    }

    if (order.user_id !== session.user.id) {
      return NextResponse.json({ success: false, error: "Forbidden" }, { status: 403 });
    }

    // Note: We might want to allow re-submission if status is 'completed' (for edits)
    // but for now let's just proceed.

    const {
      brideName, groomName, weddingDate, venue, venueCity, googleMapsLink,
      brideParentsNames, groomParentsNames, rsvpPhone, rsvpWhatsapp, events,
      bridePhotoUrl, groomPhotoUrl, musicUrl
    } = body;

    // --- NEW: Generate Unique URL Slug ---
    const cleanStr = (str: string) => str ? str.split(' ')[0].toLowerCase().replace(/[^a-z0-9]/g, '') : '';
    const bName = cleanStr(brideName);
    const gName = cleanStr(groomName);
    let baseSlug = (bName && gName) ? `${bName}-weds-${gName}` : orderId.toLowerCase();
    
    let finalSlug = baseSlug;
    let counter = 1;
    let isUnique = false;

    // Check for uniqueness
    while (!isUnique) {
      const { data: existing } = await supabase
        .from('wedding_details')
        .select('id')
        .eq('url_slug', finalSlug)
        .neq('order_id', order.id)
        .maybeSingle(); // Use maybeSingle to avoid 406 errors if no row exists
      
      if (!existing) {
        isUnique = true;
      } else {
        counter++;
        finalSlug = `${baseSlug}-${counter}`;
      }
    }
    // -------------------------------------

    const { data: detailsResult, error: detailsError } = await supabase
      .from('wedding_details')
      .upsert({
        order_id: orderId, // using orderId since it's text
        bride_name: brideName,
        groom_name: groomName,
        wedding_date: (weddingDate && weddingDate !== '-') ? weddingDate : null,
        venue_name: (venue && venue !== '-') ? venue : null,
        venue_city: venueCity,
        google_maps_link: googleMapsLink,
        bride_parents: brideParentsNames,
        groom_parents: groomParentsNames,
        bride_parents_names: brideParentsNames, // setting both just in case
        groom_parents_names: groomParentsNames,
        bride_photo_url: bridePhotoUrl,
        groom_photo_url: groomPhotoUrl,
        events_json: JSON.stringify(events || []),
        url_slug: finalSlug, // Save the generated slug
      }, { onConflict: 'order_id' })
      .select()
      .single();

    if (detailsError) {
      console.error("Error inserting details:", detailsError);
      return NextResponse.json({ success: false, error: `Database error: ${detailsError.message}` }, { status: 500 });
    }

    // Saved separately: if these columns are missing, the invitation itself must
    // still be created. Run supabase/migrations/20261226000000_invite_extras.sql.
    if (rsvpPhone || rsvpWhatsapp || musicUrl) {
      const { error: extrasError } = await supabase
        .from('wedding_details')
        .update({ rsvp_phone: rsvpPhone || null, rsvp_whatsapp: rsvpWhatsapp || null, music_url: musicUrl || null })
        .eq('order_id', orderId);
      if (extrasError) console.error("RSVP/music not saved:", extrasError);
    }

    // 4. Update order status to completed
    await supabase.from('orders').update({ order_status: 'completed' }).eq('id', order.id);

    return NextResponse.json({ success: true, redirectUrl: `/order/${orderId}/complete`, slug: finalSlug });
  } catch (error) {
    console.error("Submit details error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
