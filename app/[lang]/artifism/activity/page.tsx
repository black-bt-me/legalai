"use client";

import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import ArtifismLayout from '@/components/admin/ArtifismLayout';

const DeleteIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
  </svg>
);

export default function ActivityPage() {
  const router = useRouter();
  const pathname = usePathname();
  const [filterType, setFilterType] = useState('ALL');
  const [expandedMenu, setExpandedMenu] = useState<string | null>(pathname.includes('activity') ? 'Personnel' : null);
  const [activity, setActivity] = useState([
    { id: 1, type: 'LOGIN', description: 'Login successful', user: 'admin', browser: 'Chrome 144.0.0.0', platform: 'Windows', ip: '197.202.239.99', createdAt: '24-01-2026 05:03 AM' },
    { id: 2, type: 'LOGIN', description: 'Login successful', user: 'admin', browser: 'Chrome 144.0.0.0', platform: 'Android', ip: '41.200.1.134', createdAt: '24-01-2026 05:20 AM' },
    { id: 3, type: 'LOGOUT', description: 'Logout successful', user: 'admin', browser: 'Chrome 144.0.0.0', platform: 'Android', ip: '41.200.1.134', createdAt: '24-01-2026 05:23 AM' },
    { id: 4, type: 'LOGIN', description: 'Login successful', user: 'Ff LI', browser: 'Chrome 144.0.0.0', platform: 'Android', ip: '41.200.1.134', createdAt: '24-01-2026 05:25 AM' },
    { id: 5, type: 'LOGIN', description: 'Login successful', user: 'admin', browser: 'Chrome 143.0.0.0', platform: 'Windows', ip: '41.200.1.134', createdAt: '24-01-2026 07:47 PM' },
    { id: 6, type: 'LOGOUT', description: 'Logout successful', user: 'admin', browser: 'Chrome 143.0.0.0', platform: 'Windows', ip: '41.200.1.134', createdAt: '24-01-2026 07:48 PM' },
    { id: 7, type: 'LOGIN', description: 'Incorrect user', user: 'Blaine Keller', browser: 'Chrome 143.0.0.0', platform: 'Windows', ip: '41.200.1.134', createdAt: '24-01-2026 07:49 PM' },
    { id: 8, type: 'LOGIN', description: 'Login successful', user: 'fakhereddine Lemouchi', browser: 'Chrome 143.0.0.0', platform: 'Windows', ip: '41.200.1.134', createdAt: '24-01-2026 07:50 PM' },
    { id: 9, type: 'LOGIN', description: 'Login successful', user: 'admin', browser: 'Chrome 144.0.0.0', platform: 'Windows', ip: '41.108.64.165', createdAt: '24-01-2026 11:53 PM' },
    { id: 10, type: 'LOGIN', description: 'Login successful', user: 'admin', browser: 'Chrome 144.0.0.0', platform: 'Windows', ip: '41.108.64.165', createdAt: '25-01-2026 12:39 AM' },
  ]);

  const navItems = [
    { label: 'Dashboard', href: '/en/artifism' },
    { label: 'Personnel', submenu: [
      { label: 'Users Activity', href: '/en/artifism/activity' },
    ]},
    { label: 'Use Case Templates', href: '/en/artifism/use-cases' },
    { label: 'Chat Templates', href: '/en/artifism/chat-templates' },
    { label: 'AI Features', href: '/en/artifism/ai-features' },
    { label: 'AI Characters', href: '/en/artifism/ai-characters' },
    { label: 'Blogs', href: '/en/artifism/blogs' },
    { label: 'Subscriptions', href: '/en/artifism/subscriptions' },
    { label: 'Marketing', href: '/en/artifism/marketing' },
    { label: 'Menus', href: '/en/artifism/menus' },
    { label: 'Website Setup', href: '/en/artifism/website-setup' },
    { label: 'Media Manager', href: '/en/artifism/media-manager' },
    { label: 'Support Tickets', href: '/en/artifism/support-tickets' },
    { label: 'Configurations', href: '/en/artifism/configurations' },
    { label: 'Tools', href: '/en/artifism/tools' },
    { label: 'Reports', href: '/en/artifism/reports' },
    { label: 'Addon Manager', href: '/en/artifism/addon-manager' },
  ];

  const logoBase64 = 'data:image/png;base64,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';

  const handleDelete = (id: number) => {
    setActivity(activity.filter(item => item.id !== id));
  };

  const filteredActivity = activity;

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
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
          background: #f4f4f4;
          color: #333;
        }

        .container {
          display: flex;
          height: 100vh;
          overflow: hidden;
          position: relative;
        }

        .sidebar {
          width: 280px;
          background: #1e1e2d;
          color: white;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
          border-right: 1px solid #2a2a3d;
          position: fixed;
          left: 0;
          top: 0;
          height: 100vh;
          z-index: 100;
        }

        .sidebar-header {
          padding: 15px 20px;
          border-bottom: 1px solid #2a2a3d;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
          flex: 1;
          font-weight: 700;
          font-size: 16px;
        }

        .logo-icon {
          width: 40px;
          height: 40px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          overflow: hidden;
        }

        .logo-icon img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          padding: 4px;
        }

        .sidebar-nav {
          flex: 1;
          padding: 15px 0;
          overflow-y: auto;
        }

        .nav-item {
          padding: 12px 20px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #999;
          font-size: 13px;
          border-left: 3px solid transparent;
          margin-left: 0;
        }

        .nav-item:hover {
          background: rgba(255, 255, 255, 0.05);
          color: white;
        }

        .nav-item.active {
          background: rgba(245, 166, 35, 0.15);
          color: #f5a623;
          border-left-color: #f5a623;
          font-weight: 500;
        }

        .main {
          flex: 1;
          display: flex;
          flex-direction: column;
          background: white;
          margin-left: 280px;
          position: relative;
          z-index: 5;
        }

        .topbar {
          height: 60px;
          background: white;
          border-bottom: 1px solid #e5e5e5;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          padding: 0 30px;
          gap: 30px;
        }

        .topbar-links {
          display: flex;
          gap: 25px;
          align-items: center;
          margin-right: auto;
        }

        .topbar-link {
          color: #666;
          font-size: 13px;
          text-decoration: none;
          cursor: pointer;
          transition: color 0.3s ease;
        }

        .topbar-link:hover {
          color: #f5a623;
        }

        .dropdown-btn {
          padding: 6px 12px;
          background: #f9f9f9;
          border: 1px solid #ddd;
          border-radius: 4px;
          cursor: pointer;
          font-size: 12px;
          color: #666;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 6px;
          font-weight: 500;
        }

        .dropdown-btn:hover {
          border-color: #f5a623;
          color: #f5a623;
          background: #fafafa;
        }

        .content {
          flex: 1;
          padding: 30px;
          overflow-y: auto;
          background: #f4f4f4;
        }

        .page-title {
          font-size: 24px;
          font-weight: 700;
          color: #1e1e2d;
          margin-bottom: 8px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .page-title::before {
          display: inline-block;
          width: 4px;
          height: 28px;
          background: #f5a623;
          border-radius: 2px;
        }

        .table-container {
          background: white;
          border: 1px solid #e8e8e8;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
        }

        .table {
          width: 100%;
          border-collapse: collapse;
        }

        .table thead {
          background: #f9f9f9;
          border-bottom: 1px solid #e8e8e8;
        }

        .table th {
          padding: 16px;
          text-align: left;
          font-size: 13px;
          font-weight: 600;
          color: #666;
        }

        .table td {
          padding: 16px;
          border-bottom: 1px solid #f0f0f0;
          font-size: 13px;
          color: #333;
        }

        .table tbody tr:hover {
          background: #f9f9f9;
        }

        .delete-icon-btn {
          background: none;
          border: none;
          color: #999;
          cursor: pointer;
          transition: color 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 6px;
        }
        .delete-icon-btn:hover {
          color: #333;
        }
      `}</style>

      <ArtifismLayout>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h1 className="page-title" style={{ margin: 0 }}>Users Activity</h1>
              <button className="filter-btn" style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', background: 'white', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer', fontSize: '13px', fontWeight: 600, color: '#666' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
                Filter
              </button>
            </div>

            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Description</th>
                    <th>User</th>
                    <th>Browser</th>
                    <th>Platform</th>
                    <th>IP</th>
                    <th>Created at</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredActivity.map((item: any) => (
                    <tr key={item.id}>
                      <td>
                        <span style={{ color: '#666', fontSize: '13px' }}>
                          {item.type}
                        </span>
                      </td>
                      <td>{item.description}</td>
                      <td><strong>{item.user}</strong></td>
                      <td>{item.browser}</td>
                      <td>{item.platform}</td>
                      <td>{item.ip}</td>
                      <td>{item.createdAt}</td>
                      <td>
                        <button
                          className="delete-icon-btn"
                          onClick={() => handleDelete(item.id)}
                        >
                          <DeleteIcon />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
      </ArtifismLayout>
    </>
  );
}
