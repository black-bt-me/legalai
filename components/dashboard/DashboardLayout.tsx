"use client";

import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  MessageSquare, FileText, Settings, User, LogOut, Menu, X,
  ChevronLeft, Home, Scale, Video, Mail, Shield, Bot,
  Clock, TicketCheck, FolderOpen, Zap,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import ProtectedRoute from './ProtectedRoute';

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  href: string;
  soon?: boolean;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

function SidebarNavList({
  groups, showLabels, activePath, onClickNav,
}: {
  groups: NavGroup[];
  showLabels: boolean;
  activePath: string;
  onClickNav?: () => void;
}) {
  return (
    <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-5">
      {groups.map((group) => (
        <div key={group.label}>
          {showLabels && (
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gray-600 px-3 mb-1.5">
              {group.label}
            </p>
          )}
          <div className="space-y-0.5">
            {group.items.map((item) => {
              const active = activePath === item.href;
              return item.soon ? (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-not-allowed opacity-40 select-none"
                    title="Coming soon"
                  >
                    <item.icon style={{ width: 18, height: 18 }} className="shrink-0 text-gray-600" />
                    {showLabels && (
                      <>
                        <span className="font-medium text-sm flex-1 truncate text-gray-600">{item.label}</span>
                        <span className="text-[9px] font-bold uppercase tracking-wider bg-white/5 text-gray-600 border border-white/8 px-1.5 py-0.5 rounded-md">
                          Soon
                        </span>
                      </>
                    )}
                  </div>
                ) : (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={onClickNav}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 relative group ${
                      active
                        ? 'bg-amber-500/10 text-amber-400'
                        : 'text-gray-500 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {active && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-amber-400 rounded-full" />
                    )}
                    <item.icon
                      style={{ width: 18, height: 18 }}
                      className={`shrink-0 ${active ? 'text-amber-400' : 'group-hover:text-white'}`}
                    />
                    {showLabels && (
                      <span className="font-medium text-sm flex-1 truncate">{item.label}</span>
                    )}
                  </a>
                );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

function SidebarBottom({
  showLabels, displayName, email, planUsed, planTotal, planPct, onLogout, locale,
}: {
  showLabels: boolean;
  displayName: string;
  email: string | undefined;
  planUsed: number;
  planTotal: number;
  planPct: number;
  onLogout: () => void;
  locale: string;
}) {
  return (
    <div className="border-t border-white/8">
      {showLabels && (
        <div className="mx-3 my-3 p-3 rounded-xl bg-white/[0.04] border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-white text-xs font-bold">Platinum Plan</span>
          </div>
          <p className="text-[10px] text-gray-400 leading-relaxed mb-2">
            You have{" "}
            <span className="text-rose-400 font-semibold">
              {planUsed.toLocaleString()}/{planTotal.toLocaleString()}
            </span>{" "}
            words left in your monthly plan.
          </p>
          <div className="w-full h-1.5 bg-white/10 rounded-full mb-3 overflow-hidden">
            <div
              className="h-full bg-linear-to-r from-rose-500 to-violet-500 rounded-full"
              style={{ width: `${planPct}%` }}
            />
          </div>
          <a
            href={`/${locale}/dashboard/pricing`}
            className="block w-full py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold text-center transition-colors"
          >
            Upgrade
          </a>
        </div>
      )}
      {!showLabels && (
        <div className="flex justify-center py-2">
          <Zap className="w-4 h-4 text-amber-400" />
        </div>
      )}
      <div className={`p-3 flex items-center gap-3 ${!showLabels ? 'justify-center flex-col' : ''}`}>
        <div className="w-8 h-8 rounded-full bg-violet-600 flex items-center justify-center shrink-0 font-bold text-white text-sm uppercase border border-white/10">
          {displayName.charAt(0) || <User className="w-4 h-4" />}
        </div>
        {showLabels && <p className="text-xs text-gray-400 truncate flex-1">{email}</p>}
        <button
          onClick={onLogout}
          className="p-1.5 text-gray-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all"
          aria-label="Logout"
          title="Logout"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const locale = pathname.split('/')[1] || 'en';

  const navGroups: NavGroup[] = [
    {
      label: 'Main',
      items: [
        { id: 'home',      label: 'Dashboard',          icon: Home,          href: `/${locale}/dashboard` },
        { id: 'templates', label: 'Pre-built Templates', icon: FileText,      href: `/${locale}/dashboard/templates`, soon: true },
      ],
    },
    {
      label: 'AI Tools',
      items: [
        { id: 'ai-models', label: 'Chat with AI Models', icon: Bot,           href: `/${locale}/dashboard/ai-models` },
        { id: 'legal-ai',  label: 'Chat with Legal AI',  icon: MessageSquare, href: `/${locale}/dashboard/ai-chat` },
        { id: 'visual',    label: 'Visualize Facts',     icon: Video,         href: `/${locale}/dashboard/visual-facts` },
        { id: 'email',     label: 'Encrypted Email',     icon: Mail,          href: `/${locale}/dashboard/email` },
        { id: 'ai-detect', label: 'AI Detector',         icon: Shield,        href: `/${locale}/dashboard/ai-detector` },
      ],
    },
    {
      label: 'Account',
      items: [
        { id: 'history', label: 'History',        icon: Clock,       href: `/${locale}/dashboard/history` },
        { id: 'tickets', label: 'Support Ticket', icon: TicketCheck, href: `/${locale}/dashboard/tickets` },
        { id: 'files',   label: 'Files',          icon: FolderOpen,  href: `/${locale}/dashboard/files` },
        { id: 'account', label: 'Account',        icon: User,        href: `/${locale}/dashboard/profile` },
        { id: 'settings',label: 'Settings',       icon: Settings,    href: `/${locale}/dashboard/settings` },
      ],
    },
  ];

  const handleLogout = () => { logout(); router.push(`/${locale}`); };
  const displayName = user?.email?.split('@')[0] ?? '';
  const planUsed = 7491;
  const planTotal = 200000;
  const planPct = Math.round((planUsed / planTotal) * 100);

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-[#0d0d14]/90 backdrop-blur-xl border-b border-white/8 z-50 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-linear-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
              <Scale className="w-3.5 h-3.5 text-black" />
            </div>
            <span className="font-extrabold text-white tracking-tight">Legal<span className="text-amber-400">AI</span></span>
          </div>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-gray-400 hover:text-white transition-colors"
            aria-label="Toggle menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed top-0 left-0 bottom-0 w-72 bg-[#0d0d14] border-r border-white/8 z-50 flex flex-col">
          <div className="p-5 border-b border-white/8 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-linear-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center shrink-0 glow-amber-sm">
                <Scale className="w-4 h-4 text-black" />
              </div>
              <span className="font-extrabold text-white text-lg tracking-tight">Legal<span className="text-amber-400">AI</span></span>
            </div>
            <button onClick={() => setIsMobileMenuOpen(false)} className="text-gray-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
          <SidebarNavList groups={navGroups} showLabels={true} activePath={pathname} onClickNav={() => setIsMobileMenuOpen(false)} />
          <SidebarBottom showLabels={true} displayName={displayName} email={user?.email} planUsed={planUsed} planTotal={planTotal} planPct={planPct} onLogout={handleLogout} locale={locale} />
        </div>
      )}

      {/* Desktop sidebar */}
      <aside
        className={`hidden lg:flex flex-col fixed top-0 left-0 h-full bg-[#0d0d14] border-r border-white/8 transition-all duration-300 z-30 ${
          isSidebarOpen ? 'w-64' : 'w-18'
        }`}
      >
        {/* Logo */}
        <div className="p-5 border-b border-white/8">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-linear-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center shrink-0 glow-amber-sm">
              <Scale className="w-4 h-4 text-black" />
            </div>
            {isSidebarOpen && (
              <span className="font-extrabold text-white text-lg tracking-tight">Legal<span className="text-amber-400">AI</span></span>
            )}
          </div>
        </div>
        <SidebarNavList groups={navGroups} showLabels={isSidebarOpen} activePath={pathname} />
        <SidebarBottom showLabels={isSidebarOpen} displayName={displayName} email={user?.email} planUsed={planUsed} planTotal={planTotal} planPct={planPct} onLogout={handleLogout} locale={locale} />
        {/* Collapse toggle */}
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="absolute -right-3 top-20 bg-[#0d0d14] border border-white/10 rounded-full p-1 text-gray-400 hover:text-white transition-colors z-10"
          aria-label="Toggle sidebar"
        >
          <ChevronLeft className={`w-4 h-4 transition-transform duration-300 ${!isSidebarOpen ? 'rotate-180' : ''}`} />
        </button>
      </aside>

      {/* Main content */}
      <main
        className={`transition-all duration-300 ${
          isSidebarOpen ? 'lg:ml-64' : 'lg:ml-18'
        }`}
      >
        <div className="lg:hidden pt-16">
          <ProtectedRoute>{children}</ProtectedRoute>
        </div>
        <div className="hidden lg:block">
          <ProtectedRoute>{children}</ProtectedRoute>
        </div>
      </main>
    </div>
  );
}