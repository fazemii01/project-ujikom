import React, { useEffect, useState } from 'react';

interface Category {
  id: number;
  name: string;
}

interface Item {
  id: number;
  name: string;
  unit: string;
  stock: number;
  minStock: number;
  sellPrice: number;
  buyPrice: number;
  category: Category | null;
}

interface Metrics {
  totalBarang: number;
  totalKategori: number;
  stokMenipis: number;
  stokHabis: number;
}

interface DashboardProps {
  onEditItem: (id: number) => void;
  onAddItem: () => void;
  onViewItem: (id: number) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onEditItem, onAddItem, onViewItem }) => {
  const [items, setItems] = useState<Item[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [metrics, setMetrics] = useState<Metrics>({ totalBarang: 0, totalKategori: 0, stokMenipis: 0, stokHabis: 0 });
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; itemId: number | null; itemName: string }>({
    isOpen: false,
    itemId: null,
    itemName: '',
  });

  const fetchData = async () => {
    try {
      const metricsRes = await fetch('http://localhost:3000/api/items/metrics');
      const metricsData = await metricsRes.json();
      setMetrics(metricsData);

      const categoriesRes = await fetch('http://localhost:3000/api/categories');
      const categoriesData = await categoriesRes.json();
      setCategories(categoriesData);

      const queryParams = new URLSearchParams();
      if (search) queryParams.append('search', search);
      if (selectedCategory) queryParams.append('categoryId', selectedCategory);

      const itemsRes = await fetch(`http://localhost:3000/api/items?${queryParams.toString()}`);
      const itemsData = await itemsRes.json();
      setItems(itemsData);
    } catch (error) {
      console.error('Gagal mengambil data:', error);
    }
  };

  useEffect(() => {
    fetchData();
    setCurrentPage(1);
  }, [search, selectedCategory]);

  const handleDeleteClick = (id: number, name: string) => {
    setDeleteModal({ isOpen: true, itemId: id, itemName: name });
  };

  const handleConfirmDelete = async () => {
    if (deleteModal.itemId) {
      try {
        await fetch(`http://localhost:3000/api/items/${deleteModal.itemId}`, { method: 'DELETE' });
        setDeleteModal({ isOpen: false, itemId: null, itemName: '' });
        fetchData();
      } catch (error) {
        console.error('Gagal menghapus barang:', error);
      }
    }
  };

  const totalItems = items.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = items.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (pageNumber: number) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2>Stok Opname Makanan Beku</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Kelola persediaan makanan beku Frozeria secara efisien.</p>
        </div>
        <button className="btn btn-primary" onClick={onAddItem}>+ Tambah Barang</button>
      </div>

      <div className="metrics-grid">
        <div className="card primary">
          <span className="card-title">Total barang</span>
          <span className="card-value">{metrics.totalBarang}</span>
        </div>
        <div className="card">
          <span className="card-title">Total kategori</span>
          <span className="card-value">{metrics.totalKategori}</span>
        </div>
        <div className="card warning">
          <span className="card-title">Stok menipis (&lt; 20)</span>
          <span className="card-value">{metrics.stokMenipis}</span>
        </div>
        <div className="card danger">
          <span className="card-title">Stok habis</span>
          <span className="card-value">{metrics.stokHabis}</span>
        </div>
      </div>

      <div className="search-filter-bar">
        <input 
          type="text" 
          placeholder="Cari nama barang..." 
          className="input-text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select 
          className="select-input"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">Semua kategori</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Nama barang</th>
              <th>Kategori</th>
              <th>Stok</th>
              <th>Satuan</th>
              <th>Harga jual</th>
              <th style={{ textAlign: 'right' }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '32px' }}>
                  Tidak ada data barang yang ditemukan.
                </td>
              </tr>
            ) : (
              currentItems.map((item) => (
                <tr key={item.id}>
                  <td style={{ fontWeight: 600 }}>{item.name}</td>
                  <td>
                    <span className="badge badge-secondary">
                      {item.category?.name || 'Tanpa Kategori'}
                    </span>
                  </td>
                  <td style={{ 
                    color: item.stock === 0 ? 'var(--danger)' : item.stock < item.minStock ? 'var(--warning)' : 'inherit',
                    fontWeight: item.stock < item.minStock ? 'bold' : 'normal'
                  }}>
                    {item.stock}
                  </td>
                  <td>{item.unit}</td>
                  <td>Rp {item.sellPrice.toLocaleString('id-ID')}</td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', gap: '8px' }}>
                      <button className="btn btn-secondary btn-sm" onClick={() => onViewItem(item.id)}>Detail</button>
                      <button className="btn btn-secondary btn-sm" onClick={() => onEditItem(item.id)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDeleteClick(item.id, item.name)}>Hapus</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalItems > 0 && (
        <div className="pagination">
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Menampilkan {indexOfFirstItem + 1}–{Math.min(indexOfLastItem, totalItems)} dari {totalItems} barang
          </div>
          <div style={{ display: 'inline-flex', gap: '4px' }}>
            <button 
              className="btn btn-secondary btn-sm" 
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
            >
              &lt; Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button 
                key={pageNum}
                className={`btn btn-sm ${currentPage === pageNum ? 'btn-primary' : 'btn-secondary'}`}
                style={{ minWidth: '32px', padding: '6px' }}
                onClick={() => handlePageChange(pageNum)}
              >
                {pageNum}
              </button>
            ))}
            <button 
              className="btn btn-secondary btn-sm" 
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => handlePageChange(currentPage + 1)}
            >
              Next &gt;
            </button>
          </div>
        </div>
      )}

      {deleteModal.isOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-title">Hapus barang?</div>
            <div className="modal-body">
              Data <strong>{deleteModal.itemName}</strong> akan dihapus secara permanen dari sistem. Tindakan ini tidak dapat dibatalkan.
            </div>
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => setDeleteModal({ isOpen: false, itemId: null, itemName: '' })}>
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
