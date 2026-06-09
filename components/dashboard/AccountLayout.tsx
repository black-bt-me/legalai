"use client";

import { usePathname, useRouter } from 'next/navigation';
import {
  User, LogOut, CreditCard, Users, Clock, Coins,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { DashboardPageHeader, DashboardPageShell } from './DashboardPageHeader';

interface AccountNavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  href: string;
}

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();
  const locale = pathname.split('/')[1] || 'en';

  const navItems: AccountNavItem[] = [
    { id: 'profile', label: 'Profile', icon: User, href: `/${locale}/dashboard/profile` },
    { id: 'subscriptions', label: 'Subscriptions', icon: CreditCard, href: `/${locale}/dashboard/subscriptions` },
    { id: 'billing', label: 'Billing history', icon: Clock, href: `/${locale}/dashboard/billing` },
    { id: 'team', label: 'Team Members', icon: Users, href: `/${locale}/dashboard/team` },
    { id: 'credit', label: 'Credit', icon: Coins, href: `/${locale}/dashboard/credit` },
  ];

  const activeItem =
    navItems.find((item) => pathname === item.href) ??
    navItems.find((item) => pathname.startsWith(`${item.href}/`));
  const pageTitle = activeItem?.label ?? 'Account';

  const handleLogout = () => {
    logout();
    router.push(`/${locale}`);
  };

  return (
    <DashboardPageShell header={<DashboardPageHeader title={pageTitle} />}>
      <div className="px-4 sm:px-6 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="w-full lg:w-56 flex-shrink-0 lg:sticky lg:top-6 lg:self-start z-10">
            <div className="glass-dark border border-white/8 rounded-2xl overflow-hidden">
              <nav className="divide-y divide-white/8">
                {navItems.map((item) => {
                  const isActive =
                    pathname === item.href || pathname.startsWith(`${item.href}/`);
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      className={`flex items-center gap-3 px-4 py-3.5 transition-all duration-200 ${
                        isActive
                          ? 'bg-amber-500/10 text-amber-400 border-l-4 border-amber-500'
                          : 'text-gray-400 hover:text-white hover:bg-white/5 border-l-4 border-transparent'
                      }`}
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      <span className="font-medium text-sm">{item.label}</span>
                    </a>
                  );
                })}
              </nav>

              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3.5 text-gray-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all duration-200 border-t border-white/8"
              >
                <LogOut className="w-5 h-5 flex-shrink-0" />
                <span className="font-medium text-sm">Logout</span>
              </button>
            </div>
          </div>

          <div className="flex-1 min-w-0">{children}</div>
        </div>
      </div>
    </DashboardPageShell>
  );
}
