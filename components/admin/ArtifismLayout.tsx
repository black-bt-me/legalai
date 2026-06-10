"use client";

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  MessageSquare,
  Cpu,
  Smile,
  Newspaper,
  Bell,
  Megaphone,
  Menu,
  Globe,
  FolderOpen,
  Ticket,
  Settings,
  Wrench,
  BarChart3,
  Puzzle,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Sparkles,
  X,
} from 'lucide-react';

export default function ArtifismLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedNav, setExpandedNav] = useState<number | null>(() => {
    if (pathname.includes('/artifism/activity')) return 1;
    if (pathname.includes('/artifism/use-cases') || pathname.includes('/artifism/use-case-categories')) return 2;
    if (pathname.includes('/artifism/chat-categories') || pathname.includes('/artifism/chat-assistants')) return 3;
    if (
      pathname.includes('/artifism/content') ||
      pathname.includes('/artifism/image') ||
      pathname.includes('/artifism/code') ||
      pathname.includes('/artifism/voiceover') ||
      pathname.includes('/artifism/speech') ||
      pathname.includes('/artifism/long-article') ||
      pathname.includes('/artifism/ai-chatbot') ||
      pathname.includes('/artifism/image-to-video') ||
      pathname.includes('/artifism/text-to-video') ||
      pathname.includes('/artifism/ai-persona') ||
      pathname.includes('/artifism/ai-product-photography') ||
      pathname.includes('/artifism/ai-avatar')
    ) return 4;
    if (
      pathname.includes('/artifism/voice-verse') ||
      pathname.includes('/artifism/avatars') ||
      pathname.includes('/artifism/avatar-voices') ||
      pathname.includes('/artifism/product-backgrounds')
    ) return 5;
    if (pathname.includes('/artifism/blog')) return 6;
    if (
      pathname.includes('/artifism/packages') ||
      pathname.includes('/artifism/credits') ||
      pathname.includes('/artifism/package-subscriptions') ||
      pathname.includes('/artifism/payments') ||
      pathname.includes('/artifism/subscriptions/settings')
    ) return 7;
    if (
      pathname.includes('/artifism/coupons') ||
      pathname.includes('/artifism/coupon/setting') ||
      pathname.includes('/artifism/coupon-redeems') ||
      pathname.includes('/artifism/subscribers')
    ) return 8;
    return 1;
  });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/en/artifism' },
    { label: 'Personnel', icon: Users, hasChildren: true, children: [
      { label: 'Users Activity', href: '/en/artifism/activity' },
      { label: 'Add User' },
      { label: 'All Users' }
    ]},
    { label: 'Use Case Templates', icon: ClipboardList, hasChildren: true, children: [
      { label: 'All Templates', href: '/en/artifism/use-cases' },
      { label: 'All Template Categories', href: '/en/artifism/use-case-categories' }
    ]},
    { label: 'Chat Templates', icon: MessageSquare, hasChildren: true, children: [
      { label: 'Chat Categories', href: '/en/artifism/chat-categories' },
      { label: 'Chat Assistants', href: '/en/artifism/chat-assistants' }
    ]},
    { label: 'AI Features', icon: Cpu, hasChildren: true, children: [
      { label: 'Content', href: '/en/artifism/content' },
      { label: 'Image', href: '/en/artifism/image' },
      { label: 'Code', href: '/en/artifism/code' },
      { label: 'Voiceover', href: '/en/artifism/voiceover' },
      { label: 'Speech', href: '/en/artifism/speech' },
      { label: 'Long Article', href: '/en/artifism/long-article' },
      { label: 'AI Chatbot', href: '/en/artifism/ai-chatbot' },
      { label: 'Image To Video', href: '/en/artifism/image-to-video' },
      { label: 'Text To Video', href: '/en/artifism/text-to-video' },
      { label: 'AI Persona', href: '/en/artifism/ai-persona' },
      { label: 'AI Product Photography', href: '/en/artifism/ai-product-photography' },
      { label: 'AI Avatar', href: '/en/artifism/ai-avatar' }
    ]},
    { label: 'AI Characters', icon: Smile, hasChildren: true, children: [
      { label: 'Voice Verse', href: '/en/artifism/voice-verse' },
      { label: 'Avatars', href: '/en/artifism/avatars' },
      { label: 'Avatar Voices', href: '/en/artifism/avatar-voices' },
      { label: 'Product Backgrounds', href: '/en/artifism/product-backgrounds' }
    ]},
    { label: 'Blogs', icon: Newspaper, hasChildren: true, children: [
      { label: 'Add Post', href: '/en/artifism/blog/create' },
      { label: 'All Posts', href: '/en/artifism/blog' },
      { label: 'Categories', href: '/en/artifism/blog/category' }
    ]},
    { label: 'Subscriptions', icon: Bell, hasChildren: true, children: [
      { label: 'Plan', href: '/en/artifism/packages' },
      { label: 'Credit', href: '/en/artifism/credits' },
      { label: 'Subscription', href: '/en/artifism/package-subscriptions' },
      { label: 'Payments', href: '/en/artifism/payments' },
      { label: 'Settings', href: '/en/artifism/subscriptions/settings' }
    ]},
    { label: 'Marketing', icon: Megaphone, hasChildren: true, children: [
      { label: 'Coupons', href: '/en/artifism/coupons' },
      { label: 'Add Coupon', href: '/en/artifism/coupons/create' },
      { label: 'Coupon Settings', href: '/en/artifism/coupon/setting' },
      { label: 'Coupon Redeems', href: '/en/artifism/coupon-redeems' },
      { label: 'Subscribers', href: '/en/artifism/subscribers' }
    ]},
    { label: 'Menus', icon: Menu, hasChildren: true },
    { label: 'Website Setup', icon: Globe, hasChildren: true },
    { label: 'Media Manager', icon: FolderOpen },
    { label: 'Support Tickets', icon: Ticket, hasChildren: true },
    { label: 'Configurations', icon: Settings, hasChildren: true },
    { label: 'Tools', icon: Wrench, hasChildren: true },
    { label: 'Reports', icon: BarChart3 },
    { label: 'Addon Manager', icon: Puzzle },
  ];

  // Determine active nav index based on pathname
  let activeNav = 0;
  if (pathname.includes('/artifism/activity')) activeNav = 1;
  else if (pathname.includes('/artifism/use-cases') || pathname.includes('/artifism/use-case-categories')) activeNav = 2;
  else if (pathname.includes('/artifism/chat-categories') || pathname.includes('/artifism/chat-assistants')) activeNav = 3;
  else if (
    pathname.includes('/artifism/content') ||
    pathname.includes('/artifism/image') ||
    pathname.includes('/artifism/code') ||
    pathname.includes('/artifism/voiceover') ||
    pathname.includes('/artifism/speech') ||
    pathname.includes('/artifism/long-article') ||
    pathname.includes('/artifism/ai-chatbot') ||
    pathname.includes('/artifism/image-to-video') ||
    pathname.includes('/artifism/text-to-video') ||
    pathname.includes('/artifism/ai-persona') ||
    pathname.includes('/artifism/ai-product-photography') ||
    pathname.includes('/artifism/ai-avatar')
  ) activeNav = 4;
  else if (
    pathname.includes('/artifism/voice-verse') ||
    pathname.includes('/artifism/avatars') ||
    pathname.includes('/artifism/avatar-voices') ||
    pathname.includes('/artifism/product-backgrounds')
  ) activeNav = 5;
  else if (pathname.includes('/artifism/blog')) activeNav = 6;
  else if (
    pathname.includes('/artifism/packages') ||
    pathname.includes('/artifism/credits') ||
    pathname.includes('/artifism/package-subscriptions') ||
    pathname.includes('/artifism/payments') ||
    pathname.includes('/artifism/subscriptions/settings')
  ) activeNav = 7;
  else if (
    pathname.includes('/artifism/coupons') ||
    pathname.includes('/artifism/coupon/setting') ||
    pathname.includes('/artifism/coupon-redeems') ||
    pathname.includes('/artifism/subscribers')
  ) activeNav = 8;

  const handleNavClick = (idx: number) => {
    if (!sidebarExpanded) {
      setSidebarExpanded(true);
    }
    const item = navItems[idx];
    if (item.hasChildren) {
      setExpandedNav(expandedNav === idx ? null : idx);
    } else {
      if (item.href) {
        router.push(item.href);
      }
    }
  };

  return (
    <>
      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html, body {
          width: 100%;
          height: 100%;
          font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          background: #f4f5f7;
          color: #1e1e2d;
        }

        .container {
          display: flex;
          height: 100vh;
          overflow: hidden;
          background: #f4f5f7;
        }

        /* ── Sidebar ── */
        .sidebar {
          background: #1e1e2d;
          color: #8a8a9e;
          display: flex;
          flex-direction: column;
          height: 100vh;
          overflow: hidden;
          transition: width 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          z-index: 150;
          flex-shrink: 0;
        }

        /* Desktop Widths */
        .sidebar.expanded {
          width: 240px;
        }

        .sidebar.collapsed {
          width: 70px;
        }

        .sidebar-header {
          height: 60px;
          padding: 0 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          flex-shrink: 0;
          overflow: hidden;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 700;
          font-size: 16px;
          color: #ffffff;
          white-space: nowrap;
          opacity: 1;
          transition: opacity 0.15s ease;
        }

        .sidebar.collapsed .logo {
          opacity: 0;
          pointer-events: none;
        }

        .logo-img {
          height: 24px;
          object-fit: contain;
        }

        .sidebar-collapse-btn {
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #f5a623;
          background: transparent;
          border: none;
          border-radius: 4px;
          transition: background 0.2s;
        }

        .sidebar-collapse-btn:hover {
          background: rgba(255, 255, 255, 0.05);
        }

        .sidebar.collapsed .sidebar-collapse-btn {
          display: none;
        }

        .sidebar-nav {
          flex: 1;
          padding: 16px 0;
          overflow-y: auto;
          overflow-x: hidden;
        }

        .nav-item-wrapper {
          display: flex;
          flex-direction: column;
        }

        .nav-item {
          height: 44px;
          padding: 0 20px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #8a8a9e;
          transition: all 0.15s ease;
          border-left: 3px solid transparent;
          user-select: none;
        }

        .sidebar.collapsed .nav-item {
          justify-content: center;
          padding: 0;
        }

        .nav-item:hover {
          background: rgba(255, 255, 255, 0.03);
          color: #ffffff;
        }

        .nav-item.active {
          background: rgba(245, 166, 35, 0.05);
          color: #f5a623;
          border-left-color: #f5a623;
          font-weight: 500;
        }

        .nav-item-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .sidebar.collapsed .nav-item-left {
          gap: 0;
          justify-content: center;
          width: 100%;
        }

        .nav-icon {
          width: 18px;
          height: 18px;
          flex-shrink: 0;
          color: currentColor;
        }

        .nav-label {
          font-size: 13px;
          white-space: nowrap;
          opacity: 1;
          transition: opacity 0.15s ease;
        }

        .sidebar.collapsed .nav-label {
          display: none;
        }

        .nav-chevron {
          width: 14px;
          height: 14px;
          color: #4b4b5e;
          transition: transform 0.15s ease;
        }

        .nav-item:hover .nav-chevron,
        .nav-item.active .nav-chevron {
          color: currentColor;
        }

        .sidebar.collapsed .nav-chevron {
          display: none;
        }

        .nav-children {
          background: rgba(0, 0, 0, 0.1);
          padding: 4px 0;
        }

        .sidebar.collapsed .nav-children {
          display: none;
        }

        .nav-child {
          height: 36px;
          display: flex;
          align-items: center;
          padding-left: 50px;
          color: #7e8299;
          font-size: 12.5px;
          cursor: pointer;
          transition: color 0.15s ease, background 0.15s ease;
        }

        .nav-child:hover {
          color: #f5a623;
          background: rgba(255, 255, 255, 0.02);
        }

        .nav-child.active {
          color: #f5a623 !important;
          font-weight: 600;
          background: rgba(255, 255, 255, 0.02);
        }

        /* ── Main area ── */
        .main {
          flex: 1;
          display: flex;
          flex-direction: column;
          background: #f4f5f7;
          min-width: 0;
          height: 100vh;
          overflow: hidden;
        }

        .topbar {
          height: 60px;
          background: #ffffff;
          border-bottom: 1px solid #eff2f5;
          display: flex;
          align-items: center;
          padding: 0 24px;
          flex-shrink: 0;
        }

        .topbar-toggle-btn {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #5e6278;
          background: transparent;
          border: none;
          border-radius: 6px;
          transition: background 0.15s, color 0.15s;
          margin-right: 12px;
          flex-shrink: 0;
        }

        .topbar-toggle-btn:hover {
          background: #f4f5f7;
          color: #f5a623;
        }

        .topbar-links {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-right: auto;
        }

        .topbar-link {
          color: #5e6278;
          font-size: 13px;
          font-weight: 500;
          text-decoration: none;
          display: flex;
          align-items: center;
          transition: color 0.15s;
        }

        .topbar-link:hover {
          color: #f5a623;
        }

        .topbar-controls {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .language-btn {
          background: transparent;
          border: none;
          cursor: pointer;
          font-size: 18px;
          display: flex;
          align-items: center;
          padding: 4px;
          border-radius: 4px;
          transition: background 0.15s;
        }

        .language-btn:hover {
          background: #f4f5f7;
        }

        .settings-icon-btn {
          background: transparent;
          border: none;
          cursor: pointer;
          color: #5e6278;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 6px;
          border-radius: 6px;
          transition: background 0.15s, color 0.15s;
        }

        .settings-icon-btn:hover {
          background: #f4f5f7;
          color: #f5a623;
        }

        .dashboard-option-btn {
          height: 36px;
          padding: 0 16px;
          background: #ffffff;
          border: 1px solid #e1e3ea;
          border-radius: 6px;
          cursor: pointer;
          font-size: 12.5px;
          color: #3f4254;
          font-weight: 500;
          display: flex;
          align-items: center;
          transition: all 0.15s;
        }

        .dashboard-option-btn:hover {
          border-color: #f5a623;
          color: #f5a623;
        }

        /* ── Content ── */
        .content {
          flex: 1;
          padding: 24px;
          overflow-y: auto;
          background: #f4f5f7;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        ::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }

        ::-webkit-scrollbar-track {
          background: transparent;
        }

        ::-webkit-scrollbar-thumb {
          background: #dbdfe9;
          border-radius: 3px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #c5cbd9;
        }

        .sidebar::-webkit-scrollbar-thumb {
          background: #393945;
        }

        .sidebar::-webkit-scrollbar-thumb:hover {
          background: #474754;
        }

        @media (max-width: 768px) {
          .sidebar {
            position: fixed;
            left: 0;
            top: 0;
            bottom: 0;
            width: 240px !important;
            transform: translateX(-100%);
            transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);
            z-index: 200;
          }

          .sidebar.open {
            transform: translateX(0);
          }

          .sidebar-backdrop {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.4);
            z-index: 190;
          }

          .sidebar-backdrop.show {
            display: block;
          }

          .content {
            padding: 16px;
            gap: 16px;
          }
        }
      `}</style>

      <div className="container">
        {/* Backdrop for mobile */}
        {isMobile && sidebarOpen && (
          <div className="sidebar-backdrop show" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Sidebar */}
        <aside className={`sidebar ${isMobile ? (sidebarOpen ? 'open' : '') : (sidebarExpanded ? 'expanded' : 'collapsed')}`}>
          <div className="sidebar-header">
            <div className="logo">
              <img src="/artifism-logo.png" alt="Artifism Logo" className="logo-img" />
              <span>Artifism</span>
            </div>
            <button className="sidebar-collapse-btn" onClick={() => setSidebarExpanded(false)} title="Collapse sidebar">
              <X size={16} />
            </button>
          </div>

          <nav className="sidebar-nav">
            {navItems.map((item, idx) => {
              const IconComponent = item.icon;
              const hasChildren = item.hasChildren;
              const isItemExpanded = expandedNav === idx;
              return (
                <div key={idx} className="nav-item-wrapper">
                  <div
                    className={`nav-item ${idx === activeNav ? 'active' : ''}`}
                    onClick={() => handleNavClick(idx)}
                  >
                    <div className="nav-item-left">
                      <IconComponent className="nav-icon" />
                      <span className="nav-label">{item.label}</span>
                    </div>
                    {hasChildren && (
                      <ChevronRight 
                        className="nav-chevron" 
                        style={{ transform: isItemExpanded ? 'rotate(90deg)' : 'none' }}
                      />
                    )}
                  </div>
                  {item.children && isItemExpanded && sidebarExpanded && (
                    <div className="nav-children">
                      {item.children.map((child: any, cidx: number) => {
                        const isChildActive = pathname === child.href;
                        const childLabel = typeof child === 'string' ? child : child.label;
                        return (
                          <div
                            key={cidx}
                            className={`nav-child ${isChildActive ? 'active' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (typeof child === 'object' && child.href) {
                                router.push(child.href);
                              }
                            }}
                            style={{ cursor: 'pointer' }}
                          >
                            {childLabel}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </aside>

        {/* Main Area */}
        <main className="main">
          <header className="topbar">
            {(isMobile || !sidebarExpanded) && (
              <button 
                className="topbar-toggle-btn" 
                onClick={() => {
                  if (isMobile) {
                    setSidebarOpen(true);
                  } else {
                    setSidebarExpanded(true);
                  }
                }} 
                title="Expand sidebar"
              >
                <Menu size={20} />
              </button>
            )}
            <div className="topbar-links">
              <a className="topbar-link" href="#">
                <ExternalLink size={14} style={{ marginRight: '6px' }} />
                <span>Visit Site</span>
              </a>
              <a className="topbar-link" href="#">
                <Users size={14} style={{ marginRight: '6px' }} />
                <span>Customer Panel</span>
              </a>
              <a className="topbar-link" href="#">
                <Sparkles size={14} style={{ marginRight: '6px' }} />
                <span>Quick Links</span>
              </a>
            </div>

            <div className="topbar-controls">
              <button className="language-btn">
                <span>🇬🇧</span>
              </button>
              <button className="settings-icon-btn">
                <Settings size={18} />
              </button>
              <button className="dashboard-option-btn">
                <Settings size={14} style={{ marginRight: '6px' }} />
                <span>Dashboard Option</span>
                <ChevronDown size={14} style={{ marginLeft: '6px' }} />
              </button>
            </div>
          </header>

          <div className="content">
            {children}
          </div>
        </main>
      </div>
    </>
  );
}
