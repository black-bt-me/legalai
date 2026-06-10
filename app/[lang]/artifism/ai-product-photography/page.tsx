"use client";

import { useState } from 'react';
import ArtifismLayout from '@/components/admin/ArtifismLayout';

const SortIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#ccc' }}>
    <path d="M7 15l5 5 5-5"></path>
    <path d="M7 9l5-5 5 5"></path>
  </svg>
);

export default function AiProductPhotographyPage() {
  const [items, setItems] = useState<any[]>([]);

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

        .empty-row {
          text-align: center;
          color: #999;
          padding: 30px !important;
          font-size: 13px;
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
            <h1 className="page-title">Ai Product Photography</h1>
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
                      Size <SortIcon />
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
                    <td colSpan={7} className="empty-row">
                      No data available in table
                    </td>
                  </tr>
                ) : (
                  items.map((item) => (
                    <tr key={item.id}>
                      <td><input type="checkbox" /></td>
                      <td>{item.image}</td>
                      <td>{item.title}</td>
                      <td>{item.creator}</td>
                      <td>{item.size}</td>
                      <td>{item.createdAt}</td>
                      <td>{item.action}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <span className="page-info">Showing 0 to 0 of 0 entries</span>
            <button className="page-btn">Previous</button>
            <button className="page-btn">Next</button>
          </div>
        </div>
      </ArtifismLayout>
    </>
  );
}
