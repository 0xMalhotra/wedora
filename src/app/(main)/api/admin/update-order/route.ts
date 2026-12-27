import { after, NextRequest, NextResponse } from "next/server";
import { isAdminEmail } from "@/lib/admin";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { deliverInvite } from "@/lib/invite/deliver";
import { sendInviteReadyEmail } from "@/lib/email";

// POST /api/admin/update-order
export async function POST(req: NextRequest) {
  try {
    // 1. Verify the admin. getUser() checks the login with Supabase; a cookie alone can be forged.
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!isAdminEmail(user?.email)) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const admin = createAdminClient();
    const body = await req.json();
    const { orderId, status } = body;

    if (!orderId || !status) {
      return NextResponse.json({ success: false, error: "Missing fields" }, { status: 400 });
    }

    // 2. Fetch current order to see if status is actually changing to completed
    const { data: orderData, error: fetchError } = await admin
      .from("orders")
      .select("*")
      .eq("id", orderId)
      .single();

    if (fetchError || !orderData) {
      return NextResponse.json({ success: false, error: "Order not found" }, { status: 404 });
    }

    // 3. Update the order
    const { error: updateError } = await admin
      .from("orders")
      .update({ order_status: status })
      .eq("id", orderId);

    if (updateError) {
      console.error("Admin order update error:", updateError);
      return NextResponse.json({ success: false, error: "Failed to update order" }, { status: 500 });
    }

    // 4. "Completed" means delivered, so give the invitation its link and send it
    if (status === "completed" && orderData.order_status !== "completed" && orderData.payment_status === "paid") {
      const { link } = await deliverInvite(orderId);
      if (link && orderData.customer_email) {
        after(() => sendInviteReadyEmail(orderData.customer_email, orderData.customer_name || "there", orderData.template_name, orderId, link));
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin update route error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
