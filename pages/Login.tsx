
import React, { useState, useContext } from 'react';
import { AppContext } from '../App';
import { ShieldCheck, LogIn } from 'lucide-react';

const Login: React.FC = () => {
  const context = useContext(AppContext);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  if (!context) return null;
  const { setUser } = context;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setUser({ name, isAuthenticated: true });
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md p-8 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex flex-col items-center mb-8">
           <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-3xl mb-4 shadow-xl shadow-blue-500/20">A</div>
           <h1 className="text-2xl font-bold dark:text-white">AD PVT LTD</h1>
           <p className="text-slate-500 text-sm">Inventory Management System</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold mb-2 dark:text-white">Full Name</label>
            <input 
              required
              autoFocus
              type="text" 
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2 dark:text-white">Password (Demo - anything works)</label>
            <input 
              required
              type="password" 
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold text-lg shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>
                <LogIn size={20} />
                Sign In
              </>
            )}
          </button>
        </form>

        <div className="mt-10 pt-6 border-t border-slate-100 dark:border-slate-800 text-center">
           <div className="flex items-center justify-center gap-2 text-slate-400 text-xs uppercase tracking-widest font-bold mb-4">
             <ShieldCheck size={14} />
             Secure Demo Environment
           </div>
           <p className="text-[10px] text-slate-400">© 2024 AD PVT LTD. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
