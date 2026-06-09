import React, { useEffect, useState } from 'react';

interface Category {
  id: number;
  name: string;
}

interface ItemFormProps {
  itemId?: number | null;
  onSave: () => void;
  onCancel: () => void;
}

export const ItemForm: React.FC<ItemFormProps> = ({ itemId, onSave, onCancel }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    categoryId: '',
    unit: 'pcs',
    stock: 0,
    minStock: 20,
    sellPrice: 0,
    buyPrice: 0,
    weight: '',
    storageLocation: '',
    photo: '',
  });

  useEffect(() => {
    fetch('http://localhost:3000/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data));

    if (itemId) {
      fetch(`http://localhost:3000/api/items/${itemId}`)
        .then(res => res.json())
        .then(data => {
          setFormData({
            name: data.name,
            description: data.description || '',
            categoryId: data.category?.id ? String(data.category.id) : '',
            unit: data.unit,
            stock: data.stock,
            minStock: data.minStock,
            sellPrice: data.sellPrice,
            buyPrice: data.buyPrice,
            weight: data.weight,
            storageLocation: data.storageLocation,
            photo: data.photo || '',
          });
        });
    }
  }, [itemId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: ['stock', 'minStock', 'sellPrice', 'buyPrice'].includes(name) ? Number(value) : value
    }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photo: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = itemId ? `http://localhost:3000/api/items/${itemId}` : 'http://localhost:3000/api/items';
      const method = itemId ? 'PUT' : 'POST';

      const payload = {
        ...formData,
        categoryId: formData.categoryId ? Number(formData.categoryId) : undefined,
      };

      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      onSave();
    } catch (error) {
      console.error('Gagal menyimpan barang:', error);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <button type="button" className="btn btn-secondary btn-sm" onClick={onCancel}>&lt; Kembali</button>
        <h2 style={{ marginTop: '12px' }}>{itemId ? 'Edit Barang' : 'Tambah Barang Baru'}</h2>
      </div>

      <form onSubmit={handleSubmit} className="card" style={{ padding: '24px' }}>
        <div className="form-group full-width" style={{ marginBottom: '16px' }}>
          <label className="form-label">Foto barang</label>
          <input 
            type="file" 
            id="photo-input" 
            accept="image/*" 
            style={{ display: 'none' }} 
            onChange={handlePhotoUpload}
          />
          <div className="photo-upload-zone" onClick={() => document.getElementById('photo-input')?.click()}>
            {formData.photo ? (
              <img src={formData.photo} alt="Preview" style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px' }} />
            ) : (
              <span style={{ fontSize: '2rem' }}></span>
            )}
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              {formData.photo ? 'Ubah foto' : 'Klik untuk memilih foto'}
            </span>
          </div>
        </div>

        <div className="form-grid">
          <div className="form-group full-width">
            <label className="form-label">Nama barang *</label>
            <input type="text" name="name" className="input-text" required value={formData.name} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label className="form-label">Kategori *</label>
            <select name="categoryId" className="input-text" required value={formData.categoryId} onChange={handleChange}>
              <option value="">Pilih kategori</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Satuan *</label>
            <input type="text" name="unit" className="input-text" placeholder="pcs, pack, dll." required value={formData.unit} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label className="form-label">Jumlah stok *</label>
            <input type="number" name="stock" className="input-text" required value={formData.stock} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label className="form-label">Stok minimum *</label>
            <input type="number" name="minStock" className="input-text" required value={formData.minStock} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label className="form-label">Harga jual (Rp) *</label>
            <input type="number" name="sellPrice" className="input-text" required value={formData.sellPrice} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label className="form-label">Harga beli (Rp) *</label>
            <input type="number" name="buyPrice" className="input-text" required value={formData.buyPrice} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label className="form-label">Berat / ukuran *</label>
            <input type="text" name="weight" className="input-text" placeholder="Contoh: 500 gram" required value={formData.weight} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label className="form-label">Lokasi simpan *</label>
            <input type="text" name="storageLocation" className="input-text" placeholder="Contoh: Rak A-3" required value={formData.storageLocation} onChange={handleChange} />
          </div>

          <div className="form-group full-width">
            <label className="form-label">Deskripsi</label>
            <textarea name="description" rows={3} className="input-text" style={{ resize: 'vertical' }} value={formData.description} onChange={handleChange}></textarea>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>Batal</button>
          <button type="submit" className="btn btn-primary">Simpan Barang</button>
        </div>
      </form>
    </div>
  );
};
