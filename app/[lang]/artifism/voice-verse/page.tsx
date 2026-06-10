"use client";

import { useState } from 'react';
import ArtifismLayout from '@/components/admin/ArtifismLayout';
import { Edit2, Trash2, Search, Play, Pause } from 'lucide-react';

const SortIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#ccc' }}>
    <path d="M7 15l5 5 5-5"></path>
    <path d="M7 9l5-5 5 5"></path>
  </svg>
);

const AudioPlayer = ({ duration }: { duration: string }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  return (
    <div className="audio-player">
      <button 
        onClick={() => setIsPlaying(!isPlaying)} 
        className="play-btn"
      >
        {isPlaying ? <Pause size={10} fill="currentColor" /> : <Play size={10} fill="currentColor" style={{ marginLeft: '1px' }} />}
      </button>
      <div className="progress-bar">
        <div className="progress" style={{ width: isPlaying ? '70%' : '20%', transition: isPlaying ? 'width 3s linear' : 'none' }} />
      </div>
      <span className="duration">{duration}</span>
      
      <style jsx>{`
        .audio-player {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #f8f9fa;
          padding: 6px 12px;
          border-radius: 20px;
          width: fit-content;
          border: 1px solid #eef0f3;
        }
        .play-btn {
          background: #f5a623;
          border: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          cursor: pointer;
          padding: 0;
          transition: transform 0.1s ease;
        }
        .play-btn:hover {
          transform: scale(1.05);
          background: #e09216;
        }
        .progress-bar {
          width: 60px;
          height: 3px;
          background: #dbdfe9;
          border-radius: 2px;
          position: relative;
          overflow: hidden;
        }
        .progress {
          position: absolute;
          left: 0;
          top: 0;
          height: 100%;
          background: #f5a623;
          border-radius: 2px;
        }
        .duration {
          font-size: 11px;
          color: #7e8299;
          font-family: monospace;
        }
      `}</style>
    </div>
  );
};

export default function VoiceVersePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [items, setItems] = useState<any[]>([
    { id: 1, name: 'Harper Nguyen', creator: 'admin', language: 'English', gender: 'Female', provider: 'OpenAI', status: 'Active', createdAt: '24-01-2026', duration: '0:35' },
    { id: 2, name: 'Isabella Cruz', creator: 'admin', language: 'English', gender: 'Female', provider: 'OpenAI', status: 'Active', createdAt: '24-01-2026', duration: '0:42' },
    { id: 3, name: 'Mason Anderson', creator: 'admin', language: 'English', gender: 'Male', provider: 'OpenAI', status: 'Active', createdAt: '24-01-2026', duration: '0:50' },
    { id: 4, name: 'Lucas Bennett', creator: 'admin', language: 'English', gender: 'Male', provider: 'OpenAI', status: 'Active', createdAt: '24-01-2026', duration: '0:38' },
    { id: 5, name: 'Caleb Mitchell', creator: 'admin', language: 'English', gender: 'Male', provider: 'OpenAI', status: 'Active', createdAt: '24-01-2026', duration: '0:45' },
    { id: 6, name: 'Ethan Parker', creator: 'admin', language: 'English', gender: 'Male', provider: 'OpenAI', status: 'Active', createdAt: '24-01-2026', duration: '0:55' },
    { id: 7, name: 'Atlas Steele', creator: 'admin', language: 'English', gender: 'Male', provider: 'Google', status: 'Active', createdAt: '24-01-2026', duration: '0:30' },
    { id: 8, name: 'Thorne Archer', creator: 'admin', language: 'English', gender: 'Male', provider: 'Google', status: 'Active', createdAt: '24-01-2026', duration: '0:40' },
    { id: 9, name: 'Nova Celeste', creator: 'admin', language: 'English', gender: 'Female', provider: 'Google', status: 'Active', createdAt: '24-01-2026', duration: '0:34' },
    { id: 10, name: 'Arla Serene', creator: 'admin', language: 'English', gender: 'Female', provider: 'Google', status: 'Active', createdAt: '24-01-2026', duration: '0:48' }
  ]);

  const getAvatarStyle = (name: string) => {
    const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const hues = [24, 180, 280, 320, 120, 200, 340, 45, 100];
    const hue = hues[hash % hues.length];
    return {
      background: `linear-gradient(135deg, hsl(${hue}, 80%, 80%) 0%, hsl(${(hue + 40) % 360}, 85%, 65%) 100%)`,
      color: '#fff',
      fontWeight: '600' as const,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '36px',
      height: '36px',
      borderRadius: '50%',
      fontSize: '13px',
      textShadow: '0 1px 2px rgba(0,0,0,0.1)'
    };
  };

  const getInitials = (name: string) => {
    const parts = name.split(' ');
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name.slice(0, 2).toUpperCase();
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this AI voice?')) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const filteredItems = items.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.provider.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.language.toLowerCase().includes(searchTerm.toLowerCase())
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

        .btn-import {
          background: #f5a623;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: background 0.2s;
        }

        .btn-import:hover {
          background: #e09216;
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
              <h1 className="page-title">AI Voices</h1>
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
                placeholder="Search voices..." 
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <button className="btn-import">
              📥 Actors Import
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
                  <th>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      Language <SortIcon />
                    </div>
                  </th>
                  <th>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      Gender <SortIcon />
                    </div>
                  </th>
                  <th>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      Providers <SortIcon />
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
                    <td colSpan={10} className="empty-row">
                      No voices found matching search criteria.
                    </td>
                  </tr>
                ) : (
                  filteredItems.map((item) => (
                    <tr key={item.id}>
                      <td><input type="checkbox" /></td>
                      <td>
                        <div style={getAvatarStyle(item.name)}>
                          {getInitials(item.name)}
                        </div>
                      </td>
                      <td>
                        <strong>{item.name}</strong>
                        <div style={{ marginTop: '4px' }}>
                          <AudioPlayer duration={item.duration} />
                        </div>
                      </td>
                      <td>{item.creator}</td>
                      <td>{item.language}</td>
                      <td>{item.gender}</td>
                      <td><span className="badge-provider">{item.provider}</span></td>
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
