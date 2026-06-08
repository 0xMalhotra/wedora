import { APP_NAME, CONTACT_EMAIL } from "@/lib/constants";
import AnimatedSection from "@/components/shared/AnimatedSection";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-warm-white py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="mb-12 text-center">
            <h1 className="font-heading text-4xl font-semibold text-charcoal mb-4">Privacy Policy</h1>
            <p className="text-warm-gray text-sm">Last updated: {new Date().toLocaleDateString()}</p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="prose prose-stone max-w-none text-charcoal">
            <p className="lead text-lg text-warm-gray mb-8">
              At {APP_NAME}, we take your privacy seriously. This Privacy Policy explains how we collect, use, and protect your personal information when you use our services.
            </p>

            <h3 className="text-xl font-heading font-semibold text-charcoal mt-8 mb-4">1. Information We Collect</h3>
            <p className="text-warm-gray leading-relaxed mb-6">
              When you purchase a digital invitation from us, we collect information necessary to fulfill your order. This includes:
              <br />- Account information (Name, Email address)
              <br />- Event details (Partner names, dates, venues, event schedule)
              <br />- Media (Photographs or videos you upload for the invitation)
            </p>

            <h3 className="text-xl font-heading font-semibold text-charcoal mt-8 mb-4">2. How We Use Your Information</h3>
            <p className="text-warm-gray leading-relaxed mb-6">
              The primary use of your personal information is to create, host, and maintain your customized digital wedding invitation. We use your email address to send order updates, receipts, and important service notifications.
            </p>

            <h3 className="text-xl font-heading font-semibold text-charcoal mt-8 mb-4">3. Payment Information</h3>
            <p className="text-warm-gray leading-relaxed mb-6">
              We use secure third-party payment processors (Razorpay) to handle all transactions. We do not store or have direct access to your full credit card numbers or bank account details.
            </p>

            <h3 className="text-xl font-heading font-semibold text-charcoal mt-8 mb-4">4. Data Sharing and Security</h3>
            <p className="text-warm-gray leading-relaxed mb-6">
              We do not sell, rent, or trade your personal information to third parties. Your hosted digital invitation is accessible via a unique URL. While the URL is not heavily indexed by search engines by default, anyone with the link can view your invitation. We employ industry-standard security measures to protect the backend data from unauthorized access.
            </p>

            <h3 className="text-xl font-heading font-semibold text-charcoal mt-8 mb-4">5. Data Retention</h3>
            <p className="text-warm-gray leading-relaxed mb-6">
              Your digital invitation and associated media will remain hosted for the duration specified in your purchase agreement (typically 12 months post-wedding). After this period, we may delete the invitation and associated media from our servers.
            </p>

            <h3 className="text-xl font-heading font-semibold text-charcoal mt-8 mb-4">6. Contact Us</h3>
            <p className="text-warm-gray leading-relaxed mb-6">
              If you have any questions or concerns regarding our Privacy Policy or your data, please contact us at <a href={`mailto:${CONTACT_EMAIL}`} className="text-gold hover:underline">{CONTACT_EMAIL}</a>.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
