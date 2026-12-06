import { useState } from 'react';
import { Plus, Edit2, Trash2, Star, X } from 'lucide-react';
import { useData } from '../context/DataContext';

const emptyReview = {
  name: '',
  rating: 5,
  date: 'Recently',
  text: '',
  source: 'Google review',
};

export default function AdminReviews() {
  const { reviews, addReview, updateReview, deleteReview } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyReview);

  const openAdd = () => {
    setEditingId(null);
    setFormData(emptyReview);
    setIsModalOpen(true);
  };

  const openEdit = (r) => {
    setEditingId(r.id);
    setFormData({
      name: r.name || '',
      rating: r.rating || 5,
      date: r.date || 'Recently',
      text: r.text || '',
      source: r.source || 'Google review',
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await updateReview(editingId, formData);
    } else {
      await addReview(formData);
    }
    setIsModalOpen(false);
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Delete review by "${name}"?`)) {
      await deleteReview(id);
    }
  };

  return (
    <div className="admin-page-content">
      <div className="admin-page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h2>Google & Customer Reviews ({reviews.length})</h2>
          <p>Add, edit, or remove customer reviews shown in the website Reviews Widget</p>
        </div>
        <button className="btn-primary-admin" onClick={openAdd}>
          <Plus size={16} /> Add New Review
        </button>
      </div>

      <div className="admin-table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Rating</th>
              <th>Date</th>
              <th>Review Text</th>
              <th>Source</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map((r) => (
              <tr key={r.id}>
                <td><strong>{r.name}</strong></td>
                <td>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#f59e0b', fontWeight: 600 }}>
                    {r.rating || 5} <Star size={14} fill="currentColor" />
                  </span>
                </td>
                <td>{r.date || 'Recently'}</td>
                <td style={{ maxWidth: 360 }}>{r.text}</td>
                <td>{r.source || 'Google review'}</td>
                <td>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn-icon-admin" onClick={() => openEdit(r)} title="Edit">
                      <Edit2 size={15} />
                    </button>
                    <button className="btn-icon-admin danger" onClick={() => handleDelete(r.id, r.name)} title="Delete">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-card" style={{ maxWidth: 520 }}>
            <div className="admin-modal-header">
              <h3>{editingId ? 'Edit Review' : 'Add New Review'}</h3>
              <button className="btn-icon-admin" onClick={() => setIsModalOpen(false)}>
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="admin-form">
              <div className="form-group">
                <label>Customer Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Ramesh Kumar"
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className="form-group">
                  <label>Rating (1-5)</label>
                  <select
                    value={formData.rating}
                    onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>{n} Stars</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Date / Timeframe</label>
                  <input
                    type="text"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    placeholder="e.g. 2 days ago"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Source</label>
                <input
                  type="text"
                  value={formData.source}
                  onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                  placeholder="Google review"
                />
              </div>
              <div className="form-group">
                <label>Review Text *</label>
                <textarea
                  rows={4}
                  required
                  value={formData.text}
                  onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                  placeholder="Write the customer's review..."
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 16 }}>
                <button type="button" className="btn-secondary-admin" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary-admin">
                  {editingId ? 'Save Changes' : 'Add Review'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
