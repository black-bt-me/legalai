"use client";

import { useState } from 'react';
import ArtifismLayout from '@/components/admin/ArtifismLayout';

const SortIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#ccc' }}>
    <path d="M7 15l5 5 5-5"></path>
    <path d="M7 9l5-5 5 5"></path>
  </svg>
);

export default function TextToVideoPage() {
  const [items, setItems] = useState<any[]>([
    {
      id: 1,
      thumbnail: '🎬',
      thumbnailBg: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
      title: 'Futuristic Courtroom Scene with AI Judge Hologram',
      creator: 'admin',
      resolution: '1920x1080',
      duration: '8s',
      createdAt: '2026-06-09 09:12 AM'
    },
    {
      id: 2,
      thumbnail: '🎥',
      thumbnailBg: 'linear-gradient(135deg, #ff9966 0%, #ff5e62 100%)',
      title: 'Abstract Justice Scale Motion Graphic',
      creator: 'test@legalai.vip',
      resolution: '1920x1080',
      duration: '6s',
      createdAt: '2026-06-07 04:30 PM'
    }
  ]);

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this video?')) {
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

        .video-container {
          width: 64px;
          height: 36px;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          position: relative;
          color: white;
          box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.1);
        }

        .video-play-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 4px;
          opacity: 0.8;
          transition: background 0.2s;
        }

        .video-container:hover .video-play-overlay {
          background: rgba(0, 0, 0, 0.4);
        }

        .empty-row {
          text-align: center;
          color: #999;
          padding: 30px !important;
          font-size: 13px;
        }

        .badge-duration {
          background: #ffe0b2;
          color: #e65100;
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
            <h1 className="page-title">Text To Video</h1>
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
                  <th>Video</th>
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
                  <th>Duration</th>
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
                        <div className="video-container" style={{ background: item.thumbnailBg }}>
                          <div className="video-play-overlay">▶</div>
                        </div>
                      </td>
                      <td><strong>{item.title}</strong></td>
                      <td>{item.creator}</td>
                      <td>{item.resolution}</td>
                      <td><span className="badge-duration">{item.duration}</span></td>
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
