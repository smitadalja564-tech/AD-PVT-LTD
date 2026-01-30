
import React, { useContext, useState, useMemo } from 'react';
import { AppContext } from '../App';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  ArrowUpDown, 
  Package, 
  ChevronRight,
  MoveHorizontal
} from 'lucide-react';
import { ProductStatus, MovementType } from '../types';
import { REASONS } from '../constants';

const Products: React.FC = () => {
  const context = useContext(AppContext);
  if (!context) return null;

  const { products, categories, addProduct, updateProduct, deleteProduct, recordMovement } = context;

  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<'ALL' | ProductStatus>('ALL');
  const [filterLowStock, setFilterLowStock] = useState(false);
  const [sortBy, setSortBy] = useState<'name' | 'stock'>('name');
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isMoveModalOpen, setIsMoveModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const filteredProducts = useMemo(() => {
    return products
      .filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                             p.sku.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = filterStatus === 'ALL' || p.status === filterStatus;
        const matchesLowStock = !filterLowStock || p.stockQuantity <= p.reorderLevel;
        return matchesSearch && matchesStatus && matchesLowStock;
      })
      .sort((a, b) => {
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return a.stockQuantity - b.stockQuantity;
      });
  }, [products, search, filterStatus, filterLowStock, sortBy]);

  const handleMoveStock = (data: any) => {
    recordMovement({
      productId: data.productId,
      quantity: Number(data.quantity),
      type: data.type,
      reason: data.reason
    });
    setIsMoveModalOpen(false);
  };

  const handleAddProduct = (data: any) => {
    addProduct({
      ...data,
      price: Number(data.price),
      stockQuantity: Number(data.stockQuantity),
      reorderLevel: Number(data.reorderLevel),
      status: ProductStatus.ACTIVE
    });
    setIsAddModalOpen(false);
  };

  const handleEditProduct = (data: any) => {
    updateProduct(selectedProduct.id, {
      ...data,
      price: Number(data.price),
      reorderLevel: Number(data.reorderLevel),
    });
    setIsEditModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold dark:text-white">Products</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage your product inventory and stock levels.</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-semibold shadow-lg shadow-blue-500/20 transition-all"
        >
          <Plus size={20} />
          Add Product
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by name or SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none dark:text-white"
          />
        </div>
        <div className="flex gap-2">
          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm px-3 py-2 outline-none dark:text-white"
          >
            <option value="ALL">All Status</option>
            <option value={ProductStatus.ACTIVE}>Active</option>
            <option value={ProductStatus.INACTIVE}>Inactive</option>
          </select>
          <button 
            onClick={() => setFilterLowStock(!filterLowStock)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              filterLowStock ? 'bg-amber-100 text-amber-700' : 'bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800'
            }`}
          >
            <Filter size={16} />
            Low Stock
          </button>
          <button 
            onClick={() => setSortBy(prev => prev === 'name' ? 'stock' : 'name')}
            className="flex items-center gap-2 px-4 py-2 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium"
          >
            <ArrowUpDown size={16} />
            Sort: {sortBy === 'name' ? 'Name' : 'Stock'}
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/50">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Product Info</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Stock</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Price</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <Package className="text-slate-300" size={48} />
                      <p className="text-slate-500 font-medium">No products found matching your criteria.</p>
                      <button onClick={() => {setSearch(''); setFilterStatus('ALL'); setFilterLowStock(false);}} className="text-blue-600 text-sm">Clear filters</button>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredProducts.map(p => {
                  const category = categories.find(c => c.id === p.categoryId);
                  const isLowStock = p.stockQuantity <= p.reorderLevel;
                  return (
                    <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 font-bold shrink-0">
                            {p.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-semibold dark:text-white">{p.name}</p>
                            <p className="text-xs text-slate-500 font-mono uppercase">{p.sku}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-slate-600 dark:text-slate-400">{category?.name || 'Uncategorized'}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1">
                          <span className={`text-sm font-bold ${isLowStock ? 'text-red-600' : 'text-slate-800 dark:text-white'}`}>
                            {p.stockQuantity}
                          </span>
                          <span className="text-[10px] text-slate-400 uppercase">Min: {p.reorderLevel}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-semibold dark:text-white">${p.price.toLocaleString()}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                          p.status === ProductStatus.ACTIVE ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${p.status === ProductStatus.ACTIVE ? 'bg-emerald-500' : 'bg-slate-400'}`}></span>
                          {p.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => {setSelectedProduct(p); setIsMoveModalOpen(true);}}
                            title="Stock Movement"
                            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg"
                          >
                            <MoveHorizontal size={18} />
                          </button>
                          <button 
                            onClick={() => {setSelectedProduct(p); setIsEditModalOpen(true);}}
                            title="Edit"
                            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button 
                            onClick={() => {if(confirm('Are you sure you want to delete this product?')) deleteProduct(p.id)}}
                            title="Delete"
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      {isAddModalOpen && (
        <ProductModal 
          title="Add New Product"
          onClose={() => setIsAddModalOpen(false)}
          onSubmit={handleAddProduct}
          categories={categories}
        />
      )}

      {isEditModalOpen && selectedProduct && (
        <ProductModal 
          title="Edit Product"
          onClose={() => setIsEditModalOpen(false)}
          onSubmit={handleEditProduct}
          initialData={selectedProduct}
          categories={categories}
          isEdit
        />
      )}

      {isMoveModalOpen && selectedProduct && (
        <MovementModal
          product={selectedProduct}
          onClose={() => setIsMoveModalOpen(false)}
          onSubmit={handleMoveStock}
        />
      )}
    </div>
  );
};

const ProductModal: React.FC<any> = ({ title, onClose, onSubmit, categories, initialData, isEdit }) => {
  const [formData, setFormData] = useState(initialData || {
    name: '',
    sku: '',
    categoryId: categories[0]?.id || '',
    price: 0,
    stockQuantity: 0,
    reorderLevel: 5,
    status: ProductStatus.ACTIVE
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h2 className="text-xl font-bold dark:text-white">{title}</h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600"><Plus className="rotate-45" size={24} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-semibold mb-1 dark:text-white">Product Name</label>
              <input required type="text" value={formData.name} onChange={(e)=>setFormData({...formData, name: e.target.value})} className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 dark:text-white" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1 dark:text-white">SKU Code</label>
              <input required type="text" value={formData.sku} onChange={(e)=>setFormData({...formData, sku: e.target.value})} className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 dark:text-white" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1 dark:text-white">Category</label>
              <select value={formData.categoryId} onChange={(e)=>setFormData({...formData, categoryId: e.target.value})} className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 dark:text-white">
                {categories.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1 dark:text-white">Price ($)</label>
              <input required type="number" value={formData.price} onChange={(e)=>setFormData({...formData, price: e.target.value})} className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 dark:text-white" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1 dark:text-white">Reorder Level</label>
              <input required type="number" value={formData.reorderLevel} onChange={(e)=>setFormData({...formData, reorderLevel: e.target.value})} className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 dark:text-white" />
            </div>
            {!isEdit && (
              <div className="col-span-2">
                <label className="block text-sm font-semibold mb-1 dark:text-white">Initial Stock</label>
                <input required type="number" value={formData.stockQuantity} onChange={(e)=>setFormData({...formData, stockQuantity: e.target.value})} className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 dark:text-white" />
              </div>
            )}
            {isEdit && (
              <div className="col-span-2">
                 <label className="block text-sm font-semibold mb-1 dark:text-white">Status</label>
                 <div className="flex gap-4">
                   <label className="flex items-center gap-2">
                     <input type="radio" checked={formData.status === ProductStatus.ACTIVE} onChange={()=>setFormData({...formData, status: ProductStatus.ACTIVE})} /> 
                     <span className="text-sm dark:text-white">Active</span>
                   </label>
                   <label className="flex items-center gap-2">
                     <input type="radio" checked={formData.status === ProductStatus.INACTIVE} onChange={()=>setFormData({...formData, status: ProductStatus.INACTIVE})} /> 
                     <span className="text-sm dark:text-white">Inactive</span>
                   </label>
                 </div>
              </div>
            )}
          </div>
          <div className="pt-4 flex gap-3">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl font-bold">Cancel</button>
            <button type="submit" className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/20">Save Product</button>
          </div>
        </form>
      </div>
    </div>
  );
}

const MovementModal: React.FC<any> = ({ product, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    productId: product.id,
    quantity: 1,
    type: MovementType.IN,
    reason: REASONS[0]
  });

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <MoveHorizontal className="text-blue-600" />
             <h2 className="text-xl font-bold dark:text-white">Stock Movement</h2>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400"><Plus className="rotate-45" size={24} /></button>
        </div>
        <div className="p-6">
          <div className="mb-6 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
            <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Current Item</p>
            <p className="text-sm font-bold dark:text-white">{product.name}</p>
            <p className="text-xs text-slate-500">Current Stock: <span className="font-bold">{product.stockQuantity}</span></p>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-1 dark:text-white">Movement Type</label>
              <div className="grid grid-cols-3 gap-2">
                {[MovementType.IN, MovementType.OUT, MovementType.ADJUSTMENT].map(type => (
                  <button 
                    key={type}
                    onClick={() => setFormData({...formData, type})}
                    className={`px-2 py-2 rounded-lg text-xs font-bold border transition-all ${
                      formData.type === type ? 'bg-blue-600 border-blue-600 text-white shadow-md' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1 dark:text-white">Quantity</label>
              <input 
                type="number" 
                min="1"
                value={formData.quantity}
                onChange={(e) => setFormData({...formData, quantity: e.target.value as any})}
                className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 dark:text-white font-bold text-lg" 
              />
              {formData.type === MovementType.OUT && Number(formData.quantity) > product.stockQuantity && (
                <p className="text-xs text-red-500 mt-1 font-medium">Warning: Insufficient stock available</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1 dark:text-white">Reason</label>
              <select 
                value={formData.reason}
                onChange={(e) => setFormData({...formData, reason: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
              >
                {REASONS.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div className="pt-4 flex gap-3">
              <button 
                onClick={() => {
                  if (formData.type === MovementType.OUT && Number(formData.quantity) > product.stockQuantity) {
                    alert('Cannot move out more than available stock.');
                    return;
                  }
                  onSubmit(formData);
                }}
                className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/20"
              >
                Confirm Movement
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Products;
