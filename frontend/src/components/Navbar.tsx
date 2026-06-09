import React from 'react';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage }) => {
  return (
    <nav className="navbar">
      <a href="#" className="nav-brand" onClick={(e) => { e.preventDefault(); setCurrentPage('dashboard'); }}>
         <span>Frozeria</span> Stok
      </a>
      <div className="nav-links">
        <button 
          className={`nav-link ${currentPage === 'dashboard' ? 'active' : ''}`}
          onClick={() => setCurrentPage('dashboard')}
        >
          Dashboard
        </button>
        <button 
          className={`nav-link ${currentPage === 'categories' ? 'active' : ''}`}
          onClick={() => setCurrentPage('categories')}
        >
          Kategori
        </button>
        <button 
          className={`nav-link ${currentPage === 'help' ? 'active' : ''}`}
          onClick={() => setCurrentPage('help')}
        >
          Bantuan
        </button>
      </div>
    </nav>
  );
};
