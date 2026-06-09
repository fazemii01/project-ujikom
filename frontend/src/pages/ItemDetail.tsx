import React, { useEffect, useState } from 'react';

interface Category {
  name: string;
}

interface Item {
  id: number;
  name: string;
  description: string;
  unit: string;
  stock: number;
  minStock: number;
  sellPrice: number;
  buyPrice: number;
  weight: string;
  storageLocation: string;
  photo: string | null;
  category: Category | null;
}

interface ItemDetailProps {
  itemId: number;
  onEdit: (id: number) => void;
  onBack: () => void;
}

export const ItemDetail: React.FC<ItemDetailProps> = ({ itemId, onEdit, onBack }) => {
  const [item, setItem] = useState<Item | null>(null);

  useEffect(() => {
    fetch(`http://localhost:3000/api/items/${itemId}`)
      .then(res => res.json())
      .then(data => setItem(data))
      .catch(err => console.error('Gagal mengambil detail barang:', err));
  }, [itemId]);

  if (!item) {
    return <div style={{ textAlign: 'center', padding: '40px' }}>Memuat detail barang...</div>;
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <button className="btn btn-secondary btn-sm" onClick={onBack}>&lt; Kembali</button>
        <button className="btn btn-primary btn-sm" onClick={() => onEdit(item.id)}>Edit Barang</button>
      </div>

      <div className="detail-grid">
        <div className="photo-box">
          {item.photo ? (
            <img src={item.photo} alt={item.name} />
          ) : (
            <span style={{ fontSize: '3rem', color: 'var(--text-secondary)' }}>📦</span>
          )}
        </div>
        
        <div>
          <h2 style={{ marginBottom: '4px' }}>{item.name}</h2>
          <span className="badge badge-secondary" style={{ marginBottom: '20px' }}>
            {item.category?.name || 'Tanpa Kategori'}
          </span>

          <div className="detail-info-list">
            <div className="info-item">
              <div className="info-label">Jumlah stok</div>
              <div className="info-value">{item.stock} {item.unit}</div>
            </div>
            <div className="info-item">
              <div className="info-label">Stok minimum</div>
              <div className="info-value">{item.minStock} {item.unit}</div>
            </div>
            <div className="info-item">
              <div className="info-label">Harga jual</div>
              <div className="info-value">Rp {item.sellPrice.toLocaleString('id-ID')}</div>
            </div>
            <div className="info-item">
              <div className="info-label">Harga beli</div>
              <div className="info-value">Rp {item.buyPrice.toLocaleString('id-ID')}</div>
            </div>
            <div className="info-item">
              <div className="info-label">Berat / ukuran</div>
              <div className="info-value">{item.weight}</div>
            </div>
            <div className="info-item">
              <div className="info-label">Lokasi simpan</div>
              <div className="info-value">{item.storageLocation}</div>
            </div>
            <div className="info-item" style={{ gridColumn: 'span 2', borderBottom: 'none' }}>
              <div className="info-label">Deskripsi</div>
              <div style={{ marginTop: '6px', color: 'var(--text-secondary)' }}>
                {item.description || 'Tidak ada deskripsi.'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
