import { APP_NAME, CONTACT_EMAIL } from "@/lib/constants";
import AnimatedSection from "@/components/shared/AnimatedSection";

export default function RefundPage() {
  return (
    <div className="min-h-screen bg-warm-white py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="mb-12 text-center">
            <h1 className="font-heading text-4xl font-semibold text-charcoal mb-4">Refund & Cancellation Policy</h1>
            <p className="text-warm-gray text-sm">Last updated: {new Date().toLocaleDateString()}</p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="prose prose-stone max-w-none text-charcoal">
            <p className="lead text-lg text-warm-gray mb-8">
              Due to the highly customized and digital nature of the products sold on {APP_NAME}, we enforce a strict refund and cancellation policy. Please read the terms below carefully before completing your purchase.
            </p>

            <h3 className="text-xl font-heading font-semibold text-charcoal mt-8 mb-4">1. Digital Goods Non-Refundable Policy</h3>
            <p className="text-warm-gray leading-relaxed mb-6">
              Because our digital wedding invitations are personalized and inherently irreversible once the creation process begins, <strong>we do not offer refunds, returns, or exchanges</strong> under normal circumstances once an order has been successfully placed and payment has been processed.
            </p>

            <h3 className="text-xl font-heading font-semibold text-charcoal mt-8 mb-4">2. Order Cancellations</h3>
            <p className="text-warm-gray leading-relaxed mb-6">
              Cancellations are generally not accepted. If you made a purchase by mistake, you must contact us at <a href={`mailto:${CONTACT_EMAIL}`} className="text-gold hover:underline">{CONTACT_EMAIL}</a> within <strong>1 hour</strong> of your transaction. If we have not yet begun processing your personalized information or assembling your invitation, we may, at our sole discretion, issue a cancellation and refund. Once the "In Progress" status is reached, no cancellations will be entertained.
            </p>

            <h3 className="text-xl font-heading font-semibold text-charcoal mt-8 mb-4">3. Revisions & Corrections</h3>
            <p className="text-warm-gray leading-relaxed mb-6">
              While refunds are not offered, customer satisfaction is highly important to us. If there is a factual error, typo, or defect in the digital invitation that was caused by our team, we will provide the necessary revisions to correct the issue at no additional cost. Major design changes that deviate from the purchased template are not considered corrections and may incur an additional fee.
            </p>

            <h3 className="text-xl font-heading font-semibold text-charcoal mt-8 mb-4">4. Failed Transactions</h3>
            <p className="text-warm-gray leading-relaxed mb-6">
              If a payment is deducted from your bank account but the order fails to generate on our platform due to technical issues, the amount will typically be automatically refunded to your original payment method by the payment gateway (Razorpay) within 5-7 business days. If you experience this issue, please contact us with your transaction ID.
            </p>

            <h3 className="text-xl font-heading font-semibold text-charcoal mt-8 mb-4">5. Contact Information</h3>
            <p className="text-warm-gray leading-relaxed mb-6">
              If you have questions about this policy, please reach out to our support team at <a href={`mailto:${CONTACT_EMAIL}`} className="text-gold hover:underline">{CONTACT_EMAIL}</a>.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
