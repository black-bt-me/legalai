"use client";

import { useState } from 'react';
import ArtifismLayout from '@/components/admin/ArtifismLayout';
import { Edit2, Trash2, Search, RotateCw } from 'lucide-react';

const SortIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#ccc' }}>
    <path d="M7 15l5 5 5-5"></path>
    <path d="M7 9l5-5 5 5"></path>
  </svg>
);

export default function ProductBackgroundsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);
  const [items, setItems] = useState([
    { id: 1, name: 'Farmhouse Interior', creator: 'admin', status: 'Active', createdAt: '24-01-2026', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=120&auto=format&fit=crop&q=60' },
    { id: 2, name: 'Bohemian Interior', creator: 'admin', status: 'Active', createdAt: '24-01-2026', image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=120&auto=format&fit=crop&q=60' },
    { id: 3, name: 'Coastal Interior', creator: 'admin', status: 'Active', createdAt: '24-01-2026', image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=120&auto=format&fit=crop&q=60' },
    { id: 4, name: 'Luxury Interior', creator: 'admin', status: 'Active', createdAt: '24-01-2026', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=120&auto=format&fit=crop&q=60' },
    { id: 5, name: 'Scandi Interior', creator: 'admin', status: 'Active', createdAt: '24-01-2026', image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=120&auto=format&fit=crop&q=60' },
    { id: 6, name: 'Japanese Interior', creator: 'admin', status: 'Active', createdAt: '24-01-2026', image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=120&auto=format&fit=crop&q=60' },
    { id: 7, name: 'Minimalist Interior', creator: 'admin', status: 'Active', createdAt: '24-01-2026', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=120&auto=format&fit=crop&q=60' },
    { id: 8, name: 'Modern Interior', creator: 'admin', status: 'Active', createdAt: '24-01-2026', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=120&auto=format&fit=crop&q=60' },
    { id: 9, name: "Baby's Breath", creator: 'admin', status: 'Active', createdAt: '24-01-2026', image: 'https://images.unsplash.com/photo-1533038590840-1cde6e668a91?w=120&auto=format&fit=crop&q=60' },
    { id: 10, name: 'Dried Flowers', creator: 'admin', status: 'Active', createdAt: '24-01-2026', image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=120&auto=format&fit=crop&q=60' },
    { id: 11, name: 'Park Bench', creator: 'admin', status: 'Active', createdAt: '24-01-2026', image: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=120&auto=format&fit=crop&q=60' }
  ]);

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      alert('Product backgrounds synchronized successfully.');
    }, 1500);
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this background?')) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

        .content {
          flex: 1;
          padding: 30px;
          overflow-y: auto;
          background: #f4f5f7;
        }

        .page-title-section {
          margin-bottom: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .page-title {
          font-size: 24px;
          font-weight: 700;
          color: #1e1e2d;
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 4px;
        }

        .page-title::before {
          content: "";
          display: inline-block;
          width: 4px;
          height: 28px;
          background: #f5a623;
          border-radius: 2px;
        }

        .subtitle {
          font-size: 13px;
          color: #7e8299;
          padding-left: 16px;
        }

        .action-bar {
          display: flex;
          gap: 12px;
          margin-bottom: 20px;
          align-items: center;
          justify-content: flex-end;
        }

        .search-container {
          position: relative;
          margin-right: auto;
          min-width: 240px;
        }

        .search-input {
          width: 100%;
          padding: 8px 12px 8px 36px;
          border: 1px solid #dbdfe9;
          border-radius: 6px;
          font-size: 13px;
          background: white;
          outline: none;
          transition: border-color 0.2s;
        }

        .search-input:focus {
          border-color: #f5a623;
        }

        .search-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #a1a5b7;
          pointer-events: none;
        }

        .btn-sync {
          background: white;
          color: #3f4254;
          border: 1px solid #dbdfe9;
          padding: 8px 16px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: all 0.2s;
        }

        .btn-sync:hover {
          border-color: #f5a623;
          color: #f5a623;
        }

        .btn-sync.spinning svg {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .filter-btn {
          padding: 8px 16px;
          border: 1px solid #dbdfe9;
          background: white;
          color: #3f4254;
          border-radius: 6px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: all 0.2s;
        }

        .filter-btn:hover {
          border-color: #f5a623;
          color: #f5a623;
        }

        .table-container {
          background: white;
          border: 1px solid #eff2f5;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.02);
        }

        .table {
          width: 100%;
          border-collapse: collapse;
        }

        .table thead {
          background: #f9fafb;
          border-bottom: 1px solid #eff2f5;
        }

        .table th {
          padding: 16px;
          text-align: left;
          font-size: 12px;
          font-weight: 600;
          color: #7e8299;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .table td {
          padding: 16px;
          border-bottom: 1px solid #eff2f5;
          font-size: 13px;
          color: #3f4254;
          vertical-align: middle;
        }

        .table tbody tr:hover {
          background: #fcfdfe;
        }

        .background-img {
          width: 44px;
          height: 44px;
          object-fit: cover;
          border-radius: 6px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
          background: #eef0f3;
        }

        .badge-status {
          background: #e8fff3;
          color: #50cd89;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 600;
          display: inline-block;
        }

        .actions-cell {
          display: flex;
          gap: 8px;
        }

        .action-icon-btn {
          background: none;
          border: 1px solid #eff2f5;
          width: 28px;
          height: 28px;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #7e8299;
          transition: all 0.2s;
        }

        .action-icon-btn:hover {
          background: #f4f5f7;
        }

        .action-icon-btn.edit:hover {
          color: #f5a623;
          border-color: #f5a623;
        }

        .action-icon-btn.delete:hover {
          color: #f1416c;
          border-color: #f1416c;
        }

        .empty-row {
          text-align: center;
          color: #999;
          padding: 40px !important;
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
          color: #7e8299;
          margin-right: auto;
          align-self: center;
        }

        .page-btn {
          padding: 6px 12px;
          border: 1px solid #dbdfe9;
          background: white;
          color: #3f4254;
          border-radius: 6px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
          transition: all 0.2s;
        }

        .page-btn:hover:not(:disabled) {
          border-color: #f5a623;
          color: #f5a623;
        }

        .page-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>

      <ArtifismLayout>
        <div className="content">
          <div className="page-title-section">
            <div>
              <h1 className="page-title">Product Backgrounds</h1>
              <div className="subtitle">
                All <span style={{ color: '#3f4254', fontWeight: 600 }}>({items.length})</span>
              </div>
            </div>
          </div>

          <div className="action-bar">
            <div className="search-container">
              <Search className="search-icon" size={16} />
              <input
                type="text"
                placeholder="Search backgrounds..."
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <button className={`btn-sync ${isSyncing ? 'spinning' : ''}`} onClick={handleSync}>
              <RotateCw size={12} /> Sync
            </button>
            <button className="filter-btn">
              🔍 Filter
            </button>
          </div>

          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th style={{ width: '40px' }}><input type="checkbox" /></th>
                  <th>Image</th>
                  <th>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      Name <SortIcon />
                    </div>
                  </th>
                  <th>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      Creator <SortIcon />
                    </div>
                  </th>
                  <th>Status</th>
                  <th>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      Created At <SortIcon />
                    </div>
                  </th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="empty-row">
                      No backgrounds found matching search criteria.
                    </td>
                  </tr>
                ) : (
                  filteredItems.map((item) => (
                    <tr key={item.id}>
                      <td><input type="checkbox" /></td>
                      <td>
                        <img src={item.image} alt={item.name} className="background-img" />
                      </td>
                      <td><strong>{item.name}</strong></td>
                      <td>{item.creator}</td>
                      <td><span className="badge-status">{item.status}</span></td>
                      <td>{item.createdAt}</td>
                      <td>
                        <div className="actions-cell">
                          <button className="action-icon-btn edit" title="Edit">
                            <Edit2 size={13} />
                          </button>
                          <button className="action-icon-btn delete" title="Delete" onClick={() => handleDelete(item.id)}>
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <span className="page-info">
              Showing {filteredItems.length > 0 ? 1 : 0} to {filteredItems.length} of {filteredItems.length} entries
            </span>
            <button className="page-btn" disabled>Previous</button>
            <button className="page-btn" disabled>Next</button>
          </div>
        </div>
      </ArtifismLayout>
    </>
  );
}
