"use client";

import DashboardLayout from '@/components/dashboard/DashboardLayout';
import AccountLayout from '@/components/dashboard/AccountLayout';
import CreditPageContent from '@/components/dashboard/CreditPageContent';

export default function CreditPage() {
  return (
    <DashboardLayout>
      <AccountLayout>
          <CreditPageContent />
      </AccountLayout>
    </DashboardLayout>
  );
}
