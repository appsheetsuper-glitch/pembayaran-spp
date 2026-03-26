import React from 'react';
import { LayoutDashboard, Users, GraduationCap, Calendar, CreditCard, Settings as SettingsIcon, LogOut, FileText, UserCircle } from 'lucide-react';
import { Settings, User } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  settings: Settings;
  user: User;
}

export default function Sidebar({ activeTab, setActiveTab, onLogout, settings, user }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'siswa', label: 'Data Siswa', icon: Users },
    { id: 'kelas', label: 'Data Kelas', icon: GraduationCap },
    { id: 'tahun', label: 'Tahun Ajaran', icon: Calendar },
    { id: 'spp', label: 'Nominal SPP', icon: CreditCard },
    { id: 'transaksi', label: 'Transaksi', icon: CreditCard },
    { id: 'laporan', label: 'Laporan', icon: FileText },
    { id: 'parent', label: 'Dashboard Orang Tua', icon: UserCircle },
    { id: 'settings', label: 'Pengaturan', icon: SettingsIcon },
  ];

  return (
    <aside className="w-full md:w-72 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col h-screen sticky top-0 z-20">
      <div className="p-6 flex items-center gap-3 border-b border-slate-100 dark:border-slate-700">
        <img 
          src={settings.logoUrl} 
          alt="Logo" 
          className="w-10 h-10 object-contain"
          referrerPolicy="no-referrer"
        />
        <div className="overflow-hidden">
          <h2 className="font-bold text-slate-800 dark:text-white truncate">{settings.schoolName}</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Admin Panel</p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === item.id
                ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50'
            }`}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100 dark:border-slate-700">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
        <div className="mt-4 text-center">
          <p className="text-[10px] text-slate-400">{settings.footerText}</p>
        </div>
      </div>
    </aside>
  );
}
