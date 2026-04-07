import React, { useState } from 'react';
import { X, Plus, Edit, Trash2, Save, Ambulance as Cancel, Package, Settings } from 'lucide-react';
import { useMenu } from '../../contexts/MenuContext';
import { OrderTracking } from './OrderTracking';

export const AdminDashboard = ({ isOpen, onClose }) => {
  const { menuItems, addMenuItem, updateMenuItem, deleteMenuItem, categories } = useMenu();
  const [activeTab, setActiveTab] = useState('menu');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    image: '',
    available: true,
  });

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      category: '',
      image: '',
      available: true,
    });
    setShowAddForm(false);
    setEditingItem(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const itemData = {
      ...formData,
      price: parseFloat(formData.price),
    };

    if (editingItem) {
      updateMenuItem(editingItem, itemData);
    } else {
      addMenuItem(itemData);
    }
    resetForm();
  };

  const handleEdit = (item) => {
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      category: item.category,
      image: item.image,
      available: item.available,
    });
    setEditingItem(item.id);
    setShowAddForm(true);
  };

  if (!isOpen) return null;

  return (
    <>
      <style>{`
        .dashboard-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 50;
        }
        .dashboard-panel {
          position: fixed;
          top: 0;
          right: 0;
          height: 100%;
          width: 100%;
          max-width: 96rem;
          background: white;
          box-shadow: 0 0 10px rgba(0,0,0,0.1);
          display: flex;
          flex-direction: column;
        }
        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.5rem;
          border-bottom: 1px solid #e5e7eb;
        }
        .tabs {
          display: flex;
          border-bottom: 1px solid #e5e7eb;
        }
        .tab {
          padding: 0.75rem 1.5rem;
          font-weight: 500;
          cursor: pointer;
          border-bottom: 2px solid transparent;
        }
        .tab-active {
          color: #f97316;
          border-bottom-color: #f97316;
        }
        .tab-inactive {
          color: #4b5563;
        }
        .tab-inactive:hover {
          color: #111827;
        }
        .content {
          flex: 1;
          overflow-y: auto;
          padding: 1.5rem;
        }
        .btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          border: none;
          border-radius: 0.5rem;
          cursor: pointer;
          transition: background 0.2s;
        }
        .btn-add {
          background: #f97316;
          color: white;
        }
        .btn-add:hover {
          background: #ea580c;
        }
        .btn-save {
          background: #22c55e;
          color: white;
        }
        .btn-save:hover {
          background: #16a34a;
        }
        .btn-cancel {
          background: #6b7280;
          color: white;
        }
        .btn-cancel:hover {
          background: #4b5563;
        }
        .form-group {
          margin-bottom: 1rem;
        }
        .input, .textarea, .select {
          width: 100%;
          padding: 0.5rem 0.75rem;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
        }
        .input:focus, .textarea:focus {
          outline: none;
          border-color: #f97316;
          box-shadow: 0 0 0 2px rgba(249, 115, 22, 0.3);
        }
        .checkbox {
          margin-right: 0.5rem;
        }
        table {
          width: 100%;
          border-collapse: collapse;
        }
        th, td {
          padding: 0.75rem;
          text-align: left;
          border-bottom: 1px solid #e5e7eb;
        }
        th {
          font-size: 0.75rem;
          font-weight: 600;
          color: #6b7280;
          text-transform: uppercase;
        }
        .status-available {
          background: #d1fae5;
          color: #065f46;
          padding: 0.25rem 0.5rem;
          border-radius: 9999px;
          font-size: 0.75rem;
          font-weight: 600;
        }
        .status-unavailable {
          background: #fee2e2;
          color: #991b1b;
          padding: 0.25rem 0.5rem;
          border-radius: 9999px;
          font-size: 0.75rem;
          font-weight: 600;
        }
        .category-badge {
          background: #ffedd5;
          color: #c2410c;
          padding: 0.25rem 0.5rem;
          border-radius: 9999px;
          font-size: 0.75rem;
          font-weight: 600;
        }
        .action-btn {
          color: #f97316;
          border: none;
          background: none;
          cursor: pointer;
        }
        .action-btn:hover {
          color: #c2410c;
        }
        .action-delete {
          color: #ef4444;
        }
        .action-delete:hover {
          color: #b91c1c;
        }
        .form-row {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }
        @media(min-width: 768px) {
          .form-row {
            grid-template-columns: 1fr 1fr;
          }
        }
      `}</style>

      <div className="dashboard-overlay">
        <div className="dashboard-panel">
          <div className="header">
            <h2>Admin Dashboard</h2>
            <button onClick={onClose}><X /></button>
          </div>

          <div className="tabs">
            <div
              className={`tab ${activeTab === 'menu' ? 'tab-active' : 'tab-inactive'}`}
              onClick={() => setActiveTab('menu')}
            >
              <Settings size={16} /> Menu Management
            </div>
            <div
              className={`tab ${activeTab === 'orders' ? 'tab-active' : 'tab-inactive'}`}
              onClick={() => setActiveTab('orders')}
            >
              <Package size={16} /> Order Tracking
            </div>
          </div>

          <div className="content">
            {activeTab === 'menu' ? (
              <>
                <div className="form-group">
                  <button className="btn btn-add" onClick={() => setShowAddForm(true)}>
                    <Plus size={16} /> Add New Item
                  </button>
                </div>

                {showAddForm && (
                  <form onSubmit={handleSubmit} className="form-row">
                    <div className="form-group">
                      <label>Name</label>
                      <input
                        className="input"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Price</label>
                      <input
                        className="input"
                        type="number"
                        step="0.01"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                      <label>Description</label>
                      <textarea
                        className="textarea"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows={3}
                        required
                      ></textarea>
                    </div>
                    <div className="form-group">
                      <label>Category</label>
                      <input
                        className="input"
                        type="text"
                        list="categories"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        required
                      />
                      <datalist id="categories">
                        {categories.map(category => (
                          <option key={category} value={category} />
                        ))}
                      </datalist>
                    </div>
                    <div className="form-group">
                      <label>Image URL</label>
                      <input
                        className="input"
                        type="url"
                        value={formData.image}
                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                      <label>
                        <input
                          className="checkbox"
                          type="checkbox"
                          checked={formData.available}
                          onChange={(e) => setFormData({ ...formData, available: e.target.checked })}
                        />
                        Available
                      </label>
                    </div>
                    <div className="form-group" style={{ gridColumn: '1 / -1', display: 'flex', gap: '1rem' }}>
                      <button type="submit" className="btn btn-save"><Save size={14} /> Save</button>
                      <button type="button" className="btn btn-cancel" onClick={resetForm}><Cancel size={14} /> Cancel</button>
                    </div>
                  </form>
                )}

                <table>
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {menuItems.map(item => (
                      <tr key={item.id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center' }}>
                            <img src={item.image} alt={item.name} style={{ width: '2.5rem', height: '2.5rem', borderRadius: '0.5rem', objectFit: 'cover' }} />
                            <div style={{ marginLeft: '1rem' }}>
                              <div>{item.name}</div>
                              <div style={{ fontSize: '0.875rem', color: '#6b7280', maxWidth: '20rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.description}</div>
                            </div>
                          </div>
                        </td>
                        <td><span className="category-badge">{item.category}</span></td>
                        <td>${item.price.toFixed(2)}</td>
                        <td>
                          <span className={item.available ? 'status-available' : 'status-unavailable'}>
                            {item.available ? 'Available' : 'Unavailable'}
                          </span>
                        </td>
                        <td>
                          <button className="action-btn" onClick={() => handleEdit(item)}><Edit size={14} /></button>
                          <button className="action-btn action-delete" onClick={() => deleteMenuItem(item.id)}><Trash2 size={14} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            ) : (
              <OrderTracking />
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
