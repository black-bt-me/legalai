"use client";

import { useState } from 'react';
import ArtifismLayout from '@/components/admin/ArtifismLayout';
import { Edit2, Trash2, Search, Plus, X } from 'lucide-react';

const SortIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#ccc' }}>
    <path d="M7 15l5 5 5-5"></path>
    <path d="M7 9l5-5 5 5"></path>
  </svg>
);

export default function BlogCategoryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingCategory, setEditingCategory] = useState<any | null>(null);
  const [items, setItems] = useState([
    { id: 1, name: 'Uncategorized', status: 'Active', createdAt: '24-01-2026 05:03 AM' }
  ]);

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;

    const now = new Date();
    const pad = (n: number) => n.toString().padStart(2, '0');
    const formattedDate = `${pad(now.getDate())}-${pad(now.getMonth() + 1)}-${now.getFullYear()}`;
    let hours = now.getHours();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    const formattedTime = `${pad(hours)}:${pad(now.getMinutes())} ${ampm}`;
    const createdAtStr = `${formattedDate} ${formattedTime}`;

    if (editingCategory) {
      setItems(items.map(item => item.id === editingCategory.id ? { ...item, name: newCategoryName } : item));
      setEditingCategory(null);
    } else {
      const newItem = {
        id: items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1,
        name: newCategoryName,
        status: 'Active',
        createdAt: createdAtStr
      };
      setItems([...items, newItem]);
    }

    setNewCategoryName('');
    setShowAddModal(false);
  };

  const handleEditClick = (category: any) => {
    setEditingCategory(category);
    setNewCategoryName(category.name);
    setShowAddModal(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this category?')) {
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

        .subtitle-active {
          color: #f5a623;
          font-weight: 600;
        }

        .action-bar {
          display: flex;
          gap: 12px;
          margin-bottom: 20px;
          align-items: center;
          justify-content: flex-end;
          flex-wrap: wrap;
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

        .btn-add-category {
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

        .btn-add-category:hover {
          border-color: #f5a623;
          color: #f5a623;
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

        /* Modal overlay styling */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 999;
        }

        .modal-content {
          background: white;
          width: 400px;
          border-radius: 8px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
          overflow: hidden;
        }

        .modal-header {
          padding: 16px 20px;
          border-bottom: 1px solid #eff2f5;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .modal-title {
          font-size: 16px;
          font-weight: 600;
          color: #1e1e2d;
        }

        .modal-close-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: #a1a5b7;
          display: flex;
          align-items: center;
        }

        .modal-close-btn:hover {
          color: #f5a623;
        }

        .modal-body {
          padding: 20px;
        }

        .form-group {
          margin-bottom: 16px;
        }

        .form-label {
          display: block;
          font-size: 13px;
          font-weight: 500;
          color: #3f4254;
          margin-bottom: 6px;
        }

        .form-input {
          width: 100%;
          padding: 8px 12px;
          border: 1px solid #dbdfe9;
          border-radius: 6px;
          font-size: 13px;
          outline: none;
        }

        .form-input:focus {
          border-color: #f5a623;
        }

        .modal-footer {
          padding: 16px 20px;
          border-top: 1px solid #eff2f5;
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          background: #f9fafb;
        }

        .btn-cancel {
          background: white;
          border: 1px solid #dbdfe9;
          padding: 8px 16px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
          color: #5e6278;
          cursor: pointer;
        }

        .btn-cancel:hover {
          background: #f4f5f7;
        }

        .btn-submit {
          background: #f5a623;
          border: none;
          color: white;
          padding: 8px 16px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
        }

        .btn-submit:hover {
          background: #e09216;
        }
      `}</style>

      <ArtifismLayout>
        <div className="content">
          <div className="page-title-section">
            <div>
              <h1 className="page-title">Blog Category</h1>
              <div className="subtitle">
                All <span style={{ color: '#3f4254', fontWeight: 600 }}>({items.length})</span> | <span className="subtitle-active">Active ({items.filter(i => i.status === 'Active').length})</span>
              </div>
            </div>
          </div>

          <div className="action-bar">
            <div className="search-container">
              <Search className="search-icon" size={16} />
              <input
                type="text"
                placeholder="Search categories..."
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <button className="btn-add-category" onClick={() => { setEditingCategory(null); setNewCategoryName(''); setShowAddModal(true); }}>
              <Plus size={14} /> Add Category
            </button>
            <button className="filter-btn">
              🔽 Export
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
                  <th>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      Name <SortIcon />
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
                    <td colSpan={5} className="empty-row">
                      No categories found matching search criteria.
                    </td>
                  </tr>
                ) : (
                  filteredItems.map((item) => (
                    <tr key={item.id}>
                      <td><input type="checkbox" /></td>
                      <td><strong>{item.name}</strong></td>
                      <td><span className="badge-status">{item.status}</span></td>
                      <td>{item.createdAt}</td>
                      <td>
                        <div className="actions-cell">
                          <button className="action-icon-btn edit" title="Edit" onClick={() => handleEditClick(item)}>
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

      {/* Add / Edit category modal popup */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">{editingCategory ? 'Edit Category' : 'Add New Category'}</span>
              <button className="modal-close-btn" onClick={() => setShowAddModal(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleAddCategory}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Category Name *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    placeholder="Enter category name..."
                    required
                    autoFocus
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-cancel" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button type="submit" className="btn-submit">{editingCategory ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
