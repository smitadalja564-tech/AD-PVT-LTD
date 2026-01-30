
import React, { useContext } from 'react';
import { AppContext } from '../App';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, Cell
} from 'recharts';
import { Package, ShoppingCart, AlertTriangle, TrendingUp, ArrowUpRight, ArrowDownRight, Clock } from 'lucide-react';
import { MovementType } from '../types';

const Dashboard: React.FC = () => {
  const context = useContext(AppContext);
  if (!context) return null;

  const { products, movements, categories } = context;

  const totalProducts = products.length;
  const totalStock = products.reduce((acc, p) => acc + p.stockQuantity, 0);
  const lowStockCount = products.filter(p => p.stockQuantity <= p.reorderLevel).length;
  
  // Calculate Movement Stats
  const movementsLast7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    const dateStr = date.toISOString().split('T')[0];
    
    const dayIn = movements
      .filter(m => m.timestamp.split('T')[0] === dateStr && m.type === MovementType.IN)
      .reduce((acc, m) => acc + m.quantity, 0);
    
    const dayOut = movements
      .filter(m => m.timestamp.split('T')[0] === dateStr && m.type === MovementType.OUT)
      .reduce((acc, m) => acc + m.quantity, 0);

    return {
      name: date.toLocaleDateString('en-US', { weekday: 'short' }),
      in: dayIn,
      out: dayOut
    };
  });

  const recentProducts = [...products].sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  ).slice(0, 5);

  const recentMovements = movements.slice(0, 5);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Business Overview</h1>
          <p className="text-slate-500 dark:text-slate-400">Welcome back. Here's what's happening with your inventory.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors">
            Download Report
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg shadow-blue-500/20 transition-all">
            Add New Product
          </button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Total Products" 
          value={totalProducts} 
          icon={<Package className="text-blue-600" />} 
          trend="+2 this week"
          trendUp={true}
          bgClass="bg-blue-50 dark:bg-blue-900/10"
        />
        <MetricCard 
          title="Stock Level" 
          value={totalStock} 
          icon={<ShoppingCart className="text-emerald-600" />} 
          trend="In optimal range"
          trendUp={true}
          bgClass="bg-emerald-50 dark:bg-emerald-900/10"
        />
        <MetricCard 
          title="Low Stock Alert" 
          value={lowStockCount} 
          icon={<AlertTriangle className="text-amber-600" />} 
          trend={lowStockCount > 0 ? "Action required" : "All healthy"}
          trendUp={lowStockCount === 0}
          bgClass="bg-amber-50 dark:bg-amber-900/10"
        />
        <MetricCard 
          title="Active Categories" 
          value={categories.length} 
          icon={<TrendingUp className="text-purple-600" />} 
          trend="Organized"
          trendUp={true}
          bgClass="bg-purple-50 dark:bg-purple-900/10"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold dark:text-white">Stock Movement (7 Days)</h2>
            <select className="bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-sm px-3 py-1 text-slate-600 dark:text-slate-400">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={movementsLast7Days}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  cursor={{ fill: '#f1f5f9' }}
                />
                <Legend iconType="circle" />
                <Bar dataKey="in" name="Stock In" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="out" name="Stock Out" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recently Added Products */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h2 className="text-lg font-bold mb-4 dark:text-white">Recently Added</h2>
          <div className="space-y-4">
            {recentProducts.length === 0 ? (
              <p className="text-center py-10 text-slate-500">No products yet</p>
            ) : (
              recentProducts.map(product => (
                <div key={product.id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 font-bold">
                    {product.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate dark:text-white">{product.name}</p>
                    <p className="text-xs text-slate-500">{product.sku}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold dark:text-white">${product.price}</p>
                    <p className="text-xs text-slate-500">Qty: {product.stockQuantity}</p>
                  </div>
                </div>
              ))
            )}
          </div>
          <button className="w-full mt-6 py-2 text-sm font-semibold text-blue-600 border border-blue-600/20 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
            View All Products
          </button>
        </div>
      </div>

      {/* Movement History Mini Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h2 className="text-lg font-bold dark:text-white">Recent Movements</h2>
          <button className="text-blue-600 text-sm font-semibold hover:underline">Full History</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/50">
              <tr>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Product</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Qty</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Reason</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {recentMovements.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-slate-500">No recent movements</td>
                </tr>
              ) : (
                recentMovements.map(m => {
                  const product = products.find(p => p.id === m.productId);
                  return (
                    <tr key={m.id} className="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                      <td className="px-6 py-4">
                        <span className="text-sm font-medium dark:text-white">{product?.name || 'Unknown'}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                          m.type === MovementType.IN ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                          m.type === MovementType.OUT ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                          'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                        }`}>
                          {m.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm dark:text-white">{m.quantity}</td>
                      <td className="px-6 py-4 text-sm text-slate-500">{m.reason}</td>
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {new Date(m.timestamp).toLocaleDateString()}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const MetricCard: React.FC<{ 
  title: string; 
  value: number; 
  icon: React.ReactNode; 
  trend: string;
  trendUp: boolean;
  bgClass: string;
}> = ({ title, value, icon, trend, trendUp, bgClass }) => (
  <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow group">
    <div className="flex justify-between items-start">
      <div className={`p-3 rounded-xl ${bgClass} transition-transform group-hover:scale-110`}>
        {icon}
      </div>
      <div className={`flex items-center gap-1 text-xs font-medium ${trendUp ? 'text-emerald-600' : 'text-amber-600'}`}>
        {trendUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {trend}
      </div>
    </div>
    <div className="mt-4">
      <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{title}</p>
      <h3 className="text-3xl font-bold mt-1 dark:text-white">{value}</h3>
    </div>
  </div>
);

export default Dashboard;
