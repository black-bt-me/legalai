"use client";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import DashboardPricingContent from "@/components/dashboard/DashboardPricingContent";

export default function DashboardPricingPage() {
  return (
    <DashboardLayout>
      <div className="h-[calc(100dvh-4rem)] lg:h-[100dvh] max-h-[100dvh] overflow-hidden bg-[#0a0a0f]">
        <DashboardPricingContent />
      </div>
    </DashboardLayout>
  );
}
