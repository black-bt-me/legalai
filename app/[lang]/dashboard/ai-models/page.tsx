"use client";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import AIChatHubContent from "@/components/dashboard/AIChatHubContent";

export default function AIChatHubPage() {
  return (
    <DashboardLayout>
      <div className="h-[calc(100dvh-4rem)] lg:h-[100dvh] max-h-[100dvh] overflow-hidden bg-[#0a0a0f]">
        <AIChatHubContent />
      </div>
    </DashboardLayout>
  );
}
