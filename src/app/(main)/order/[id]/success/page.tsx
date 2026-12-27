import { redirect } from "next/navigation";

// Payment now leads straight to the finished invitation.
export default async function PaymentSuccessPage({ params }: { params: Promise<{ id: string }> }) {
  redirect(`/order/${(await params).id}/complete`);
}
