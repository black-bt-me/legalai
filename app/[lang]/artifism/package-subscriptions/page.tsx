"use client";

import { useState } from 'react';
import ArtifismLayout from '@/components/admin/ArtifismLayout';
import { Edit2, Trash2, Plus, Download, Filter, CreditCard } from 'lucide-react';

const SortIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#adadad', marginLeft: '6px' }}>
    <path d="M7 15l5 5 5-5"></path>
    <path d="M7 9l5-5 5 5"></path>
  </svg>
);

export default function PackageSubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState([
    { id: 1, package: 'Platinum Plan', customer: 'Blaine Keller', activationDate: '20-01-2026', nextBilling: '19-02-2026', price: '$129', billingCycle: 'Monthly', paymentStatus: 'Paid', status: 'Active' }
  ]);

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this subscription?')) {
      setSubscriptions(subscriptions.filter(sub => sub.id !== id));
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
          margin-bottom: 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .page-title {
          font-size: 20px;
          font-weight: 700;
          color: #181c32;
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 6px;
        }

        .page-title::before {
          content: "";
          display: inline-block;
          width: 4px;
          height: 20px;
          background: #f5a623;
          border-radius: 2px;
        }

        .subtitle {
          font-size: 13px;
          color: #7e8299;
          padding-left: 14px;
        }

        .subtitle-active {
          color: #3e97ff;
          font-weight: 600;
          cursor: pointer;
        }

        .action-bar {
          display: flex;
          gap: 12px;
          margin-bottom: 20px;
          align-items: center;
          justify-content: flex-end;
          flex-wrap: wrap;
        }

        .action-btn {
          padding: 8px 16px;
          border: 1px solid #dbdfe9;
          background: white;
          color: #3f4254;
          border-radius: 6px;
          cursor: pointer;
          font-size: 12.5px;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: all 0.2s;
        }

        .action-btn:hover {
          border-color: #f5a623;
          color: #f5a623;
        }

        .action-btn-primary {
          background: white;
          color: #3f4254;
          border: 1px solid #dbdfe9;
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
          background: #ffffff;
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

        .table th .th-content {
          display: flex;
          align-items: center;
          cursor: pointer;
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

        .action-icon-btn.details:hover {
          color: #3e97ff;
          border-color: #3e97ff;
          background: #eef6ff;
        }

        .action-icon-btn.edit:hover {
          color: #f5a623;
          border-color: #f5a623;
        }

        .action-icon-btn.delete:hover {
          color: #f1416c;
          border-color: #f1416c;
          background: #fff5f8;
        }

        .pagination {
          display: flex;
          gap: 6px;
          justify-content: flex-end;
          margin-top: 20px;
          align-items: center;
        }

        .page-info {
          font-size: 12.5px;
          color: #7e8299;
          margin-right: auto;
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

        .page-btn.active {
          background: #f5a623;
          color: white;
          border-color: #f5a623;
        }

        .page-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .checkbox-cell {
          width: 40px;
          text-align: center;
        }

        .checkbox-input {
          width: 15px;
          height: 15px;
          accent-color: #f5a623;
          cursor: pointer;
        }
      `}</style>

      <ArtifismLayout>
        <div className="content">
          <div className="page-title-section">
            <div>
              <h1 className="page-title">Subscription</h1>
              <div className="subtitle">
                All <span style={{ color: '#3f4254', fontWeight: 600 }}>({subscriptions.length})</span> | <span className="subtitle-active">Active ({subscriptions.filter(s => s.status === 'Active').length})</span>
              </div>
            </div>
          </div>

          <div className="action-bar">
            <button className="action-btn action-btn-primary">
              <Plus size={14} style={{ color: '#f5a623' }} /> Add Subscription
            </button>
            <button className="action-btn">
              <Download size={14} /> Export
            </button>
            <button className="action-btn">
              <Filter size={14} /> Filter
            </button>
          </div>

          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th className="checkbox-cell">
                    <input type="checkbox" className="checkbox-input" />
                  </th>
                  <th>
                    <div className="th-content">
                      Package <SortIcon />
                    </div>
                  </th>
                  <th>
                    <div className="th-content">
                      Customer <SortIcon />
                    </div>
                  </th>
                  <th>
                    <div className="th-content">
                      Activation Date <SortIcon />
                    </div>
                  </th>
                  <th>
                    <div className="th-content">
                      Next Billing <SortIcon />
                    </div>
                  </th>
                  <th>
                    <div className="th-content">
                      Price <SortIcon />
                    </div>
                  </th>
                  <th>
                    <div className="th-content">
                      Billing Cycle <SortIcon />
                    </div>
                  </th>
                  <th>
                    <div className="th-content">
                      Payment Status <SortIcon />
                    </div>
                  </th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {subscriptions.length === 0 ? (
                  <tr>
                    <td colSpan={10} style={{ textAlign: 'center', padding: '24px', color: '#7e8299' }}>
                      No subscriptions available.
                    </td>
                  </tr>
                ) : (
                  subscriptions.map((sub) => (
                    <tr key={sub.id}>
                      <td className="checkbox-cell">
                        <input type="checkbox" className="checkbox-input" />
                      </td>
                      <td style={{ fontWeight: 600 }}>{sub.package}</td>
                      <td>{sub.customer}</td>
                      <td>{sub.activationDate}</td>
                      <td>{sub.nextBilling}</td>
                      <td>{sub.price}</td>
                      <td>{sub.billingCycle}</td>
                      <td>
                        <span style={{ fontWeight: 600, color: '#50cd89' }}>{sub.paymentStatus}</span>
                      </td>
                      <td>
                        <span className="badge-status">{sub.status}</span>
                      </td>
                      <td>
                        <div className="actions-cell">
                          <button className="action-icon-btn details" title="Payment Details">
                            <CreditCard size={13} />
                          </button>
                          <button className="action-icon-btn edit" title="Edit">
                            <Edit2 size={13} />
                          </button>
                          <button className="action-icon-btn delete" title="Delete" onClick={() => handleDelete(sub.id)}>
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
              Showing 1 to {subscriptions.length} of {subscriptions.length} entries
            </span>
            <button className="page-btn" disabled>Previous</button>
            <button className="page-btn active">1</button>
            <button className="page-btn" disabled>Next</button>
          </div>
        </div>
      </ArtifismLayout>
    </>
  );
}
