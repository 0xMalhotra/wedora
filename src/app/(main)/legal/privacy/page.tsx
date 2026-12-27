import type { Metadata } from "next";
import { APP_NAME, CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <div className="st-wrap st-page st-narrow st-doc">
      <h1>Privacy policy</h1>
      <div className="mt-5">
        <p>
          At {APP_NAME}, we take your privacy seriously. This Privacy Policy explains how we collect, use, and protect your personal information when you use our services.
        </p>

        <h2>Information We Collect</h2>
        <p>
          When you purchase a digital invitation from us, we collect information necessary to fulfill your order. This includes:
          <br />Account information (Name, Email address)
          <br />Event details (Partner names, dates, venues, event schedule)
          <br />Media (Photographs or videos you upload for the invitation)
        </p>

        <h2>How We Use Your Information</h2>
        <p>
          The primary use of your personal information is to create, host, and maintain your customized digital wedding invitation. We use your email address to send order updates, receipts, and important service notifications.
        </p>

        <h2>Payment Information</h2>
        <p>
          We use secure third-party payment processors (Razorpay) to handle all transactions. We do not store or have direct access to your full credit card numbers or bank account details.
        </p>

        <h2>Data Sharing and Security</h2>
        <p>
          We do not sell, rent, or trade your personal information to third parties. Your hosted digital invitation is accessible via a unique URL. While the URL is not heavily indexed by search engines by default, anyone with the link can view your invitation. We employ industry-standard security measures to protect the backend data from unauthorized access.
        </p>

        <h2>Data Retention</h2>
        <p>
          Your digital invitation and associated media will remain hosted for the duration specified in your purchase agreement (typically 12 months post-wedding). After this period, we may delete the invitation and associated media from our servers.
        </p>

        <h2>Contact Us</h2>
        <p>
          If you have any questions or concerns regarding our Privacy Policy or your data, please contact us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>

        <h2>Free previews and visitor counts</h2>
        <p>
          When you make a free preview link, we store the names and wedding details you typed, without your phone number or photos, and the link stops working after 14 days, when the details are cleared.
          We also count how many people visit the shop, which site they came from and how far they get. This uses a random number that ends with your visit. It is not linked to your name, and we don&apos;t use advertising cookies.
        </p>
      </div>
    </div>
  );
}
