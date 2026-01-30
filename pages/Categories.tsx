
import React, { useContext, useState } from 'react';
import { AppContext } from '../App';
import { Plus, Edit2, Trash2, Tags, Search } from 'lucide-react';

const Categories: React.FC = () => {
  const context = useContext(AppContext);
  if (!context) return null;

  const { categories, addCategory, updateCategory, deleteCategory, products } = context;
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const [newCatName, setNewCatName] = useState('');
  const [search, setSearch] = useState('');

  const filteredCategories = categories.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  const handleSave = () => {
    if (!newCatName.trim()) return;
    if (editingCategory) {
      updateCategory(editingCategory.id, newCatName);
    } else {
      addCategory(newCatName);
    }
    setNewCatName('');
    setEditingCategory(null);
    setIsAddModalOpen(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold dark:text-white">Categories</h1>
          <p className="text-slate-500 dark:text-slate-400">Organize your products with categories.</p>
        </div>
        <button 
          onClick={() => {setEditingCategory(null); setNewCatName(''); setIsAddModalOpen(true);}}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-semibold shadow-lg shadow-blue-500/20"
        >
          <Plus size={20} />
          New Category
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Filter categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none dark:text-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredCategories.length === 0 ? (
          <div className="col-span-2 text-center py-20 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
            <Tags className="mx-auto text-slate-300 mb-2" size={48} />
            <p className="text-slate-500">No categories found.</p>
          </div>
        ) : (
          filteredCategories.map(cat => {
            const prodCount = products.filter(p => p.categoryId === cat.id).length;
            return (
              <div key={cat.id} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                    <Tags size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold dark:text-white">{cat.name}</h3>
                    <p className="text-xs text-slate-500">{prodCount} products linked</p>
                  </div>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => {setEditingCategory(cat); setNewCatName(cat.name); setIsAddModalOpen(true);}}
                    className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button 
                    onClick={() => {if(confirm('Delete category?')) deleteCategory(cat.id)}}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800">
               <h2 className="text-xl font-bold dark:text-white">{editingCategory ? 'Edit Category' : 'Add Category'}</h2>
            </div>
            <div className="p-6">
              <label className="block text-sm font-semibold mb-2 dark:text-white">Category Name</label>
              <input 
                autoFocus
                type="text" 
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                placeholder="Enter name..."
              />
              <div className="mt-6 flex gap-3">
                <button onClick={() => setIsAddModalOpen(false)} className="flex-1 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl font-bold">Cancel</button>
                <button onClick={handleSave} className="flex-1 py-2 bg-blue-600 text-white rounded-xl font-bold">Save</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Categories;
