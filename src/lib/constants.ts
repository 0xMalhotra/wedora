// ═══════════════════════════════════════════════════════════
// App Constants
// ═══════════════════════════════════════════════════════════

export const APP_NAME = "Wedora";
export const APP_TAGLINE = "Beautiful Digital Wedding Invitations for Modern Couples";
export const APP_DESCRIPTION =
  "Personalized wedding websites crafted with elegance. Browse premium designs, preview with your names, and order your perfect digital invitation.";

export const CONTACT_EMAIL = "contact.socialkart@gmail.com";
export const CONTACT_PHONE = "+91 70159 13300";
export const CONTACT_WHATSAPP = "917015913300";

export const ORDER_STATUSES = {
  PENDING_PAYMENT: "pending_payment",
  AWAITING_DETAILS: "awaiting_details",
  INFORMATION_RECEIVED: "information_received",
  IN_PROGRESS: "in_progress",
  REVISION_REQUESTED: "revision_requested",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
} as const;

export const ORDER_STATUS_LABELS: Record<string, string> = {
  pending_payment: "Pending Payment",
  awaiting_details: "Awaiting Details",
  information_received: "Information Received",
  in_progress: "In Progress",
  revision_requested: "Revision Requested",
  completed: "Completed",
  cancelled: "Cancelled",
};

export const ORDER_STATUS_COLORS: Record<string, string> = {
  pending_payment: "bg-amber-100 text-amber-800",
  awaiting_details: "bg-blue-100 text-blue-800",
  information_received: "bg-indigo-100 text-indigo-800",
  in_progress: "bg-purple-100 text-purple-800",
  revision_requested: "bg-orange-100 text-orange-800",
  completed: "bg-emerald-100 text-emerald-800",
  cancelled: "bg-red-100 text-red-800",
};

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB for images
export const MAX_VIDEO_SIZE = 50 * 1024 * 1024; // 50MB for videos
export const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const ACCEPTED_VIDEO_TYPES = ["video/mp4", "video/webm"];
export const ACCEPTED_AUDIO_TYPES = ["audio/mpeg", "audio/wav", "audio/ogg"];
