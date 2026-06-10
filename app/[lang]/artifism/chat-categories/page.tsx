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

const DEFAULT_CATEGORIES = [
  { id: 1, name: 'Others', description: 'Not having been sorted into a category.' },
  { id: 2, name: 'Premium Chat Bot', description: "Premium Chat Bot's Description" },
  { id: 3, name: 'Professional Chat Bot', description: "Professional Chat Bot's Description" },
  { id: 4, name: 'Standard Chat Bot', description: "Standard Chat Bot's Description" },
  { id: 5, name: 'Free Chat Bot', description: "Free Chat Bot's Description" },
];

export default function ChatCategoriesPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('chat_categories');
    if (saved) {
      setCategories(JSON.parse(saved));
    } else {
      setCategories(DEFAULT_CATEGORIES);
      localStorage.setItem('chat_categories', JSON.stringify(DEFAULT_CATEGORIES));
    }
  }, []);

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this category?')) {
      const updated = categories.filter(item => item.id !== id);
      setCategories(updated);
      localStorage.setItem('chat_categories', JSON.stringify(updated));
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
            <h1 className="page-title">Chat Categories</h1>
            <div style={{ fontSize: '13px', color: '#666', paddingLeft: '16px', marginTop: '4px' }}>
              <span style={{ fontWeight: 600, color: '#333' }}>All</span> ({categories.length})
            </div>
          </div>

          <div className="action-bar">
            <button className="action-btn" onClick={() => router.push('/en/artifism/chat-categories/create')}>
              + Add Chat Category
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
                  <th>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      Name <SortIcon />
                    </div>
                  </th>
                  <th>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      Description <SortIcon />
                    </div>
                  </th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((item) => (
                  <tr key={item.id}>
                    <td><input type="checkbox" /></td>
                    <td><strong>{item.name}</strong></td>
                    <td>{item.description}</td>
                    <td>
                      <button className="action-icon-btn"><EditIcon /></button>
                      {item.name !== 'Others' && (
                        <button className="action-icon-btn delete" onClick={() => handleDelete(item.id)}>
                          <DeleteIcon />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <span className="page-info">Showing 1 to {categories.length} of {categories.length} entries</span>
            <button className="page-btn">Previous</button>
            <button className="page-btn active">1</button>
            <button className="page-btn">Next</button>
          </div>
        </div>
      </ArtifismLayout>
    </>
  );
}
