import React, { useState, useEffect } from 'react';
import { api } from './services/api';
import { Settings } from './types';
import { Toaster, toast } from 'sonner';
import { LogIn, LayoutDashboard, Users, GraduationCap, Calendar, CreditCard, Settings as SettingsIcon, LogOut, FileText, Bell, User as UserIcon, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Components
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import SiswaManager from './components/SiswaManager';
import KelasManager from './components/KelasManager';
import TahunAjaranManager from './components/TahunAjaranManager';
import SPPManager from './components/SPPManager';
import TransaksiManager from './components/TransaksiManager';
import SettingsManager from './components/SettingsManager';
import LaporanManager from './components/LaporanManager';
import ParentDashboard from './components/ParentDashboard';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<{ username: string; role: string } | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const auth = api.getAuth();
    if (auth) {
      setIsLoggedIn(true);
      setUser(auth);
    }
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const s = await api.getSettings();
    setSettings(s);
    applyTheme(s);
    setLoading(false);
  };

  const applyTheme = (s: Settings) => {
    const root = document.documentElement;
    root.style.setProperty('--primary', s.primaryColor);
    root.style.setProperty('--secondary', s.secondaryColor);
    root.style.setProperty('--background', s.darkMode ? '#0f172a' : s.backgroundColor);
    root.style.setProperty('--button', s.buttonColor);
    
    if (s.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  };

  const handleLogin = async (username: string, pass: string) => {
    const success = await api.checkLogin(username, pass);
    if (success) {
      setIsLoggedIn(true);
      setUser({ username, role: 'admin' });
      toast.success('Login Berhasil!');
    } else {
      toast.error('Username atau Password Salah!');
    }
  };

  const handleLogout = () => {
    api.logoutUser();
    setIsLoggedIn(false);
    setUser(null);
    toast.info('Logged out');
  };

  if (loading) return <div className="h-screen w-screen flex items-center justify-center">Loading...</div>;

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4">
        <Login onLogin={handleLogin} settings={settings!} />
        <Toaster position="top-center" />
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'siswa': return <SiswaManager />;
      case 'kelas': return <KelasManager />;
      case 'tahun': return <TahunAjaranManager />;
      case 'spp': return <SPPManager />;
      case 'transaksi': return <TransaksiManager />;
      case 'laporan': return <LaporanManager />;
      case 'settings': return <SettingsManager settings={settings!} onSave={loadSettings} />;
      case 'parent': return <ParentDashboard />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className={cn("min-h-screen flex flex-col md:flex-row bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300")}>
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={handleLogout} 
        settings={settings!}
        user={user!}
      />
      
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold capitalize">{activeTab.replace('-', ' ')}</h1>
            <p className="text-slate-500 dark:text-slate-400">Selamat datang kembali, {user?.username}</p>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => {
                const newSettings = { ...settings!, darkMode: !settings!.darkMode };
                api.saveSettings(newSettings);
                setSettings(newSettings);
                applyTheme(newSettings);
              }}
              className="p-2 rounded-full bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700"
            >
              {settings?.darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div className="flex items-center gap-2 bg-white dark:bg-slate-800 p-2 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
                <UserIcon size={18} />
              </div>
              <span className="font-medium hidden sm:inline">{user?.username}</span>
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
      
      <Toaster position="top-right" />
    </div>
  );
}
