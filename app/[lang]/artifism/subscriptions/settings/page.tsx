"use client";

import { useState } from 'react';
import ArtifismLayout from '@/components/admin/ArtifismLayout';

export default function SubscriptionSettingsPage() {
  const [downgrade, setDowngrade] = useState(true);
  const [changePlan, setChangePlan] = useState(true);
  const [renewal, setRenewal] = useState('Manual');
  const [priority, setPriority] = useState('Subscription');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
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
          row-gap: 28px;
          column-gap: 20px;
          align-items: start;
        }

        .form-label {
          font-size: 14px;
          font-weight: 600;
          color: #3f4254;
          padding-top: 4px;
        }

        .control-wrapper {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        /* Toggle Switch */
        .switch {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          user-select: none;
          width: fit-content;
        }

        .switch-input {
          position: absolute;
          opacity: 0;
          width: 0;
          height: 0;
        }

        .switch-slider {
          position: relative;
          width: 40px;
          height: 20px;
          background-color: #e4e6ef;
          border-radius: 10px;
          transition: background-color 0.2s ease;
        }

        .switch-slider::before {
          content: "";
          position: absolute;
          height: 14px;
          width: 14px;
          left: 3px;
          bottom: 3px;
          background-color: white;
          border-radius: 50%;
          transition: transform 0.2s ease;
          box-shadow: 0 1px 3px rgba(0,0,0,0.15);
        }

        .switch-input:checked + .switch-slider {
          background-color: #f5a623;
        }

        .switch-input:checked + .switch-slider::before {
          transform: translateX(20px);
        }

        .switch-text {
          font-size: 13px;
          color: #7e8299;
          font-weight: 500;
        }

        /* Select Input */
        .select-input {
          width: 100%;
          padding: 10px 14px;
          border: 1px solid #dbdfe9;
          border-radius: 6px;
          font-size: 13.5px;
          background: white;
          color: #3f4254;
          outline: none;
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%237e8299' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 14px center;
          background-size: 12px;
          transition: border-color 0.2s;
        }

        .select-input:focus {
          border-color: #f5a623;
        }

        /* Callout Box */
        .callout-box {
          display: flex;
          align-items: start;
          gap: 8px;
          margin-top: 8px;
        }

        .badge-note {
          background: #e1f0ef;
          color: #0d9488;
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 700;
          text-transform: capitalize;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .callout-text {
          font-size: 12.5px;
          color: #7e8299;
          line-height: 1.5;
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
      `}</style>

      <ArtifismLayout>
        <div className="content">
          <div className="settings-card">
            <div className="settings-title-container">
              <div className="vertical-accent-bar"></div>
              <h2 className="settings-title">Subscription Settings</h2>
            </div>

            <div className="settings-grid">
              {/* Downgrade */}
              <div className="form-label">Downgrade</div>
              <div className="control-wrapper">
                <label className="switch">
                  <input 
                    type="checkbox" 
                    className="switch-input" 
                    checked={downgrade}
                    onChange={(e) => setDowngrade(e.target.checked)}
                  />
                  <div className="switch-slider"></div>
                  <span className="switch-text">Allow subscription downgrade</span>
                </label>
              </div>

              {/* Change Plan */}
              <div className="form-label">Change Plan</div>
              <div className="control-wrapper">
                <label className="switch">
                  <input 
                    type="checkbox" 
                    className="switch-input" 
                    checked={changePlan}
                    onChange={(e) => setChangePlan(e.target.checked)}
                  />
                  <div className="switch-slider"></div>
                  <span className="switch-text">Allow change plan one to another</span>
                </label>
              </div>

              {/* Subscription Renewal */}
              <div className="form-label">Subscription Renewal</div>
              <div className="control-wrapper">
                <select 
                  className="select-input"
                  value={renewal}
                  onChange={(e) => setRenewal(e.target.value)}
                >
                  <option value="Manual">Manual</option>
                  <option value="Automatic">Automatic</option>
                </select>
              </div>

              {/* Balance Priority */}
              <div className="form-label">Balance Priority</div>
              <div className="control-wrapper">
                <select 
                  className="select-input"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
                  <option value="Subscription">Subscription</option>
                  <option value="One-time">One-time</option>
                </select>
                <div className="callout-box">
                  <span className="badge-note">Note</span>
                  <p className="callout-text">
                    The balance priority indicate whether the subscription credit balance or the one-time credit balance is deducted first if both are available.
                  </p>
                </div>
              </div>
            </div>

            <div className="card-footer">
              {saved && <span className="success-message">Settings saved successfully!</span>}
              <button className="save-btn" onClick={handleSave}>
                Save
              </button>
            </div>
          </div>
        </div>
      </ArtifismLayout>
    </>
  );
}
