import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const BRAND_COLOR = "#C9A84C";
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://wedora-invites.vercel.app";
const FROM_EMAIL = "Wedora <orders@wedora-invites.vercel.app>"; // Note: You'll need to verify your domain in Resend to use your custom domain, otherwise use standard resend onboarding email during testing

export async function sendOrderConfirmationEmail(toEmail: string, customerName: string, orderId: string, templateName: string) {
  if (!process.env.RESEND_API_KEY) {
    console.warn("RESEND_API_KEY is not set. Skipping order confirmation email.");
    return { success: true }; // Don't fail the order if email fails in dev
  }

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
      <h1 style="color: ${BRAND_COLOR}; text-align: center;">Welcome to Wedora!</h1>
      <p>Hi ${customerName},</p>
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

export async function sendOrderCompletedEmail(toEmail: string, customerName: string, orderId: string, templateName: string) {
  if (!process.env.RESEND_API_KEY) {
    console.warn("RESEND_API_KEY is not set. Skipping order completed email.");
    return { success: true };
  }

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
      <h1 style="color: ${BRAND_COLOR}; text-align: center;">Your Invite is Ready! ✨</h1>
      <p>Hi ${customerName},</p>
      <p>Great news! We have finished personalizing your <strong>${templateName}</strong> digital invitation.</p>
      
      <div style="background-color: #fcf9f2; padding: 20px; border-radius: 8px; border: 1px solid #f0e6d2; margin: 24px 0;">
        <h3 style="margin-top: 0; color: #333;">It's ready for you!</h3>
        <p>Log in to your Wedora dashboard right now to view your beautiful new invite and download all your assets!</p>
        <div style="text-align: center; margin-top: 24px;">
          <a href="${APP_URL}/dashboard" style="background-color: ${BRAND_COLOR}; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: bold;">View My Invite</a>
        </div>
      </div>
      
      <p>We absolutely loved crafting this for you. We wish you both a lifetime of happiness!</p>
      <p>Warmly,<br>The Wedora Team</p>
    </div>
  `;

  try {
    const data = await resend.emails.send({
      from: FROM_EMAIL,
      to: toEmail,
      subject: `Your Wedora Digital Invite is Ready! ✨`,
      html: html,
    });
    return { success: true, data };
  } catch (error) {
    console.error("Failed to send order completed email:", error);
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
      <p>Hi ${customerName},</p>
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
