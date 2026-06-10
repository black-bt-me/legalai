"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ArtifismLayout from '@/components/admin/ArtifismLayout';

const DEFAULT_CATEGORIES = [
  { id: 1, name: 'Others', description: 'Not having been sorted into a category.' },
  { id: 2, name: 'Premium Chat Bot', description: "Premium Chat Bot's Description" },
  { id: 3, name: 'Professional Chat Bot', description: "Professional Chat Bot's Description" },
  { id: 4, name: 'Standard Chat Bot', description: "Standard Chat Bot's Description" },
  { id: 5, name: 'Free Chat Bot', description: "Free Chat Bot's Description" },
];

const DEFAULT_ASSISTANTS = [
  {
    id: 1,
    categoryName: 'Free Chat Bot',
    name: 'Genie',
    message: 'Hey, my name is Genie. How can I help you today?',
    role: 'AI Assistant',
    status: 'Active',
    isDefault: 'Yes',
    createdAt: '20-01-2026'
  }
];

export default function AddChatAssistantPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    role: 'AI Assistant',
    categoryName: '',
    message: '',
    status: 'Active',
    isDefault: 'No'
  });

  useEffect(() => {
    const saved = localStorage.getItem('chat_categories');
    const catList = saved ? JSON.parse(saved) : DEFAULT_CATEGORIES;
    setCategories(catList);
    
    // Set default category name to first one if present
    if (catList.length > 0) {
      setFormData(prev => ({ ...prev, categoryName: catList[0].name }));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const saved = localStorage.getItem('chat_assistants');
    const list = saved ? JSON.parse(saved) : DEFAULT_ASSISTANTS;

    const now = new Date();
    const pad = (n: number) => n.toString().padStart(2, '0');
    const formattedDate = `${pad(now.getDate())}-${pad(now.getMonth() + 1)}-${now.getFullYear()}`;

    const newAssistant = {
      id: list.length > 0 ? Math.max(...list.map((a: any) => a.id)) + 1 : 1,
      categoryName: formData.categoryName,
      name: formData.name,
      message: formData.message,
      role: formData.role,
      status: formData.status,
      isDefault: formData.isDefault,
      createdAt: formattedDate
    };

    const updated = [...list, newAssistant];
    localStorage.setItem('chat_assistants', JSON.stringify(updated));
    router.push('/en/artifism/chat-assistants');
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

        .breadcrumb {
          font-size: 18px;
          font-weight: 600;
          color: #1e1e2d;
          margin-bottom: 30px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .breadcrumb-item {
          color: #f5a623;
          cursor: pointer;
        }

        .form-section {
          background: white;
          border-radius: 8px;
          padding: 0;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
          margin-bottom: 20px;
        }

        .section-header {
          background: #333;
          color: white;
          padding: 15px 20px;
          font-weight: 600;
          font-size: 14px;
          letter-spacing: 0.5px;
          border-top-left-radius: 8px;
          border-top-right-radius: 8px;
        }

        .section-content {
          padding: 20px;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-label {
          display: block;
          margin-bottom: 8px;
          font-weight: 600;
          font-size: 13px;
          color: #333;
        }

        .form-label .required {
          color: #e74c3c;
          margin-left: 2px;
        }

        .form-input, .form-select {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid #ddd;
          border-radius: 4px;
          font-size: 13px;
          transition: border-color 0.3s ease;
          background-color: white;
        }

        .form-input:focus, .form-select:focus {
          outline: none;
          border-color: #f5a623;
          box-shadow: 0 0 0 3px rgba(245, 166, 35, 0.1);
        }

        .form-textarea {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid #ddd;
          border-radius: 4px;
          font-size: 13px;
          font-family: inherit;
          min-height: 100px;
          resize: vertical;
          transition: border-color 0.3s ease;
        }

        .form-textarea:focus {
          outline: none;
          border-color: #f5a623;
          box-shadow: 0 0 0 3px rgba(245, 166, 35, 0.1);
        }

        .button-group {
          display: flex;
          gap: 10px;
          justify-content: flex-start;
          padding-top: 20px;
          border-top: 1px solid #eee;
        }

        .btn {
          padding: 10px 24px;
          border: none;
          border-radius: 4px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-primary {
          background: #f5a623;
          color: white;
        }

        .btn-primary:hover {
          background: #e59600;
        }

        .btn-secondary {
          background: #e8e8e8;
          color: #333;
        }

        .btn-secondary:hover {
          background: #d8d8d8;
        }
      `}</style>

      <ArtifismLayout>
        <div className="content">
          <div className="breadcrumb">
            <span
              className="breadcrumb-item"
              onClick={() => router.push('/en/artifism/chat-assistants')}
            >
              Chat Assistants
            </span>
            <span>&gt;&gt;</span>
            <span>Add Chat Assistant</span>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-section">
              <div className="section-header">ASSISTANT INFORMATION</div>
              <div className="section-content">
                <div className="form-group">
                  <label className="form-label">
                    Name
                    <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Assistant Name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Role
                    <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Role (e.g. AI Assistant)"
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Category Name
                    <span className="required">*</span>
                  </label>
                  <select
                    className="form-select"
                    value={formData.categoryName}
                    onChange={(e) => setFormData({...formData, categoryName: e.target.value})}
                    required
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Message / Welcome Message
                    <span className="required">*</span>
                  </label>
                  <textarea
                    className="form-textarea"
                    placeholder="Welcome message to start the chat..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select
                    className="form-select"
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Default</label>
                  <select
                    className="form-select"
                    value={formData.isDefault}
                    onChange={(e) => setFormData({...formData, isDefault: e.target.value})}
                  >
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div>

                <div className="button-group">
                  <button type="submit" className="btn btn-primary">Save Assistant</button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => router.push('/en/artifism/chat-assistants')}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </ArtifismLayout>
    </>
  );
}
