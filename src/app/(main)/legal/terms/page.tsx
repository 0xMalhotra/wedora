import { APP_NAME, CONTACT_EMAIL } from "@/lib/constants";
import AnimatedSection from "@/components/shared/AnimatedSection";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-warm-white py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="mb-12 text-center">
            <h1 className="font-heading text-4xl font-semibold text-charcoal mb-4">Terms & Conditions</h1>
            <p className="text-warm-gray text-sm">Last updated: {new Date().toLocaleDateString()}</p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="prose prose-stone max-w-none text-charcoal">
            <p className="lead text-lg text-warm-gray mb-8">
              Welcome to {APP_NAME}. By accessing or using our website and services, you agree to be bound by these Terms and Conditions.
            </p>

            <h3 className="text-xl font-heading font-semibold text-charcoal mt-8 mb-4">1. Services</h3>
            <p className="text-warm-gray leading-relaxed mb-6">
              {APP_NAME} provides digital wedding invitation templates and hosting services. We reserve the right to modify, suspend, or discontinue any part of the service at any time without notice.
            </p>

            <h3 className="text-xl font-heading font-semibold text-charcoal mt-8 mb-4">2. User Content</h3>
            <p className="text-warm-gray leading-relaxed mb-6">
              By submitting photos, text, and event details ("User Content") to our platform, you grant us a license to use this content solely for the purpose of creating and hosting your digital invitation. You represent and warrant that you own or have the necessary rights to use all submitted content.
            </p>

            <h3 className="text-xl font-heading font-semibold text-charcoal mt-8 mb-4">3. Payment & Pricing</h3>
            <p className="text-warm-gray leading-relaxed mb-6">
              All prices are listed in INR. Payment is required in full before the customization process begins. We reserve the right to change our prices at any time, but price changes will not affect orders that have already been placed.
            </p>

            <h3 className="text-xl font-heading font-semibold text-charcoal mt-8 mb-4">4. Intellectual Property</h3>
            <p className="text-warm-gray leading-relaxed mb-6">
              All invitation designs, templates, graphics, and code are the exclusive property of {APP_NAME}. Purchasing a template grants you a limited, non-exclusive license to use the design for your personal wedding event. You may not resell, redistribute, or reproduce our designs for commercial purposes.
            </p>

            <h3 className="text-xl font-heading font-semibold text-charcoal mt-8 mb-4">5. Limitation of Liability</h3>
            <p className="text-warm-gray leading-relaxed mb-6">
              {APP_NAME} shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our services. We do not guarantee that our hosting services will be 100% uninterrupted, although we strive for maximum uptime.
            </p>

            <h3 className="text-xl font-heading font-semibold text-charcoal mt-8 mb-4">6. Contact Information</h3>
            <p className="text-warm-gray leading-relaxed mb-6">
              If you have any questions about these Terms, please contact us at <a href={`mailto:${CONTACT_EMAIL}`} className="text-gold hover:underline">{CONTACT_EMAIL}</a>.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
