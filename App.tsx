
import React, { useState, useEffect, useMemo } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Categories from './pages/Categories';
import InventoryHistory from './pages/InventoryHistory';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Login from './pages/Login';
import { 
  Product, Category, Movement, User, AppSettings, 
  MovementType, ProductStatus 
} from './types';
import { 
  INITIAL_PRODUCTS, INITIAL_CATEGORIES, INITIAL_MOVEMENTS 
} from './constants';

export const AppContext = React.createContext<{
  user: User;
  setUser: (u: User) => void;
  products: Product[];
  categories: Category[];
  movements: Movement[];
  settings: AppSettings;
  updateSettings: (s: Partial<AppSettings>) => void;
  addProduct: (p: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProduct: (id: string, p: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addCategory: (name: string) => void;
  updateCategory: (id: string, name: string) => void;
  deleteCategory: (id: string) => void;
  recordMovement: (m: Omit<Movement, 'id' | 'timestamp'>) => void;
} | null>(null);

const App: React.FC = () => {
  const [user, setUser] = useState<User>(() => {
    const saved = localStorage.getItem('ad_pvt_user');
    return saved ? JSON.parse(saved) : { name: '', isAuthenticated: false };
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('ad_pvt_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('ad_pvt_categories');
    return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
  });

  const [movements, setMovements] = useState<Movement[]>(() => {
    const saved = localStorage.getItem('ad_pvt_movements');
    return saved ? JSON.parse(saved) : INITIAL_MOVEMENTS;
  });

  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('ad_pvt_settings');
    return saved ? JSON.parse(saved) : { companyName: 'AD PVT LTD', darkMode: false };
  });

  // Effects for persistence
  useEffect(() => { localStorage.setItem('ad_pvt_user', JSON.stringify(user)); }, [user]);
  useEffect(() => { localStorage.setItem('ad_pvt_products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('ad_pvt_categories', JSON.stringify(categories)); }, [categories]);
  useEffect(() => { localStorage.setItem('ad_pvt_movements', JSON.stringify(movements)); }, [movements]);
  useEffect(() => { localStorage.setItem('ad_pvt_settings', JSON.stringify(settings)); }, [settings]);

  // Apply dark mode
  useEffect(() => {
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.darkMode]);

  const updateSettings = (s: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...s }));
  };

  const addProduct = (p: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newProduct: Product = {
      ...p,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setProducts(prev => [...prev, newProduct]);
  };

  const updateProduct = (id: string, p: Partial<Product>) => {
    setProducts(prev => prev.map(item => 
      item.id === id ? { ...item, ...p, updatedAt: new Date().toISOString() } : item
    ));
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(item => item.id !== id));
    setMovements(prev => prev.filter(m => m.productId !== id));
  };

  const addCategory = (name: string) => {
    setCategories(prev => [...prev, { id: Math.random().toString(36).substr(2, 9), name }]);
  };

  const updateCategory = (id: string, name: string) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, name } : c));
  };

  const deleteCategory = (id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id));
  };

  const recordMovement = (m: Omit<Movement, 'id' | 'timestamp'>) => {
    const newMovement: Movement = {
      ...m,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
    };
    
    // Update product stock
    setProducts(prev => prev.map(p => {
      if (p.id === m.productId) {
        let newQty = p.stockQuantity;
        if (m.type === MovementType.IN) newQty += m.quantity;
        else if (m.type === MovementType.OUT) newQty -= m.quantity;
        else if (m.type === MovementType.ADJUSTMENT) newQty = m.quantity; // Adjustment sets directly
        
        return { ...p, stockQuantity: Math.max(0, newQty), updatedAt: new Date().toISOString() };
      }
      return p;
    }));

    setMovements(prev => [newMovement, ...prev]);
  };

  const contextValue = useMemo(() => ({
    user, setUser, products, categories, movements, settings, updateSettings,
    addProduct, updateProduct, deleteProduct, addCategory, updateCategory, deleteCategory, recordMovement
  }), [user, products, categories, movements, settings]);

  return (
    <AppContext.Provider value={contextValue}>
      <Router>
        <Routes>
          <Route path="/login" element={!user.isAuthenticated ? <Login /> : <Navigate to="/" />} />
          <Route path="/" element={user.isAuthenticated ? <Layout><Dashboard /></Layout> : <Navigate to="/login" />} />
          <Route path="/products" element={user.isAuthenticated ? <Layout><Products /></Layout> : <Navigate to="/login" />} />
          <Route path="/categories" element={user.isAuthenticated ? <Layout><Categories /></Layout> : <Navigate to="/login" />} />
          <Route path="/history" element={user.isAuthenticated ? <Layout><InventoryHistory /></Layout> : <Navigate to="/login" />} />
          <Route path="/reports" element={user.isAuthenticated ? <Layout><Reports /></Layout> : <Navigate to="/login" />} />
          <Route path="/settings" element={user.isAuthenticated ? <Layout><Settings /></Layout> : <Navigate to="/login" />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AppContext.Provider>
  );
};

export default App;
