"use client";

import { useState } from 'react';
import ArtifismLayout from '@/components/admin/ArtifismLayout';

const SortIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#ccc' }}>
    <path d="M7 15l5 5 5-5"></path>
    <path d="M7 9l5-5 5 5"></path>
  </svg>
);

export default function ImagePage() {
  const [items, setItems] = useState<any[]>([
    {
      id: 1,
      thumbnail: '🌅',
      thumbnailBg: 'linear-gradient(135deg, #FF9A9E 0%, #FECFEF 99%, #FECFEF 100%)',
      title: 'Modern Corporate Law Firm Conference Room',
      creator: 'admin',
      resolution: '1024x1024',
      model: 'DALL-E 3',
      createdAt: '2026-06-08 03:22 PM'
    },
    {
      id: 2,
      thumbnail: '⚖️',
      thumbnailBg: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
      title: 'Scales of Justice Concept Art - Glassmorphism',
      creator: 'test@legalai.vip',
      resolution: '1024x1024',
      model: 'Midjourney v6',
      createdAt: '2026-06-07 11:10 AM'
    },
    {
      id: 3,
      thumbnail: '🏛️',
      thumbnailBg: 'linear-gradient(135deg, #fdfcfb 0%, #e2d1c3 100%)',
      title: 'Neo-Classical Supreme Court Facade in Sunset',
      creator: 'admin',
      resolution: '1024x1024',
      model: 'DALL-E 3',
      createdAt: '2026-06-05 04:45 PM'
    },
    {
      id: 4,
      thumbnail: '📑',
      thumbnailBg: 'linear-gradient(135deg, #cfd9df 0%, #e2ebf0 100%)',
      title: 'Abstract Legal Document and Stamp Illustration',
      creator: 'Karim Merzouk',
      resolution: '800x800',
      model: 'Stable Diffusion XL',
      createdAt: '2026-06-04 09:12 AM'
    }
  ]);

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this image?')) {
      setItems(items.filter(item => item.id !== id));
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
          justify-content: flex-end;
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

        .thumbnail-container {
          width: 48px;
          height: 48px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.1);
        }

        .empty-row {
          text-align: center;
          color: #999;
          padding: 30px !important;
          font-size: 13px;
        }

        .badge-model {
          background: #ede7f6;
          color: #5e35b1;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 600;
        }

        .delete-btn {
          background: none;
          border: none;
          color: #f44336;
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
          padding: 4px 8px;
          border-radius: 4px;
          transition: background 0.2s;
        }

        .delete-btn:hover {
          background: rgba(244, 67, 54, 0.05);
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
      `}</style>

      <ArtifismLayout>
        <div className="content">
          <div style={{ marginBottom: '20px' }}>
            <h1 className="page-title">Image</h1>
            <div style={{ fontSize: '13px', color: '#666', paddingLeft: '16px', marginTop: '4px' }}>
              <span style={{ fontWeight: 600, color: '#333' }}>All</span> ({items.length})
            </div>
          </div>

          <div className="action-bar">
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
                  <th>Image</th>
                  <th>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      Title <SortIcon />
                    </div>
                  </th>
                  <th>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      Creator <SortIcon />
                    </div>
                  </th>
                  <th>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      Resolution <SortIcon />
                    </div>
                  </th>
                  <th>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      Model <SortIcon />
                    </div>
                  </th>
                  <th>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      Created At <SortIcon />
                    </div>
                  </th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="empty-row">
                      No data available in table
                    </td>
                  </tr>
                ) : (
                  items.map((item) => (
                    <tr key={item.id}>
                      <td><input type="checkbox" /></td>
                      <td>
                        <div className="thumbnail-container" style={{ background: item.thumbnailBg }}>
                          {item.thumbnail}
                        </div>
                      </td>
                      <td><strong>{item.title}</strong></td>
                      <td>{item.creator}</td>
                      <td>{item.resolution}</td>
                      <td><span className="badge-model">{item.model}</span></td>
                      <td>{item.createdAt}</td>
                      <td>
                        <button className="delete-btn" onClick={() => handleDelete(item.id)}>Delete</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <span className="page-info">Showing {items.length > 0 ? 1 : 0} to {items.length} of {items.length} entries</span>
            <button className="page-btn">Previous</button>
            <button className="page-btn">Next</button>
          </div>
        </div>
      </ArtifismLayout>
    </>
  );
}
