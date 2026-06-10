"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ArtifismLayout from '@/components/admin/ArtifismLayout';

const SortIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#ccc' }}>
    <path d="M7 15l5 5 5-5"></path>
    <path d="M7 9l5-5 5 5"></path>
  </svg>
);

const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
  </svg>
);

const DeleteIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
  </svg>
);

const BotAvatar = () => (
  <div style={{
    width: '40px',
    height: '40px',
    borderRadius: '8px',
    background: 'linear-gradient(135deg, #1e1e2d 0%, #2b2b40 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#f5a623',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    border: '1px solid rgba(255,255,255,0.05)'
  }}>
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 8V4H8"></path>
      <rect width="16" height="12" x="4" y="8" rx="2"></rect>
      <path d="M2 14h2"></path>
      <path d="M20 14h2"></path>
      <path d="M15 13v2"></path>
      <path d="M9 13v2"></path>
    </svg>
  </div>
);

const DEFAULT_ASSISTANTS = [
  {
    id: 1,
    categoryName: 'Free Chat Bot',
    name: 'Genie',
    message: 'Hey, my name is Genie. How can I help you today?',
    role: 'AI Assistant',
    status: 'Active',
    isDefault: 'Yes',
    createdAt: '20-01-2026'
  }
];

export default function ChatAssistantsPage() {
  const router = useRouter();
  const [assistants, setAssistants] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('chat_assistants');
    if (saved) {
      setAssistants(JSON.parse(saved));
    } else {
      setAssistants(DEFAULT_ASSISTANTS);
      localStorage.setItem('chat_assistants', JSON.stringify(DEFAULT_ASSISTANTS));
    }
  }, []);

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this assistant?')) {
      const updated = assistants.filter(item => item.id !== id);
      setAssistants(updated);
      localStorage.setItem('chat_assistants', JSON.stringify(updated));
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
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
          background: #f4f4f4;
          color: #333;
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
          content: "";
          display: inline-block;
          width: 4px;
          height: 28px;
          background: #f5a623;
          border-radius: 2px;
        }

        .action-bar {
          display: flex;
          gap: 12px;
          margin-bottom: 20px;
          align-items: center;
        }

        .action-btn {
          padding: 8px 16px;
          background: #f5a623;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .action-btn:hover {
          background: #e59600;
        }

        .filter-btn {
          padding: 8px 16px;
          border: 1px solid #ddd;
          background: white;
          border-radius: 4px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .filter-btn:hover {
          border-color: #f5a623;
          color: #f5a623;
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
          text-transform: capitalize;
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

        .badge-status {
          display: inline-block;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 600;
          background: #e1f5fe;
          color: #0288d1;
        }

        .badge-status.active {
          background: #e8f5e9;
          color: #2e7d32;
        }

        .badge-default {
          display: inline-block;
          padding: 4px 12px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 600;
          background: transparent;
          border: 1px solid #ddd;
          color: #666;
        }

        .badge-default.yes {
          border-color: #2e7d32;
          color: #2e7d32;
        }

        .action-icon-btn {
          padding: 6px;
          background: white;
          border: 1px solid #ddd;
          border-radius: 4px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          margin-right: 6px;
          color: #666;
        }

        .action-icon-btn:hover {
          background: #f9f9f9;
        }

        .action-icon-btn.delete {
          color: #dc3545;
          border-color: #dc3545;
        }

        .action-icon-btn.delete:hover {
          background: #dc3545;
          color: white;
        }

        .pagination {
          display: flex;
          gap: 10px;
          justify-content: flex-end;
          margin-top: 20px;
          padding-top: 15px;
        }

        .page-info {
          font-size: 12px;
          color: #666;
          margin-right: auto;
        }

        .page-btn {
          padding: 6px 12px;
          border: 1px solid #ddd;
          background: white;
          border-radius: 4px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .page-btn:hover {
          border-color: #f5a623;
          color: #f5a623;
        }

        .page-btn.active {
          background: #f5a623;
          color: white;
          border-color: #f5a623;
        }
      `}</style>

      <ArtifismLayout>
        <div className="content">
          <div style={{ marginBottom: '20px' }}>
            <h1 className="page-title">Chat Assistants</h1>
            <div style={{ fontSize: '13px', color: '#666', paddingLeft: '16px', marginTop: '4px' }}>
              <span style={{ fontWeight: 600, color: '#333' }}>All</span> ({assistants.length}) | <span style={{ color: '#f5a623' }}>Active</span> ({assistants.filter(a => a.status === 'Active').length})
            </div>
          </div>

          <div className="action-bar">
            <button className="action-btn" onClick={() => router.push('/en/artifism/chat-assistants/create')}>
              + Add Chat Assistant
            </button>
            <button className="filter-btn">🔽 Export</button>
            <button className="filter-btn">🔍 Filter</button>
          </div>

          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th style={{ width: '40px' }}>
                    <input type="checkbox" />
                  </th>
                  <th>Picture</th>
                  <th>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      Category Name <SortIcon />
                    </div>
                  </th>
                  <th>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      Name <SortIcon />
                    </div>
                  </th>
                  <th>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      Message <SortIcon />
                    </div>
                  </th>
                  <th>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      Role <SortIcon />
                    </div>
                  </th>
                  <th>Status</th>
                  <th>Default</th>
                  <th>Created At</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {assistants.map((item) => (
                  <tr key={item.id}>
                    <td><input type="checkbox" /></td>
                    <td><BotAvatar /></td>
                    <td>{item.categoryName}</td>
                    <td><strong>{item.name}</strong></td>
                    <td>{item.message}</td>
                    <td>{item.role}</td>
                    <td>
                      <span className={`badge-status ${item.status === 'Active' ? 'active' : ''}`}>{item.status}</span>
                    </td>
                    <td>
                      <span className={`badge-default ${item.isDefault === 'Yes' ? 'yes' : ''}`}>{item.isDefault}</span>
                    </td>
                    <td>{item.createdAt}</td>
                    <td>
                      <button className="action-icon-btn"><EditIcon /></button>
                      <button className="action-icon-btn delete" onClick={() => handleDelete(item.id)}>
                        <DeleteIcon />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <span className="page-info">Showing 1 to {assistants.length} of {assistants.length} entries</span>
            <button className="page-btn">Previous</button>
            <button className="page-btn active">1</button>
            <button className="page-btn">Next</button>
          </div>
        </div>
      </ArtifismLayout>
    </>
  );
}
