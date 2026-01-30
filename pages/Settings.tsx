
import React, { useContext } from 'react';
import { AppContext } from '../App';
import { Moon, Sun, Building2, UserCircle, BellRing, ShieldCheck } from 'lucide-react';

const Settings: React.FC = () => {
  const context = useContext(AppContext);
  if (!context) return null;

  const { settings, updateSettings, user } = context;

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold dark:text-white">Settings</h1>
        <p className="text-slate-500 dark:text-slate-400">Manage application preferences and company profile.</p>
      </div>

      <div className="space-y-6">
        <section className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <Building2 className="text-blue-600" />
            <h2 className="text-lg font-bold dark:text-white">Company Information</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-1 dark:text-white">Display Name</label>
              <input 
                type="text" 
                value={settings.companyName}
                onChange={(e) => updateSettings({ companyName: e.target.value })}
                className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
              />
              <p className="text-xs text-slate-500 mt-1">This name appears in headers, reports and printouts.</p>
            </div>
          </div>
        </section>

        <section className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <Sun className="text-blue-600 dark:hidden" />
            <Moon className="text-blue-400 hidden dark:block" />
            <h2 className="text-lg font-bold dark:text-white">Interface Preferences</h2>
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
            <div>
              <p className="font-semibold dark:text-white">Dark Mode</p>
              <p className="text-sm text-slate-500">Switch between light and dark themes</p>
            </div>
            <button 
              onClick={() => updateSettings({ darkMode: !settings.darkMode })}
              className={`w-14 h-7 rounded-full p-1 transition-colors ${settings.darkMode ? 'bg-blue-600' : 'bg-slate-300'}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full transition-transform ${settings.darkMode ? 'translate-x-7' : 'translate-x-0'}`}></div>
            </button>
          </div>
        </section>

        <section className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm opacity-50 cursor-not-allowed">
          <div className="flex items-center gap-3 mb-6">
            <ShieldCheck className="text-slate-400" />
            <h2 className="text-lg font-bold dark:text-white">Security (Demo Only)</h2>
          </div>
          <div className="space-y-4">
             <div className="flex items-center justify-between">
                <p className="text-sm dark:text-white font-medium">Two-Factor Authentication</p>
                <span className="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-slate-500">Enterprise Only</span>
             </div>
             <div className="flex items-center justify-between">
                <p className="text-sm dark:text-white font-medium">Activity Logs</p>
                <span className="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-slate-500">Always Active</span>
             </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Settings;
