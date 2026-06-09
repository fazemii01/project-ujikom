import React, { useEffect, useState } from 'react';

interface CategoryFormProps {
  catId?: number | null;
  onSave: () => void;
  onCancel: () => void;
}

export const CategoryForm: React.FC<CategoryFormProps> = ({ catId, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });

  useEffect(() => {
    if (catId) {
      fetch(`http://localhost:3000/api/categories/${catId}`)
        .then(res => res.json())
        .then(data => {
          setFormData({
            name: data.name,
            description: data.description || '',
          });
        });
    }
  }, [catId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = catId ? `http://localhost:3000/api/categories/${catId}` : 'http://localhost:3000/api/categories';
      const method = catId ? 'PUT' : 'POST';

      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      onSave();
    } catch (error) {
      console.error('Gagal menyimpan kategori:', error);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <button type="button" className="btn btn-secondary btn-sm" onClick={onCancel}>&lt; Kembali</button>
        <h2 style={{ marginTop: '12px' }}>{catId ? 'Edit Kategori' : 'Tambah Kategori Baru'}</h2>
      </div>

      <form onSubmit={handleSubmit} className="card" style={{ padding: '24px', maxWidth: '600px' }}>
        <div className="form-group" style={{ marginBottom: '16px' }}>
          <label className="form-label">Nama kategori *</label>
          <input 
            type="text" 
            name="name" 
            className="input-text" 
            required 
            value={formData.name} 
            onChange={handleChange} 
          />
        </div>

        <div className="form-group" style={{ marginBottom: '20px' }}>
          <label className="form-label">Deskripsi (opsional)</label>
          <textarea 
            name="description" 
            rows={4} 
            className="input-text" 
            style={{ resize: 'vertical' }}
            value={formData.description} 
            onChange={handleChange}
          ></textarea>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>Batal</button>
          <button type="submit" className="btn btn-primary">Simpan Kategori</button>
        </div>
      </form>
    </div>
  );
};
