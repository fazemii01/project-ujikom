import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Dashboard } from './pages/Dashboard';
import { ItemDetail } from './pages/ItemDetail';
import { ItemForm } from './pages/ItemForm';
import { CategoryList } from './pages/CategoryList';
import { CategoryForm } from './pages/CategoryForm';
import { Bantuan } from './pages/Bantuan';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedItemId, setSelectedItemId] = useState<number | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <Dashboard 
            onViewItem={(id) => {
              setSelectedItemId(id);
              setCurrentPage('item-detail');
            }}
            onEditItem={(id) => {
              setSelectedItemId(id);
              setCurrentPage('item-edit');
            }}
            onAddItem={() => {
              setSelectedItemId(null);
              setCurrentPage('item-add');
            }}
          />
        );
      case 'item-detail':
        return (
          selectedItemId !== null && (
            <ItemDetail 
              itemId={selectedItemId}
              onEdit={(id) => {
                setSelectedItemId(id);
                setCurrentPage('item-edit');
              }}
              onBack={() => setCurrentPage('dashboard')}
            />
          )
        );
      case 'item-add':
      case 'item-edit':
        return (
          <ItemForm 
            itemId={selectedItemId}
            onSave={() => setCurrentPage('dashboard')}
            onCancel={() => setCurrentPage('dashboard')}
          />
        );
      case 'categories':
        return (
          <CategoryList 
            onAddCategory={() => {
              setSelectedCategoryId(null);
              setCurrentPage('category-add');
            }}
            onEditCategory={(id) => {
              setSelectedCategoryId(id);
              setCurrentPage('category-edit');
            }}
          />
        );
      case 'category-add':
      case 'category-edit':
        return (
          <CategoryForm 
            catId={selectedCategoryId}
            onSave={() => setCurrentPage('categories')}
            onCancel={() => setCurrentPage('categories')}
          />
        );
      case 'help':
        return <Bantuan />;
      default:
        return <Dashboard onViewItem={() => {}} onEditItem={() => {}} onAddItem={() => {}} />;
    }
  };

  return (
    <div className="app-container">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
