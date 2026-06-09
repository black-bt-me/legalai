"use client";

import DashboardLayout from '@/components/dashboard/DashboardLayout';
import AccountLayout from '@/components/dashboard/AccountLayout';
import TeamMembersContent from '@/components/dashboard/TeamMembersContent';

export default function TeamPage() {
  return (
    <DashboardLayout>
      <AccountLayout>
          <TeamMembersContent />
      </AccountLayout>
    </DashboardLayout>
  );
}
