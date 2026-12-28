import "server-only";
import { site } from "@/config/site";

/** Server settings for enquiries. See .env.example for what each one does. */
export function enquiryConfig() {
  const env = (name: string) => process.env[name]?.trim() || null;
  const url = env("SUPABASE_URL");
  const secretKey = env("SUPABASE_SECRET_KEY");
  const resendKey = env("RESEND_API_KEY");
  const from = env("ENQUIRY_FROM_EMAIL");
  const alertTo = env("ENQUIRY_ALERT_EMAIL");
  return {
    database: url && secretKey ? { url, secretKey } : null,
    turnstileSiteKey: env("TURNSTILE_SITE_KEY"),
    turnstileSecret: env("TURNSTILE_SECRET_KEY"),
    email: resendKey && from ? { resendKey, from, alertTo } : null,
  };
}

/** Without a database the demo form can be tried, but nothing is saved. Never on a live site. */
export const isPreview = () => !enquiryConfig().database && !site.isLive;
