"use client";

import DashboardLayout from '@/components/dashboard/DashboardLayout';
import AccountLayout from '@/components/dashboard/AccountLayout';
import SubscriptionsPageContent from '@/components/dashboard/SubscriptionsPageContent';

export default function SubscriptionsPage() {
  return (
    <DashboardLayout>
      <AccountLayout>
          <SubscriptionsPageContent />
      </AccountLayout>
    </DashboardLayout>
  );
}
