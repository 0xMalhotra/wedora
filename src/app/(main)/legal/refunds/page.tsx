import type { Metadata } from "next";
import { APP_NAME, CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = { title: "Refund and cancellation policy" };

export default function RefundPage() {
  return (
    <div className="st-wrap st-page st-narrow st-doc">
      <h1>Refund and cancellation policy</h1>
      <div className="mt-5">
        <p>
          Due to the highly customized and digital nature of the products sold on {APP_NAME}, we enforce a strict refund and cancellation policy. Please read the terms below carefully before completing your purchase.
        </p>

        <h2>Digital Goods Non-Refundable Policy</h2>
        <p>
          Because our digital wedding invitations are personalized and inherently irreversible once the creation process begins, <strong>we do not offer refunds, returns, or exchanges</strong> under normal circumstances once an order has been successfully placed and payment has been processed.
        </p>

        <h2>Order Cancellations</h2>
        <p>
          Cancellations are generally not accepted. If you made a purchase by mistake, you must contact us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> within <strong>1 hour</strong> of your transaction. If we have not yet begun processing your personalized information or assembling your invitation, we may, at our sole discretion, issue a cancellation and refund. Once the "In Progress" status is reached, no cancellations will be entertained.
        </p>

        <h2>Revisions & Corrections</h2>
        <p>
          While refunds are not offered, customer satisfaction is highly important to us. If there is a factual error, typo, or defect in the digital invitation that was caused by our team, we will provide the necessary revisions to correct the issue at no additional cost. Major design changes that deviate from the purchased template are not considered corrections and may incur an additional fee.
        </p>

        <h2>Failed Transactions</h2>
        <p>
          If a payment is deducted from your bank account but the order fails to generate on our platform due to technical issues, the amount will typically be automatically refunded to your original payment method by the payment gateway (Razorpay) within 5-7 business days. If you experience this issue, please contact us with your transaction ID.
        </p>

        <h2>Contact Information</h2>
        <p>
          If you have questions about this policy, please reach out to our support team at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>
    </div>
  );
}
