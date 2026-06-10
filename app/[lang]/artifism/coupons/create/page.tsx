"use client";

import { useState } from 'react';
import ArtifismLayout from '@/components/admin/ArtifismLayout';

export default function AddCouponPage() {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [type, setType] = useState('Percentage');
  const [amount, setAmount] = useState('');
  const [limit, setLimit] = useState('1');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [status, setStatus] = useState('Active');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !code || !amount) {
      alert('Please fill in Name, Code, and Discount Amount.');
      return;
    }
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      window.location.href = '/en/artifism/coupons';
    }, 1500);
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

        .settings-card {
          background: white;
          border: 1px solid #eff2f5;
          border-radius: 8px;
          padding: 30px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.02);
          max-width: 1000px;
          margin: 0 auto;
        }

        .settings-title-container {
          display: flex;
          align-items: center;
          margin-bottom: 32px;
          padding-bottom: 16px;
          border-bottom: 1px solid #f8f9fa;
        }

        .vertical-accent-bar {
          width: 4px;
          height: 20px;
          background-color: #f5a623;
          border-radius: 2px;
          margin-right: 12px;
        }

        .settings-title {
          font-size: 16px;
          font-weight: 700;
          color: #181c32;
        }

        .settings-grid {
          display: grid;
          grid-template-columns: 240px 1fr;
          row-gap: 24px;
          column-gap: 20px;
          align-items: center;
        }

        .form-label {
          font-size: 14px;
          font-weight: 600;
          color: #3f4254;
        }

        .control-wrapper {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .text-input, .select-input {
          width: 100%;
          padding: 10px 14px;
          border: 1px solid #dbdfe9;
          border-radius: 6px;
          font-size: 13.5px;
          background: white;
          color: #3f4254;
          outline: none;
          transition: border-color 0.2s;
        }

        .text-input:focus, .select-input:focus {
          border-color: #f5a623;
        }

        .select-input {
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%237e8299' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 14px center;
          background-size: 12px;
        }

        /* Footer Actions */
        .card-footer {
          margin-top: 40px;
          display: flex;
          justify-content: flex-end;
          align-items: center;
          gap: 16px;
          border-top: 1px solid #f8f9fa;
          padding-top: 24px;
        }

        .success-message {
          color: #50cd89;
          font-size: 13px;
          font-weight: 500;
        }

        .save-btn {
          background: #1e1e2d;
          color: white;
          border: none;
          padding: 10px 24px;
          border-radius: 6px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }

        .save-btn:hover {
          background: #11111a;
        }

        .cancel-btn {
          background: white;
          color: #7e8299;
          border: 1px solid #dbdfe9;
          padding: 10px 24px;
          border-radius: 6px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .cancel-btn:hover {
          border-color: #7e8299;
          color: #3f4254;
        }
      `}</style>

      <ArtifismLayout>
        <div className="content">
          <form className="settings-card" onSubmit={handleSave}>
            <div className="settings-title-container">
              <div className="vertical-accent-bar"></div>
              <h2 className="settings-title">Add Coupon</h2>
            </div>

            <div className="settings-grid">
              {/* Name */}
              <div className="form-label">Name</div>
              <div className="control-wrapper">
                <input 
                  type="text" 
                  className="text-input" 
                  placeholder="e.g. 10% Discount Coupon"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              {/* Code */}
              <div className="form-label">Code</div>
              <div className="control-wrapper">
                <input 
                  type="text" 
                  className="text-input" 
                  placeholder="e.g. SAVE10"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  style={{ textTransform: 'uppercase' }}
                  required
                />
              </div>

              {/* Discount Type */}
              <div className="form-label">Discount Type</div>
              <div className="control-wrapper">
                <select 
                  className="select-input"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  <option value="Percentage">Percentage</option>
                  <option value="Flat">Flat</option>
                </select>
              </div>

              {/* Discount Amount */}
              <div className="form-label">Discount Amount</div>
              <div className="control-wrapper">
                <input 
                  type="text" 
                  className="text-input" 
                  placeholder={type === 'Percentage' ? 'e.g. 10' : 'e.g. 20.00'}
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                />
              </div>

              {/* Limit per User */}
              <div className="form-label">Limit per User</div>
              <div className="control-wrapper">
                <input 
                  type="number" 
                  className="text-input" 
                  placeholder="e.g. 1"
                  value={limit}
                  onChange={(e) => setLimit(e.target.value)}
                />
              </div>

              {/* Start Date */}
              <div className="form-label">Start Date</div>
              <div className="control-wrapper">
                <input 
                  type="date" 
                  className="text-input" 
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>

              {/* End Date */}
              <div className="form-label">End Date</div>
              <div className="control-wrapper">
                <input 
                  type="date" 
                  className="text-input" 
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>

              {/* Status */}
              <div className="form-label">Status</div>
              <div className="control-wrapper">
                <select 
                  className="select-input"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="card-footer">
              <a href="/en/artifism/coupons" style={{ textDecoration: 'none' }}>
                <button type="button" className="cancel-btn">Cancel</button>
              </a>
              {saved && <span className="success-message">Saving coupon details...</span>}
              <button type="submit" className="save-btn">
                Save
              </button>
            </div>
          </form>
        </div>
      </ArtifismLayout>
    </>
  );
}
