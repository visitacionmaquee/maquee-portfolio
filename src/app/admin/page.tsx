import type { Metadata } from "next";
import { AdminClientView } from "@/components/admin/AdminClientView";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Console",
  description: "Portfolio SaaS analytics and inbox management console.",
};

export default function AdminPage() {
  return (
    <AdminClientView
      initialAuthenticated={isAdminAuthenticated()}
      supabaseConfigured={isSupabaseConfigured()}
      defaultTab="overview"
    />
  );
}
