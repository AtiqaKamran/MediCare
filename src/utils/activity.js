import { supabase } from "../lib/supabase";

// Activity logging is best-effort: it must never block a successful user action.
export async function recordActivity(userId, activityType, title, details = null, metadata = {}) {
  if (!userId) return;
  const { error } = await supabase.from("user_activity").insert({
    user_id: userId,
    activity_type: activityType,
    title,
    details,
    metadata,
  });
  if (error) console.warn("MediCare activity could not be recorded:", error.message);
}
