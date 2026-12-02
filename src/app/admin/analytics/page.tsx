import { AdminClientView } from "@/components/admin/AdminClientView";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default function AdminAnalyticsPage() {
  return (
    <AdminClientView
      initialAuthenticated={isAdminAuthenticated()}
      supabaseConfigured={isSupabaseConfigured()}
      defaultTab="analytics"
    />
  );
}
