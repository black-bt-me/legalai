"use client";

import DashboardLayout from '@/components/dashboard/DashboardLayout';
import AccountLayout from '@/components/dashboard/AccountLayout';
import BillingHistoryContent from '@/components/dashboard/BillingHistoryContent';

export default function BillingPage() {
  return (
    <DashboardLayout>
      <AccountLayout>
          <BillingHistoryContent />
      </AccountLayout>
    </DashboardLayout>
  );
}
