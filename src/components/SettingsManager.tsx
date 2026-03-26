import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Settings } from '../types';
import { Save, RefreshCw, Palette, Type, Layout, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';

interface SettingsManagerProps {
  settings: Settings;
  onSave: () => void;
}

export default function SettingsManager({ settings, onSave }: SettingsManagerProps) {
  const [form, setForm] = useState<Settings>(settings);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSave = async () => {
    await api.saveSettings(form);
    toast.success('Pengaturan berhasil disimpan!');
    onSave();
  };

  const handleChange = (key: keyof Settings, value: any) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="max-w-4xl space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Branding */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Type className="text-blue-500" size={20} />
            <h3 className="text-lg font-bold">Pengaturan Branding</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Nama Sekolah / Aplikasi</label>
              <input 
                type="text" 
                value={form.schoolName}
                onChange={(e) => handleChange('schoolName', e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">URL Logo</label>
              <div className="flex gap-4 items-center">
                <input 
                  type="text" 
                  value={form.logoUrl}
                  onChange={(e) => handleChange('logoUrl', e.target.value)}
                  className="flex-1 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
                />
                <img src={form.logoUrl} alt="Preview" className="w-10 h-10 object-contain" referrerPolicy="no-referrer" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Footer Text</label>
              <input 
                type="text" 
                value={form.footerText}
                onChange={(e) => handleChange('footerText', e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Theme */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Palette className="text-purple-500" size={20} />
            <h3 className="text-lg font-bold">Pengaturan Tema</h3>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Primary Color</label>
              <div className="flex gap-2">
                <input 
                  type="color" 
                  value={form.primaryColor}
                  onChange={(e) => handleChange('primaryColor', e.target.value)}
                  className="w-10 h-10 rounded cursor-pointer"
                />
                <input 
                  type="text" 
                  value={form.primaryColor}
                  onChange={(e) => handleChange('primaryColor', e.target.value)}
                  className="flex-1 px-2 py-1 text-xs rounded border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Secondary Color</label>
              <div className="flex gap-2">
                <input 
                  type="color" 
                  value={form.secondaryColor}
                  onChange={(e) => handleChange('secondaryColor', e.target.value)}
                  className="w-10 h-10 rounded cursor-pointer"
                />
                <input 
                  type="text" 
                  value={form.secondaryColor}
                  onChange={(e) => handleChange('secondaryColor', e.target.value)}
                  className="flex-1 px-2 py-1 text-xs rounded border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Background</label>
              <div className="flex gap-2">
                <input 
                  type="color" 
                  value={form.backgroundColor}
                  onChange={(e) => handleChange('backgroundColor', e.target.value)}
                  className="w-10 h-10 rounded cursor-pointer"
                />
                <input 
                  type="text" 
                  value={form.backgroundColor}
                  onChange={(e) => handleChange('backgroundColor', e.target.value)}
                  className="flex-1 px-2 py-1 text-xs rounded border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Button Color</label>
              <div className="flex gap-2">
                <input 
                  type="color" 
                  value={form.buttonColor}
                  onChange={(e) => handleChange('buttonColor', e.target.value)}
                  className="w-10 h-10 rounded cursor-pointer"
                />
                <input 
                  type="text" 
                  value={form.buttonColor}
                  onChange={(e) => handleChange('buttonColor', e.target.value)}
                  className="flex-1 px-2 py-1 text-xs rounded border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Dark Mode</p>
                <p className="text-xs text-slate-500">Aktifkan tema gelap</p>
              </div>
              <button 
                onClick={() => handleChange('darkMode', !form.darkMode)}
                className={`w-12 h-6 rounded-full transition-all relative ${form.darkMode ? 'bg-blue-600' : 'bg-slate-300'}`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${form.darkMode ? 'left-7' : 'left-1'}`} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2 mb-6">
          <Layout className="text-green-500" size={20} />
          <h3 className="text-lg font-bold">Live Preview</h3>
        </div>
        
        <div 
          className="p-8 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col items-center gap-4"
          style={{ backgroundColor: form.darkMode ? '#0f172a' : form.backgroundColor }}
        >
          <img src={form.logoUrl} alt="Logo" className="w-16 h-16 object-contain" referrerPolicy="no-referrer" />
          <h4 className="text-xl font-bold" style={{ color: form.darkMode ? '#fff' : '#1e293b' }}>{form.schoolName}</h4>
          <button 
            className="px-6 py-2 rounded-lg font-bold text-white shadow-lg transition-all"
            style={{ backgroundColor: form.buttonColor }}
          >
            Contoh Tombol
          </button>
          <p className="text-xs mt-4" style={{ color: form.darkMode ? '#94a3b8' : '#64748b' }}>{form.footerText}</p>
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <button 
          onClick={() => setForm(settings)}
          className="px-6 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center gap-2"
        >
          <RefreshCw size={18} />
          Reset
        </button>
        <button 
          onClick={handleSave}
          className="px-8 py-2 rounded-xl bg-blue-600 text-white font-bold shadow-lg shadow-blue-500/30 hover:bg-blue-700 transition-all flex items-center gap-2"
        >
          <Save size={18} />
          Simpan Pengaturan
        </button>
      </div>
    </div>
  );
}
