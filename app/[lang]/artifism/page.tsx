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
  UserPlus,
  ShoppingCart,
  CircleDollarSign,
  Code2,
  FileText,
  Image,
  FileSignature,
  CreditCard,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Sparkles,
  X,
  Search,
  Edit,
  Trash2,
  LogIn,
  Plus,
  Download,
  Filter,
  CheckCircle,
  Check
} from 'lucide-react';

export default function ArtifismPage() {
  const router = useRouter();
  const pathname = usePathname();
  const [activeNav, setActiveNav] = useState(0);
  const [activeSubNav, setActiveSubNav] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<'dashboard' | 'add-user' | 'all-users'>('dashboard');
  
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

  const [users, setUsers] = useState([
    { id: 1, name: 'Sidahmed Belkadi', email: 'saelkadi@wessini.co', role: 'USER', status: 'Active', registered: '01-05-2026 12:59 AM' },
    { id: 2, name: 'Test Account', email: 'test@legalai.vip', role: 'USER', status: 'Active', registered: '24-02-2026 06:33 AM' },
    { id: 3, name: 'Karim Merzouk', email: 'ok_merzouk@csl.dz', role: 'USER', status: 'Active', registered: '16-02-2026 05:29 AM' },
    { id: 4, name: 'fakhereddine Lemouchi', email: 'fakhereddine@tuta.io', role: 'USER', status: 'Active', registered: '24-01-2026 07:50 PM' },
    { id: 5, name: 'Ff Ll', email: 'fffffggg@fg.gf', role: 'USER', status: 'Active', registered: '24-01-2026 05:25 AM' },
    { id: 6, name: 'Blaine Keller', email: 'user@techvill.net', role: 'USER', status: 'Active', registered: '24-01-2026 05:03 AM' },
    { id: 7, name: 'admin', email: 'admin@email.com', role: 'ADMIN', status: 'Active', registered: '24-01-2026 05:03 AM' }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'User',
    status: 'Active',
    picture: null as File | null,
    sendEmail: false
  });

  const [editingUserId, setEditingUserId] = useState<number | null>(null);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/en/artifism' },
    { label: 'Personnel', icon: Users, hasChildren: true, children: [
      { label: 'Users Activity', href: '/en/artifism/activity' },
      { label: 'Add User' },
      { label: 'All Users' }
    ]},
    { label: 'Use Case Templates', icon: ClipboardList, hasChildren: true },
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

  const stats = [
    { icon: UserPlus, value: users.length.toString(), label: 'USERS (LAST 30 DAYS)', trend: users.length > 7 ? `( ↗ +${((users.length - 7) / 7 * 100).toFixed(0)}%)` : '( ↘ -100%)' },
    { icon: ShoppingCart, value: '0', label: 'SUBSCRIPTIONS (LAST 30 DAYS)' },
    { icon: CircleDollarSign, value: '$0', label: 'TOTAL INCOME (LAST 30 DAYS)' },
    { icon: Code2, value: '0', label: 'GENERATED CODES (LAST 30 DAYS)' },
    { icon: FileText, value: '0', label: 'GENERATED DOCUMENTS (LAST 30 DAYS)' },
    { icon: Image, value: '0', label: 'GENERATED IMAGES (LAST 30 DAYS)' },
    { icon: FileSignature, value: '0', label: 'GENERATED WORDS (LAST 30 DAYS)' },
    { icon: CreditCard, value: '0', label: 'TRANSACTIONS (LAST 30 DAYS)' },
    { icon: MessageSquare, value: '0', label: 'TOTAL CHAT GENERATED (LAST 30 DAYS)' },
  ];

  const handleNavClick = (idx: number) => {
    setActiveNav(idx);
    if (!sidebarExpanded) {
      setSidebarExpanded(true);
    }
    const item = navItems[idx];
    if (item.hasChildren) {
      setExpandedNav(expandedNav === idx ? null : idx);
    } else {
      if (item.href) {
        router.push(item.href);
      } else if (idx === 0) {
        setActiveView('dashboard');
        setActiveSubNav(null);
      }
    }
  };

  const handleSubNavClick = (child: string) => {
    setActiveSubNav(child);
    if (child === 'Add User') {
      setEditingUserId(null);
      setFormData({
        name: '',
        email: '',
        password: '',
        role: 'User',
        status: 'Active',
        picture: null,
        sendEmail: false
      });
      setActiveView('add-user');
    } else if (child === 'All Users') {
      setActiveView('all-users');
    }
  };

  const handleEditClick = (user: typeof users[0]) => {
    setEditingUserId(user.id);
    setFormData({
      name: user.name,
      email: user.email,
      password: '',
      role: user.role === 'ADMIN' ? 'Admin' : 'User',
      status: user.status,
      picture: null,
      sendEmail: false
    });
    setActiveView('add-user');
    setActiveSubNav('Add User');
  };

  const handleDeleteClick = (userId: number) => {
    if (confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(u => u.id !== userId));
      setNotification({ type: 'success', message: 'User deleted successfully!' });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      setNotification({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }

    if (editingUserId !== null) {
      setUsers(users.map(u => u.id === editingUserId ? {
        ...u,
        name: formData.name,
        email: formData.email,
        role: formData.role.toUpperCase(),
        status: formData.status
      } : u));
      setNotification({ type: 'success', message: 'User updated successfully!' });
    } else {
      const now = new Date();
      const pad = (n: number) => n.toString().padStart(2, '0');
      const formattedDate = `${pad(now.getDate())}-${pad(now.getMonth() + 1)}-${now.getFullYear()}`;
      
      let hours = now.getHours();
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12;
      const formattedTime = `${pad(hours)}:${pad(now.getMinutes())} ${ampm}`;
      const registeredStr = `${formattedDate} ${formattedTime}`;

      const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name: formData.name,
        email: formData.email,
        role: formData.role.toUpperCase(),
        status: formData.status,
        registered: registeredStr
      };

      setUsers([...users, newUser]);
      setNotification({ type: 'success', message: 'User created successfully!' });
    }

    setActiveView('all-users');
    setActiveSubNav('All Users');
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

        /* ── Stats Grid ── */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .stat-card {
          background: #ffffff;
          border: 1px solid #eff2f5;
          border-radius: 8px;
          padding: 20px 24px;
          display: flex;
          align-items: center;
          gap: 16px;
          transition: border-color 0.15s, box-shadow 0.15s;
        }

        .stat-card:hover {
          border-color: #e1e3ea;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
        }

        .stat-icon-wrapper {
          color: #f5a623;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .stat-icon-wrapper svg {
          width: 32px;
          height: 32px;
          stroke-width: 1.5;
        }

        .stat-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
        }

        .stat-value-row {
          display: flex;
          align-items: baseline;
          gap: 8px;
          flex-wrap: wrap;
        }

        .stat-value {
          font-size: 24px;
          font-weight: 700;
          color: #181c32;
          line-height: 1.1;
        }

        .stat-trend {
          font-size: 11.5px;
          font-weight: 600;
          color: #f1416c;
          white-space: nowrap;
        }

        .stat-label {
          font-size: 11px;
          font-weight: 600;
          color: #a1a5b7;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        /* ── Charts ── */
        .charts-section {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .chart-card {
          background: #ffffff;
          border: 1px solid #eff2f5;
          border-radius: 8px;
          padding: 24px;
        }

        .chart-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
          flex-wrap: wrap;
          gap: 12px;
        }

        .chart-title {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .chart-title-bar {
          width: 3px;
          height: 18px;
          background: #f5a623;
          border-radius: 2px;
        }

        .chart-header h3 {
          font-size: 14px;
          font-weight: 600;
          color: #181c32;
          margin: 0;
        }

        .chart-legend {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 11px;
          color: #7e8299;
          font-weight: 500;
        }

        .legend-color {
          width: 8px;
          height: 8px;
          border-radius: 2px;
        }

        .chart-container {
          width: 100%;
          height: 220px;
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

        @media (max-width: 1200px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .charts-section {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
          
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
                        const isChildActive = activeSubNav === child.label;
                        const childLabel = typeof child === 'string' ? child : child.label;
                        return (
                          <div
                            key={cidx}
                            className={`nav-child ${isChildActive ? 'active' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (typeof child === 'object' && child.href) {
                                router.push(child.href);
                              } else {
                                handleSubNavClick(childLabel);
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

          {notification && (
            <div style={{
              position: 'fixed',
              top: '24px',
              right: '24px',
              backgroundColor: notification.type === 'success' ? '#e8fff3' : '#fff5f8',
              color: notification.type === 'success' ? '#50cd89' : '#f1416c',
              border: `1px solid ${notification.type === 'success' ? '#50cd89' : '#f1416c'}`,
              padding: '12px 24px',
              borderRadius: '8px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: '600',
              fontSize: '13px',
              animation: 'fadeIn 0.2s ease-out'
            }}>
              <CheckCircle size={16} />
              {notification.message}
            </div>
          )}

          <div className="content">
            {activeView === 'dashboard' && (
              <>
                <div className="stats-grid">
                  {stats.map((stat, idx) => {
                    const StatIcon = stat.icon;
                    return (
                      <div key={idx} className="stat-card">
                        <div className="stat-icon-wrapper">
                          <StatIcon />
                        </div>
                        <div className="stat-info">
                          <div className="stat-value-row">
                            <span className="stat-value">{stat.value}</span>
                            {stat.trend && (
                              <span className="stat-trend">{stat.trend}</span>
                            )}
                          </div>
                          <div className="stat-label">{stat.label}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="charts-section">
                  <div className="chart-card">
                    <div className="chart-header">
                      <div className="chart-title">
                        <div className="chart-title-bar"></div>
                        <h3>Total New Users</h3>
                      </div>
                      <div className="chart-legend">
                        <div className="legend-item">
                          <div className="legend-color" style={{ backgroundColor: '#f5a623' }}></div>
                          <span>Total New Registered Users</span>
                        </div>
                      </div>
                    </div>
                    <div className="chart-container">
                      <svg viewBox="0 0 500 280" style={{ width: '100%', height: '100%' }}>
                        {[1, 2, 3, 4].map((i) => (
                          <line key={`h${i}`} x1="50" x2="480" y1={230 - i * 50} y2={230 - i * 50} stroke="#f1f2f5" strokeDasharray="2,2" strokeWidth="0.5" />
                        ))}
                        <rect x="80" y="90" width="80" height="140" fill="#f5a623" rx="2" />
                        <rect x="230" y="160" width="80" height="70" fill="#f5a623" rx="2" />
                        <rect x="380" y="200" width="80" height="30" fill="#f5a623" rx="2" />
                        <text x="120" y="255" textAnchor="middle" fontSize="11" fill="#a1a5b7" fontWeight="500">January</text>
                        <text x="270" y="255" textAnchor="middle" fontSize="11" fill="#a1a5b7" fontWeight="500">February</text>
                        <text x="420" y="255" textAnchor="middle" fontSize="11" fill="#a1a5b7" fontWeight="500">April</text>
                        <line x1="50" y1="230" x2="50" y2="20" stroke="#e1e3ea" strokeWidth="0.5" />
                        <line x1="50" y1="230" x2="480" y2="230" stroke="#e1e3ea" strokeWidth="0.5" />
                        {['0', '0.5', '1.0', '1.5', '2.0', '2.5', '3.0', '3.5', '4.0'].map((val, i) => (
                          <text key={`y${i}`} x="42" y={233 - i * 25} textAnchor="end" fontSize="10" fill="#a1a5b7" fontWeight="500">{val}</text>
                        ))}
                      </svg>
                    </div>
                  </div>

                  <div className="chart-card">
                    <div className="chart-header">
                      <div className="chart-title">
                        <div className="chart-title-bar"></div>
                        <h3>SALES PER DAY</h3>
                      </div>
                      <div className="chart-legend">
                        <div className="legend-item">
                          <div className="legend-color" style={{ backgroundColor: '#a855f7' }}></div>
                          <span>Apr 2026</span>
                        </div>
                        <div className="legend-item">
                          <div className="legend-color" style={{ backgroundColor: '#06b6d4' }}></div>
                          <span>May 2026</span>
                        </div>
                        <div className="legend-item">
                          <div className="legend-color" style={{ backgroundColor: '#f5a623' }}></div>
                          <span>Jun 2026</span>
                        </div>
                      </div>
                    </div>
                    <div className="chart-container">
                      <svg viewBox="0 0 500 280" style={{ width: '100%', height: '100%' }}>
                        {[1, 2, 3, 4].map((i) => (
                          <line key={`v${i}`} x1="50" x2="480" y1={230 - i * 50} y2={230 - i * 50} stroke="#f1f2f5" strokeDasharray="2,2" strokeWidth="0.5" />
                        ))}
                        <polyline points="50,220 80,220 110,220 140,220 170,220 200,220 230,220 260,220 290,220 320,220 350,220 380,220 410,220 440,220 470,220" fill="none" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" />
                        <polyline points="50,222 80,222 110,222 140,222 170,222 200,222 230,222 260,222 290,222 320,222 350,222 380,222 410,222 440,222 470,222" fill="none" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
                        <polyline points="50,224 80,224 110,224 140,224 170,224 200,224 230,224 260,224 290,224 320,224 350,224 380,224 410,224 440,224 470,224" fill="none" stroke="#f5a623" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
                        <line x1="50" y1="230" x2="50" y2="20" stroke="#e1e3ea" strokeWidth="0.5" />
                        <line x1="50" y1="230" x2="480" y2="230" stroke="#e1e3ea" strokeWidth="0.5" />
                        {[1, 5, 10, 15, 20, 25, 30, 31].map((day) => (
                          <text key={`d${day}`} x={50 + (day * 13)} y="255" textAnchor="middle" fontSize="10" fill="#a1a5b7" fontWeight="500">{day}</text>
                        ))}
                      </svg>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeView === 'add-user' && (
              <div style={{ maxWidth: '800px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', borderLeft: '4px solid #f5a623', paddingLeft: '12px', marginBottom: '24px' }}>
                  <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#1e1e2d', margin: 0 }}>
                    Users &gt;&gt; {editingUserId ? 'Edit User' : 'Create User'}
                  </h2>
                </div>

                <div style={{ background: '#fff', borderRadius: '8px', border: '1px solid #eff2f5', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.01)' }}>
                  <div style={{ display: 'flex', background: '#3f4254', borderBottom: '1px solid #eff2f5', height: '48px', position: 'relative' }}>
                    <div style={{
                      backgroundColor: '#fff',
                      color: '#1e1e2d',
                      fontWeight: '700',
                      fontSize: '12px',
                      padding: '0 24px',
                      display: 'flex',
                      alignItems: 'center',
                      borderTopRightRadius: '6px',
                      borderTopLeftRadius: '6px',
                      height: '48px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      User Information
                    </div>
                  </div>

                  <form onSubmit={handleFormSubmit} style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#3f4254', marginBottom: '8px' }}>
                        Name<span style={{ color: '#f1416c' }}>*</span>
                      </label>
                      <input 
                        type="text" 
                        value={formData.name} 
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                        placeholder="Name" 
                        style={{ width: '100%', height: '40px', border: '1px solid #e1e3ea', borderRadius: '6px', padding: '0 12px', fontSize: '13px', outline: 'none' }} 
                        required 
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#3f4254', marginBottom: '8px' }}>
                        Email<span style={{ color: '#f1416c' }}>*</span>
                      </label>
                      <input 
                        type="email" 
                        value={formData.email} 
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
                        placeholder="Email" 
                        style={{ width: '100%', height: '40px', border: '1px solid #e1e3ea', borderRadius: '6px', padding: '0 12px', fontSize: '13px', outline: 'none' }} 
                        required 
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#3f4254', marginBottom: '8px' }}>
                        Password<span style={{ color: '#f1416c' }}>*</span>
                      </label>
                      <input 
                        type="password" 
                        value={formData.password} 
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })} 
                        placeholder="•••••" 
                        style={{ width: '100%', height: '40px', border: '1px solid #e1e3ea', borderRadius: '6px', padding: '0 12px', fontSize: '13px', outline: 'none' }} 
                        required={!editingUserId} 
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#3f4254', marginBottom: '8px' }}>
                        Role<span style={{ color: '#f1416c' }}>*</span>
                      </label>
                      <select 
                        value={formData.role} 
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })} 
                        style={{ width: '100%', height: '40px', border: '1px solid #e1e3ea', borderRadius: '6px', padding: '0 12px', fontSize: '13px', outline: 'none', background: '#fff' }}
                      >
                        <option value="Admin">Admin</option>
                        <option value="User">User</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#3f4254', marginBottom: '8px' }}>
                        Status
                      </label>
                      <select 
                        value={formData.status} 
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })} 
                        style={{ width: '100%', height: '40px', border: '1px solid #e1e3ea', borderRadius: '6px', padding: '0 12px', fontSize: '13px', outline: 'none', background: '#fff' }}
                      >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#3f4254', marginBottom: '8px' }}>
                        Picture
                      </label>
                      <div style={{ display: 'flex', border: '1px solid #e1e3ea', borderRadius: '6px', overflow: 'hidden' }}>
                        <input 
                          type="text" 
                          readOnly 
                          placeholder="Upload image" 
                          value={formData.picture ? formData.picture.name : ''}
                          style={{ flex: 1, height: 40, border: 'none', padding: '0 12px', fontSize: '13px', outline: 'none', background: '#fcfcfd' }}
                        />
                        <label style={{
                          backgroundColor: '#eff2f5',
                          borderLeft: '1px solid #e1e3ea',
                          color: '#3f4254',
                          fontSize: '13px',
                          fontWeight: '500',
                          padding: '0 16px',
                          height: '40px',
                          display: 'flex',
                          alignItems: 'center',
                          cursor: 'pointer'
                        }}>
                          Browse
                          <input 
                            type="file" 
                            accept="image/*" 
                            style={{ display: 'none' }}
                            onChange={(e) => {
                              if (e.target.files && e.target.files[0]) {
                                setFormData({ ...formData, picture: e.target.files[0] });
                              }
                            }}
                          />
                        </label>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                      <input 
                        type="checkbox" 
                        id="sendEmail" 
                        checked={formData.sendEmail} 
                        onChange={(e) => setFormData({ ...formData, sendEmail: e.target.checked })} 
                        style={{ cursor: 'pointer' }}
                      />
                      <label htmlFor="sendEmail" style={{ fontSize: '13px', color: '#5e6278', cursor: 'pointer', userSelect: 'none' }}>
                        Send email to the user
                      </label>
                    </div>

                    <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                      <button 
                        type="button" 
                        onClick={() => { setActiveView('all-users'); setActiveSubNav('All Users'); }}
                        style={{
                          backgroundColor: '#fff',
                          border: '1px solid #e1e3ea',
                          color: '#3f4254',
                          fontWeight: '500',
                          padding: '8px 20px',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '13px'
                        }}
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit" 
                        style={{
                          backgroundColor: '#1e1e2d',
                          color: '#fff',
                          fontWeight: '500',
                          padding: '8px 24px',
                          borderRadius: '6px',
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: '13px'
                        }}
                      >
                        {editingUserId ? 'Save Changes' : 'Create'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {activeView === 'all-users' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '16px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#1e1e2d', margin: 0 }}>Users</h2>
                    <div style={{ fontSize: '13px', color: '#7e8299' }}>
                      <span style={{ color: '#5e6278', fontWeight: '600' }}>All ({users.length})</span> | <span style={{ color: '#50cd89', fontWeight: '600' }}>Active ({users.filter(u => u.status === 'Active').length})</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <button 
                      onClick={() => {
                        setEditingUserId(null);
                        setFormData({
                          name: '',
                          email: '',
                          password: '',
                          role: 'User',
                          status: 'Active',
                          picture: null,
                          sendEmail: false
                        });
                        setActiveView('add-user');
                        setActiveSubNav('Add User');
                      }}
                      style={{
                        backgroundColor: '#f5a623',
                        color: '#1e1e2d',
                        fontWeight: '600',
                        padding: '8px 16px',
                        borderRadius: '6px',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '12.5px'
                      }}
                    >
                      <Plus size={14} /> Add New
                    </button>
                    <button style={{ backgroundColor: '#fff', border: '1px solid #e1e3ea', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12.5px', color: '#3f4254', fontWeight: '500' }}>
                      <Download size={14} /> Export
                    </button>
                    <button style={{ backgroundColor: '#fff', border: '1px solid #e1e3ea', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12.5px', color: '#3f4254', fontWeight: '500' }}>
                      <Filter size={14} /> Filter
                    </button>
                  </div>
                </div>

                <div style={{ background: '#fff', border: '1px solid #eff2f5', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.01)' }}>
                  <div style={{ padding: '16px 20px', borderBottom: '1px solid #eff2f5', display: 'flex', justifyContent: 'flex-end' }}>
                    <div style={{ position: 'relative', width: '240px' }}>
                      <input 
                        type="text" 
                        placeholder="Search users..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ width: '100%', height: '36px', border: '1px solid #e1e3ea', borderRadius: '6px', padding: '0 12px 0 32px', fontSize: '12.5px', outline: 'none' }}
                      />
                      <Search size={14} style={{ position: 'absolute', left: '10px', top: '11px', color: '#a1a5b7' }} />
                    </div>
                  </div>

                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
                      <thead>
                        <tr style={{ background: '#fcfcfd', borderBottom: '1px solid #eff2f5' }}>
                          <th style={{ padding: '14px 20px', width: '40px' }}><input type="checkbox" /></th>
                          <th style={{ padding: '14px 20px', fontSize: '10.5px', fontWeight: '700', color: '#a1a5b7', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Picture</th>
                          <th style={{ padding: '14px 20px', fontSize: '10.5px', fontWeight: '700', color: '#a1a5b7', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Name</th>
                          <th style={{ padding: '14px 20px', fontSize: '10.5px', fontWeight: '700', color: '#a1a5b7', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Role</th>
                          <th style={{ padding: '14px 20px', fontSize: '10.5px', fontWeight: '700', color: '#a1a5b7', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status</th>
                          <th style={{ padding: '14px 20px', fontSize: '10.5px', fontWeight: '700', color: '#a1a5b7', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Registered</th>
                          <th style={{ padding: '14px 20px', fontSize: '10.5px', fontWeight: '700', color: '#a1a5b7', textTransform: 'uppercase', letterSpacing: '0.5px', textAlign: 'right' }}>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.filter(user => 
                          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.email.toLowerCase().includes(searchTerm.toLowerCase())
                        ).map(user => (
                          <tr key={user.id} style={{ borderBottom: '1px solid #f4f5f7' }} className="table-row-hover">
                            <td style={{ padding: '14px 20px' }}><input type="checkbox" /></td>
                            <td style={{ padding: '14px 20px' }}>
                              {user.name === 'admin' ? (
                                <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'linear-gradient(135deg, #f5a623 0%, #ff6b35 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold', fontSize: '13px' }}>
                                  AD
                                </div>
                              ) : (
                                <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: '#f4f5f7', border: '1px solid #e1e3ea', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a1a5b7' }}>
                                  <Users size={16} />
                                </div>
                              )}
                            </td>
                            <td style={{ padding: '14px 20px' }}>
                              <div style={{ fontWeight: '600', color: '#181c32', fontSize: '13px' }}>{user.name}</div>
                              <div style={{ fontSize: '11.5px', color: '#a1a5b7', marginTop: '2px' }}>{user.email}</div>
                            </td>
                            <td style={{ padding: '14px 20px', fontSize: '12px', color: '#5e6278', fontWeight: '500' }}>
                              {user.role}
                            </td>
                            <td style={{ padding: '14px 20px' }}>
                              <span style={{
                                backgroundColor: user.status === 'Active' ? '#e8fff3' : '#fff5f8',
                                color: user.status === 'Active' ? '#50cd89' : '#f1416c',
                                padding: '4px 8px',
                                borderRadius: '4px',
                                fontSize: '11px',
                                fontWeight: '600'
                              }}>
                                {user.status}
                              </span>
                            </td>
                            <td style={{ padding: '14px 20px', fontSize: '12px', color: '#7e8299' }}>{user.registered}</td>
                            <td style={{ padding: '14px 20px', textAlign: 'right' }}>
                              <div style={{ display: 'inline-flex', gap: '8px', justifyContent: 'flex-end', alignItems: 'center' }}>
                                <button title="Login as User" style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#5e6278', display: 'flex', alignItems: 'center', padding: '4px', borderRadius: '4px' }}>
                                  <LogIn size={14} />
                                </button>
                                <button onClick={() => handleEditClick(user)} title="Edit User" style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#f5a623', display: 'flex', alignItems: 'center', padding: '4px', borderRadius: '4px' }}>
                                  <Edit size={14} />
                                </button>
                                <button onClick={() => handleDeleteClick(user.id)} title="Delete User" style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#f1416c', display: 'flex', alignItems: 'center', padding: '4px', borderRadius: '4px' }}>
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                        {users.filter(user => 
                          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.email.toLowerCase().includes(searchTerm.toLowerCase())
                        ).length === 0 && (
                          <tr>
                            <td colSpan={7} style={{ padding: '32px', textAlign: 'center', color: '#a1a5b7', fontSize: '13px' }}>
                              No users found matching "{searchTerm}"
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #eff2f5', fontSize: '12px', color: '#7e8299', flexWrap: 'wrap', gap: '12px' }}>
                    <div>Showing 1 to {users.filter(user => 
                          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.email.toLowerCase().includes(searchTerm.toLowerCase())
                        ).length} of {users.filter(user => 
                          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.email.toLowerCase().includes(searchTerm.toLowerCase())
                        ).length} entries</div>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <button disabled style={{ border: '1px solid #e1e3ea', padding: '4px 8px', borderRadius: '4px', background: '#fff', color: '#dbdfe9', cursor: 'not-allowed', fontSize: '11.5px' }}>Previous</button>
                      <button style={{ border: 'none', padding: '4px 10px', borderRadius: '4px', background: '#f5a623', color: '#1e1e2d', fontWeight: '600', fontSize: '11.5px' }}>1</button>
                      <button disabled style={{ border: '1px solid #e1e3ea', padding: '4px 8px', borderRadius: '4px', background: '#fff', color: '#dbdfe9', cursor: 'not-allowed', fontSize: '11.5px' }}>Next</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
