import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { SPP, TahunAjaran } from '../types';
import { Plus, Edit2, Trash2, DollarSign } from 'lucide-react';
import { toast } from 'sonner';

export default function SPPManager() {
  const [spp, setSpp] = useState<SPP[]>([]);
  const [tahun, setTahun] = useState<TahunAjaran[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ tahunAjaranId: '', nominal: 0 });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [s, t] = await Promise.all([api.getSPP(), api.getTahunAjaran()]);
    setSpp(s);
    setTahun(t);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    let updated;
    if (editingId) {
      updated = spp.map(s => s.id === editingId ? { ...s, ...formData } : s);
    } else {
      updated = [...spp, { id: Date.now().toString(), ...formData }];
    }
    await api.saveSPP(updated);
    setSpp(updated);
    setIsModalOpen(false);
    setFormData({ tahunAjaranId: '', nominal: 0 });
    setEditingId(null);
    toast.success('Data nominal SPP disimpan');
  };

  const formatIDR = (val: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(val);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Manajemen Nominal SPP</h2>
        <button 
          onClick={() => { setIsModalOpen(true); setEditingId(null); setFormData({ tahunAjaranId: '', nominal: 0 }); }}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2"
        >
          <Plus size={18} /> Atur Nominal
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-slate-900/50">
            <tr>
              <th className="px-6 py-3 text-sm font-medium text-slate-500">Tahun Ajaran</th>
              <th className="px-6 py-3 text-sm font-medium text-slate-500">Nominal</th>
              <th className="px-6 py-3 text-sm font-medium text-slate-500 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {spp.map(s => (
              <tr key={s.id}>
                <td className="px-6 py-4 font-medium">
                  {tahun.find(t => t.id === s.tahunAjaranId)?.tahun || 'Unknown'}
                </td>
                <td className="px-6 py-4 font-bold text-blue-600">{formatIDR(s.nominal)}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => { setEditingId(s.id); setFormData({ tahunAjaranId: s.tahunAjaranId, nominal: s.nominal }); setIsModalOpen(true); }} className="p-1 text-blue-500"><Edit2 size={16}/></button>
                    <button onClick={async () => { if(confirm('Hapus?')) { const u = spp.filter(x => x.id !== s.id); await api.saveSPP(u); setSpp(u); } }} className="p-1 text-red-500"><Trash2 size={16}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl w-full max-w-sm">
            <h3 className="text-lg font-bold mb-4">{editingId ? 'Edit Nominal' : 'Atur Nominal SPP'}</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Tahun Ajaran</label>
                <select 
                  required
                  value={formData.tahunAjaranId}
                  onChange={e => setFormData({...formData, tahunAjaranId: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border dark:bg-slate-900 dark:border-slate-700"
                >
                  <option value="">Pilih Tahun</option>
                  {tahun.map(t => <option key={t.id} value={t.id}>{t.tahun}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Nominal (Rp)</label>
                <input 
                  type="number" 
                  value={formData.nominal} 
                  onChange={e => setFormData({...formData, nominal: Number(e.target.value)})} 
                  className="w-full px-4 py-2 rounded-lg border dark:bg-slate-900 dark:border-slate-700"
                  required
                />
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2">Batal</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
