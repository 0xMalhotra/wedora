import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY || "re_dummy123");

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const BRAND_COLOR = "#C9A84C";
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://wedora-invites.vercel.app";
// Use Resend's default testing domain until the user verifies their own custom domain
const FROM_EMAIL = "Wedora <onboarding@resend.dev>"; 

export async function sendOrderConfirmationEmail(toEmail: string, customerName: string, orderId: string, templateName: string) {
  if (!process.env.RESEND_API_KEY) {
    console.warn("RESEND_API_KEY is not set. Skipping order confirmation email.");
    return { success: true }; // Don't fail the order if email fails in dev
  }

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
      <h1 style="color: ${BRAND_COLOR}; text-align: center;">Welcome to Wedora!</h1>
      <p>Hi ${escapeHtml(customerName)},</p>
      <p>Thank you for choosing Wedora for your special day! We have successfully received your payment for the <strong>${templateName}</strong> digital invitation (Order ID: ${orderId}).</p>
      
      <div style="background-color: #fcf9f2; padding: 20px; border-radius: 8px; border: 1px solid #f0e6d2; margin: 24px 0;">
        <h3 style="margin-top: 0; color: #333;">Next Steps:</h3>
        <p>Your beautiful digital invite is waiting to be personalized! Please log in to your dashboard to submit your wedding details (bride/groom names, venue, event dates, etc.).</p>
        <div style="text-align: center; margin-top: 24px;">
          <a href="${APP_URL}/dashboard" style="background-color: ${BRAND_COLOR}; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: bold;">Go to Dashboard</a>
        </div>
      </div>
      
      <p>If you have any questions, feel free to reply directly to this email.</p>
      <p>Best wishes,<br>The Wedora Team</p>
    </div>
  `;

  try {
    const data = await resend.emails.send({
      from: FROM_EMAIL,
      to: toEmail,
      subject: `Your Wedora Order Confirmation - ${orderId}`,
      html: html,
    });
    return { success: true, data };
  } catch (error) {
    console.error("Failed to send order confirmation email:", error);
    return { success: false, error };
  }
}

/** The delivery itself: the couple's link, ready to forward. */
export async function sendInviteReadyEmail(toEmail: string, customerName: string, templateName: string, orderId: string, link: string) {
  if (!process.env.RESEND_API_KEY) {
    console.warn("RESEND_API_KEY is not set. Skipping invitation email.");
    return { success: true };
  }

  const url = `${APP_URL}/${link}`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
      <h1 style="color: ${BRAND_COLOR}; text-align: center;">Your invitation is ready</h1>
      <p>Hi ${escapeHtml(customerName)},</p>
      <p>Thank you for your order. Your <strong>${escapeHtml(templateName)}</strong> invitation is live. Share this link with your guests:</p>
      <div style="background-color: #fcf9f2; padding: 20px; border-radius: 8px; border: 1px solid #f0e6d2; margin: 24px 0; text-align: center;">
        <p style="margin: 0 0 20px; font-size: 16px;"><a href="${url}" style="color: #333;">${url}</a></p>
        <a href="${url}" style="background-color: ${BRAND_COLOR}; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: bold;">Open my invitation</a>
      </div>
      <p>Spotted a mistake, or has a time changed? <a href="${APP_URL}/order/${orderId}/details" style="color: #333;">Edit your invitation</a> whenever you like. The link stays the same.</p>
      <p>Order ID: ${orderId}</p>
      <p>Best wishes,<br>Wedora</p>
    </div>
  `;

  try {
    const data = await resend.emails.send({ from: FROM_EMAIL, to: toEmail, subject: "Your wedding invitation is ready to share", html });
    return { success: true, data };
  } catch (error) {
    console.error("Failed to send invitation email:", error);
    return { success: false, error };
  }
}

export async function sendWelcomeEmail(toEmail: string, customerName: string) {
  if (!process.env.RESEND_API_KEY) {
    console.warn("RESEND_API_KEY is not set. Skipping welcome email.");
    return { success: true };
  }

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
      <h1 style="color: ${BRAND_COLOR}; text-align: center;">Welcome to Wedora! 🥂</h1>
      <p>Hi ${escapeHtml(customerName)},</p>
      <p>We are absolutely thrilled to welcome you to the Wedora family!</p>
      <p>Whether you're planning an intimate gathering or a grand celebration, our premium digital invitations are designed to set the perfect tone for your special day.</p>
      
      <div style="background-color: #fcf9f2; padding: 20px; border-radius: 8px; border: 1px solid #f0e6d2; margin: 24px 0;">
        <h3 style="margin-top: 0; color: #333;">Ready to get started?</h3>
        <p>Explore our beautiful collection of premium templates and find the perfect match for your style.</p>
        <div style="text-align: center; margin-top: 24px;">
          <a href="${APP_URL}/templates" style="background-color: ${BRAND_COLOR}; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: bold;">Browse Designs</a>
        </div>
      </div>
      
      <p>If you have any questions or need a custom design, just hit reply to this email!</p>
      <p>Warmly,<br>The Wedora Team</p>
    </div>
  `;

  try {
    const data = await resend.emails.send({
      from: FROM_EMAIL,
      to: toEmail,
      subject: `Welcome to Wedora! 🥂`,
      html: html,
    });
    return { success: true, data };
  } catch (error) {
    console.error("Failed to send welcome email:", error);
    return { success: false, error };
  }
}
