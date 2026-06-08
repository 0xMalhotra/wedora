import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { sendOrderCompletedEmail } from "@/lib/email";

// POST /api/admin/update-order
export async function POST(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() { return cookieStore.getAll(); },
          setAll(cookiesToSet) {
            try {
              cookiesToSet.forEach(({ name, value, options }) =>
                cookieStore.set(name, value, options)
              );
            } catch {}
          },
        },
      }
    );

    // 1. Verify admin session
    const { data: { session } } = await supabase.auth.getSession();
    const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL || 'admin@wedora.com';
    
    if (!session || session.user.email !== adminEmail) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { orderId, status } = body;

    if (!orderId || !status) {
      return NextResponse.json({ success: false, error: "Missing fields" }, { status: 400 });
    }

    // 2. Fetch current order to see if status is actually changing to completed
    const { data: orderData, error: fetchError } = await supabase
      .from("orders")
      .select("*")
      .eq("id", orderId)
      .single();

    if (fetchError || !orderData) {
      return NextResponse.json({ success: false, error: "Order not found" }, { status: 404 });
    }

    // 3. Update the order
    const { error: updateError } = await supabase
      .from("orders")
      .update({ order_status: status })
      .eq("id", orderId);

    if (updateError) {
      console.error("Admin order update error:", updateError);
      return NextResponse.json({ success: false, error: "Failed to update order" }, { status: 500 });
    }

    // 4. Send email if status just changed to 'completed'
    if (status === 'completed' && orderData.order_status !== 'completed') {
      if (orderData.customer_email) {
        // Run asynchronously
        sendOrderCompletedEmail(
          orderData.customer_email,
          orderData.customer_name || "Customer",
          orderId,
          orderData.template_name
        );
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin update route error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
