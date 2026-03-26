import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Kelas } from '../types';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export default function KelasManager() {
  const [kelas, setKelas] = useState<Kelas[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [nama, setNama] = useState('');

  useEffect(() => {
    api.getKelas().then(setKelas);
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    let updated;
    if (editingId) {
      updated = kelas.map(k => k.id === editingId ? { ...k, nama } : k);
    } else {
      updated = [...kelas, { id: Date.now().toString(), nama }];
    }
    await api.saveKelas(updated);
    setKelas(updated);
    setIsModalOpen(false);
    setNama('');
    setEditingId(null);
    toast.success('Data kelas disimpan');
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Manajemen Kelas</h2>
        <button 
          onClick={() => { setIsModalOpen(true); setEditingId(null); setNama(''); }}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2"
        >
          <Plus size={18} /> Tambah Kelas
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-slate-900/50">
            <tr>
              <th className="px-6 py-3 text-sm font-medium text-slate-500">Nama Kelas</th>
              <th className="px-6 py-3 text-sm font-medium text-slate-500 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {kelas.map(k => (
              <tr key={k.id}>
                <td className="px-6 py-4 font-medium">{k.nama}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => { setEditingId(k.id); setNama(k.nama); setIsModalOpen(true); }} className="p-1 text-blue-500"><Edit2 size={16}/></button>
                    <button onClick={async () => { if(confirm('Hapus?')) { const u = kelas.filter(x => x.id !== k.id); await api.saveKelas(u); setKelas(u); } }} className="p-1 text-red-500"><Trash2 size={16}/></button>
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
            <h3 className="text-lg font-bold mb-4">{editingId ? 'Edit Kelas' : 'Tambah Kelas'}</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <input 
                type="text" 
                value={nama} 
                onChange={e => setNama(e.target.value)} 
                placeholder="Contoh: X-IPA-1"
                className="w-full px-4 py-2 rounded-lg border dark:bg-slate-900 dark:border-slate-700"
                required
              />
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
