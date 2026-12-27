import type { Metadata } from "next";
import { APP_NAME, CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = { title: "Terms and conditions" };

export default function TermsPage() {
  return (
    <div className="st-wrap st-page st-narrow st-doc">
      <h1>Terms and conditions</h1>
      <div className="mt-5">
        <p>
          Welcome to {APP_NAME}. By accessing or using our website and services, you agree to be bound by these Terms and Conditions.
        </p>

        <h2>Services</h2>
        <p>
          {APP_NAME} provides digital wedding invitation templates and hosting services. We reserve the right to modify, suspend, or discontinue any part of the service at any time without notice.
        </p>

        <h2>User Content</h2>
        <p>
          By submitting photos, text, and event details ("User Content") to our platform, you grant us a license to use this content solely for the purpose of creating and hosting your digital invitation. You represent and warrant that you own or have the necessary rights to use all submitted content.
        </p>

        <h2>Payment & Pricing</h2>
        <p>
          All prices are listed in INR. Payment is required in full before the customization process begins. We reserve the right to change our prices at any time, but price changes will not affect orders that have already been placed.
        </p>

        <h2>Intellectual Property</h2>
        <p>
          All invitation designs, templates, graphics, and code are the exclusive property of {APP_NAME}. Purchasing a template grants you a limited, non-exclusive license to use the design for your personal wedding event. You may not resell, redistribute, or reproduce our designs for commercial purposes.
        </p>

        <h2>Limitation of Liability</h2>
        <p>
          {APP_NAME} shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our services. We do not guarantee that our hosting services will be 100% uninterrupted, although we strive for maximum uptime.
        </p>

        <h2>Contact Information</h2>
        <p>
          If you have any questions about these Terms, please contact us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>
    </div>
  );
}
