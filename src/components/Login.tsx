import React, { useState } from 'react';
import { LogIn, ShieldCheck } from 'lucide-react';
import { Settings } from '../types';
import { motion } from 'motion/react';

interface LoginProps {
  onLogin: (u: string, p: string) => void;
  settings: Settings;
}

export default function Login({ onLogin, settings }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(username, password);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden border border-slate-200 dark:border-slate-700"
    >
      <div className="p-8">
        <div className="flex flex-col items-center mb-8">
          <img 
            src={settings.logoUrl} 
            alt="Logo" 
            className="w-20 h-20 object-contain mb-4"
            referrerPolicy="no-referrer"
          />
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white text-center">
            {settings.schoolName}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Sistem Pembayaran SPP</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="admin"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="••••••••"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2"
          >
            <LogIn size={20} />
            Masuk Sekarang
          </button>
        </form>
      </div>
      <div className="p-4 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-700 text-center">
        <p className="text-xs text-slate-400 flex items-center justify-center gap-1">
          <ShieldCheck size={14} /> Secure Authentication System
        </p>
      </div>
    </motion.div>
  );
}
