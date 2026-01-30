
import React, { useContext } from 'react';
import { AppContext } from '../App';
import { FileDown, Printer, BarChart3, TrendingDown, ShoppingBag } from 'lucide-react';

const Reports: React.FC = () => {
  const context = useContext(AppContext);
  if (!context) return null;

  const { products, categories, settings } = context;

  const exportCSV = () => {
    const headers = ['SKU', 'Product Name', 'Category', 'Price', 'Stock', 'Reorder Level', 'Status'];
    const rows = products.map(p => {
      const cat = categories.find(c => c.id === p.categoryId);
      return [
        p.sku,
        p.name,
        cat?.name || 'N/A',
        p.price,
        p.stockQuantity,
        p.reorderLevel,
        p.status
      ].join(',');
    });

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `stock_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
  };

  const totalValue = products.reduce((acc, p) => acc + (p.price * p.stockQuantity), 0);
  const lowStockCount = products.filter(p => p.stockQuantity <= p.reorderLevel).length;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold dark:text-white">Reports & Export</h1>
          <p className="text-slate-500 dark:text-slate-400">Generate and export inventory data for analysis.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-semibold shadow-sm hover:bg-slate-50"
          >
            <Printer size={18} /> Print
          </button>
          <button 
            onClick={exportCSV}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-semibold shadow-lg shadow-blue-500/20"
          >
            <FileDown size={18} /> Export CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
             <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-xl"><BarChart3 /></div>
             <h3 className="font-bold dark:text-white">Inventory Valuation</h3>
          </div>
          <p className="text-3xl font-bold dark:text-white">${totalValue.toLocaleString()}</p>
          <p className="text-sm text-slate-500 mt-1">Combined retail value of all stock</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
             <div className="p-3 bg-red-50 dark:bg-red-900/20 text-red-600 rounded-xl"><TrendingDown /></div>
             <h3 className="font-bold dark:text-white">Low Stock Items</h3>
          </div>
          <p className="text-3xl font-bold dark:text-white">{lowStockCount}</p>
          <p className="text-sm text-slate-500 mt-1">Products needing immediate restock</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
             <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 rounded-xl"><ShoppingBag /></div>
             <h3 className="font-bold dark:text-white">Total SKUs</h3>
          </div>
          <p className="text-3xl font-bold dark:text-white">{products.length}</p>
          <p className="text-sm text-slate-500 mt-1">Unique products in catalog</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800">
           <h2 className="text-lg font-bold dark:text-white">Current Stock Summary</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/50">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Product</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">SKU</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Category</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-right">In Stock</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-right">Unit Price</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-right">Total Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {products.map(p => {
                const category = categories.find(c => c.id === p.categoryId);
                const value = p.price * p.stockQuantity;
                return (
                  <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800">
                    <td className="px-6 py-4 text-sm font-semibold dark:text-white">{p.name}</td>
                    <td className="px-6 py-4 text-xs font-mono text-slate-500">{p.sku}</td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{category?.name || 'N/A'}</td>
                    <td className="px-6 py-4 text-sm font-bold text-right dark:text-white">{p.stockQuantity}</td>
                    <td className="px-6 py-4 text-sm text-right text-slate-600 dark:text-slate-400">${p.price.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm font-bold text-right dark:text-white">${value.toLocaleString()}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="bg-slate-50 dark:bg-slate-800/50 font-bold">
              <tr>
                <td colSpan={5} className="px-6 py-4 text-sm text-right dark:text-white uppercase tracking-wider">Grand Total</td>
                <td className="px-6 py-4 text-sm text-right text-blue-600 dark:text-blue-400 font-bold text-lg">${totalValue.toLocaleString()}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Print View Hidden Component */}
      <div className="print-only p-10">
        <h1 className="text-3xl font-bold mb-2">{settings.companyName} - Stock Report</h1>
        <p className="text-slate-500 mb-8">Generated on: {new Date().toLocaleString()}</p>
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b-2 border-slate-900">
              <th className="text-left py-2">Product</th>
              <th className="text-left py-2">SKU</th>
              <th className="text-right py-2">Stock</th>
              <th className="text-right py-2">Value</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} className="border-b border-slate-200">
                <td className="py-2">{p.name}</td>
                <td className="py-2 text-xs">{p.sku}</td>
                <td className="py-2 text-right">{p.stockQuantity}</td>
                <td className="py-2 text-right">${(p.price * p.stockQuantity).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reports;
