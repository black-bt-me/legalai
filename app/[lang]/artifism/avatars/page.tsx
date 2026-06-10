"use client";

import { useState } from 'react';
import ArtifismLayout from '@/components/admin/ArtifismLayout';
import { Edit2, Trash2, Search } from 'lucide-react';

const SortIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#ccc' }}>
    <path d="M7 15l5 5 5-5"></path>
    <path d="M7 9l5-5 5 5"></path>
  </svg>
);

export default function AvatarsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [items, setItems] = useState([
    { id: 1, name: 'Will', gender: 'Male', provider: 'Synthesia', feature: 'AI avatar', creator: 'admin', createdAt: '24-01-2026', emoji: '🧑‍💼', bg: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)' },
    { id: 2, name: 'Veronika', gender: 'Female', provider: 'Synthesia', feature: 'AI avatar', creator: 'admin', createdAt: '24-01-2026', emoji: '👩‍💼', bg: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)' },
    { id: 3, name: 'Tony', gender: 'Male', provider: 'Synthesia', feature: 'AI avatar', creator: 'admin', createdAt: '24-01-2026', emoji: '🧑', bg: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)' },
    { id: 4, name: 'Timothy', gender: 'Male', provider: 'Synthesia', feature: 'AI avatar', creator: 'admin', createdAt: '24-01-2026', emoji: '👨', bg: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)' },
    { id: 5, name: 'Tilly', gender: 'Female', provider: 'Synthesia', feature: 'AI avatar', creator: 'admin', createdAt: '24-01-2026', emoji: '👩', bg: 'linear-gradient(135deg, #fad0c4 0%, #ffd1ff 100%)' },
    { id: 6, name: 'Thomas', gender: 'Male', provider: 'Synthesia', feature: 'AI avatar', creator: 'admin', createdAt: '24-01-2026', emoji: '🧔', bg: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)' },
    { id: 7, name: 'Theresa', gender: 'Female', provider: 'Synthesia', feature: 'AI avatar', creator: 'admin', createdAt: '24-01-2026', emoji: '👵', bg: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)' },
    { id: 8, name: 'Talia', gender: 'Female', provider: 'Synthesia', feature: 'AI avatar', creator: 'admin', createdAt: '24-01-2026', emoji: '👧', bg: 'linear-gradient(135deg, #fd1d1d 0%, #fcb045 100%)' },
    { id: 9, name: 'Sydonie', gender: 'Female', provider: 'Synthesia', feature: 'AI avatar', creator: 'admin', createdAt: '24-01-2026', emoji: '👱‍♀️', bg: 'linear-gradient(135deg, #13547a 0%, #80d0c7 100%)' },
    { id: 10, name: 'Sla', gender: 'Female', provider: 'Synthesia', feature: 'AI avatar', creator: 'admin', createdAt: '24-01-2026', emoji: '👱', bg: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)' },
    { id: 11, name: 'Santa', gender: 'Male', provider: 'Synthesia', feature: 'AI avatar', creator: 'admin', createdAt: '24-01-2026', emoji: '🎅', bg: 'linear-gradient(135deg, #f857a6 0%, #ff5858 100%)' }
  ]);

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this AI avatar?')) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.gender.toLowerCase().includes(searchTerm.toLowerCase())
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

        .avatar-img-container {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
        }

        .badge-feature {
          background: #e1f5fe;
          color: #0288d1;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 600;
        }

        .badge-provider {
          background: #f1f3f8;
          color: #5e6278;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 600;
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
              <h1 className="page-title">Avatar Lists</h1>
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
                placeholder="Search avatars..."
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <button className="filter-btn">
              🔍 Filter
            </button>
          </div>

          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th style={{ width: '40px' }}><input type="checkbox" /></th>
                  <th>Picture</th>
                  <th>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      Name <SortIcon />
                    </div>
                  </th>
                  <th>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      All Gender <SortIcon />
                    </div>
                  </th>
                  <th>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      Provider <SortIcon />
                    </div>
                  </th>
                  <th>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      Feature <SortIcon />
                    </div>
                  </th>
                  <th>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      Created By <SortIcon />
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
                {filteredItems.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="empty-row">
                      No avatars found matching search criteria.
                    </td>
                  </tr>
                ) : (
                  filteredItems.map((item) => (
                    <tr key={item.id}>
                      <td><input type="checkbox" /></td>
                      <td>
                        <div className="avatar-img-container" style={{ background: item.bg }}>
                          {item.emoji}
                        </div>
                      </td>
                      <td><strong>{item.name}</strong></td>
                      <td>{item.gender}</td>
                      <td><span className="badge-provider">{item.provider}</span></td>
                      <td><span className="badge-feature">{item.feature}</span></td>
                      <td>{item.creator}</td>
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
