import React from 'react';

export const Bantuan: React.FC = () => {
  return (
    <div className="guide-container">
      <h2>Panduan Penggunaan Sistem Frozeria</h2>
      
      <div className="guide-step">
        <div className="guide-header">
          <span>1️</span> Cara Menambah Barang Baru
        </div>
        <div className="guide-body">
          <ol>
            <li>Buka halaman <strong>Dashboard</strong> dari navigasi atas.</li>
            <li>Klik tombol <strong>+ Tambah Barang</strong> di pojok kanan atas.</li>
            <li>Unggah foto barang (opsional) dengan menekan area upload gambar.</li>
            <li>Isi informasi barang seperti nama, kategori, unit, jumlah stok, harga, berat, dan lokasi penyimpanan.</li>
            <li>Klik tombol <strong>Simpan Barang</strong>.</li>
          </ol>
        </div>
      </div>

      <div className="guide-step">
        <div className="guide-header">
          <span>2️</span> Cara Mengubah & Memperbarui Stok
        </div>
        <div className="guide-body">
          <ol>
            <li>Gunakan kolom pencarian di halaman utama atau penyaringan kategori untuk menemukan barang.</li>
            <li>Klik tombol <strong>Edit</strong> di sebelah kanan baris barang yang ingin diubah.</li>
            <li>Perbarui kuantitas pada field <strong>Jumlah stok</strong> sesuai dengan kondisi opname terbaru.</li>
            <li>Klik tombol <strong>Simpan Barang</strong> untuk memperbarui data ke sistem database.</li>
          </ol>
        </div>
      </div>

      <div className="guide-step">
        <div className="guide-header">
          <span>3️</span> Cara Mengelola Kategori
        </div>
        <div className="guide-body">
          <ol>
            <li>Pilih halaman <strong>Kategori</strong> dari navigasi atas.</li>
            <li>Klik tombol <strong>+ Tambah Kategori</strong> untuk menambah klasifikasi baru.</li>
            <li>Untuk menghapus kategori, klik tombol <strong>Hapus</strong> pada tabel kategori.</li>
            <li>Ketika kategori dihapus, seluruh barang terkait otomatis disetel tanpa kategori (tidak terhapus dari sistem).</li>
          </ol>
        </div>
      </div>

      <div className="footer-credits">
        <p>Nama: [Muchamad Faizal Tri Prasetyo]</p>
        <p>NIM: [2331740029]</p>
        <p>Kelas: [3B]</p>
        <p>Alamat: [Jl Nangka Kepuharjo. No 49B]</p>
        <p>No. Telepon: [082123581796]</p>
        <p>Email: [2331740029@student.poliban.ac.id]</p>
      </div>
    </div>
  );
};
