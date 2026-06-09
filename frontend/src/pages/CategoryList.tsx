import React, { useEffect, useState } from 'react';

interface Category {
  id: number;
  name: string;
  description: string;
  createdDate: string;
  items: any[];
}

interface CategoryListProps {
  onAddCategory: () => void;
  onEditCategory: (id: number) => void;
}

export const CategoryList: React.FC<CategoryListProps> = ({ onAddCategory, onEditCategory }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState('');
  
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; catId: number | null; catName: string }>({
    isOpen: false,
    catId: null,
    catName: '',
  });

  const fetchCategories = () => {
    fetch('http://localhost:3000/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error('Gagal mengambil data kategori:', err));
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleDeleteClick = (id: number, name: string) => {
    setDeleteModal({ isOpen: true, catId: id, catName: name });
  };

  const handleConfirmDelete = async () => {
    if (deleteModal.catId) {
      try {
        await fetch(`http://localhost:3000/api/categories/${deleteModal.catId}`, { method: 'DELETE' });
        setDeleteModal({ isOpen: false, catId: null, catName: '' });
        fetchCategories();
      } catch (error) {
        console.error('Gagal menghapus kategori:', error);
      }
    }
  };

  const filteredCategories = categories.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2>Manajemen Kategori</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Atur pembagian kategori makanan beku di Frozeria.</p>
        </div>
        <button className="btn btn-primary" onClick={onAddCategory}>+ Tambah Kategori</button>
      </div>

      <div className="search-filter-bar">
        <input 
          type="text" 
          placeholder="Cari kategori..." 
          className="input-text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Nama kategori</th>
              <th>Jumlah barang</th>
              <th>Dibuat pada</th>
              <th style={{ textAlign: 'right' }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredCategories.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '32px' }}>
                  Tidak ada data kategori yang ditemukan.
                </td>
              </tr>
            ) : (
              filteredCategories.map((cat) => (
                <tr key={cat.id}>
                  <td style={{ fontWeight: 600 }}>{cat.name}</td>
                  <td>{cat.items?.length || 0} barang</td>
                  <td>{new Date(cat.createdDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', gap: '8px' }}>
                      <button className="btn btn-secondary btn-sm" onClick={() => onEditCategory(cat.id)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDeleteClick(cat.id, cat.name)}>Hapus</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {deleteModal.isOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-title">Hapus kategori?</div>
            <div className="modal-body">
              Kategori <strong>{deleteModal.catName}</strong> akan dihapus. Barang yang menggunakan kategori ini akan secara otomatis diset menjadi <em>Tanpa Kategori</em>.
            </div>
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => setDeleteModal({ isOpen: false, catId: null, catName: '' })}>
                Batal
              </button>
              <button className="btn btn-danger" onClick={handleConfirmDelete}>
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
