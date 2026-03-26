import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Siswa, Kelas, TahunAjaran } from '../types';
import { Plus, Search, Edit2, Trash2, UserPlus, Filter } from 'lucide-react';
import { toast } from 'sonner';

export default function SiswaManager() {
  const [siswa, setSiswa] = useState<Siswa[]>([]);
  const [kelas, setKelas] = useState<Kelas[]>([]);
  const [tahun, setTahun] = useState<TahunAjaran[]>([]);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ nama: '', nis: '', kelasId: '', tahunAjaranId: '' });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [s, k, t] = await Promise.all([api.getSiswa(), api.getKelas(), api.getTahunAjaran()]);
    setSiswa(s);
    setKelas(k);
    setTahun(t);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    let updated;
    if (editingId) {
      updated = siswa.map(s => s.id === editingId ? { ...s, ...formData } : s);
      toast.success('Data siswa diperbarui');
    } else {
      const newSiswa: Siswa = { id: Date.now().toString(), ...formData };
      updated = [...siswa, newSiswa];
      toast.success('Siswa baru ditambahkan');
    }
    await api.saveSiswa(updated);
    setSiswa(updated);
    setIsModalOpen(false);
    setFormData({ nama: '', nis: '', kelasId: '', tahunAjaranId: '' });
    setEditingId(null);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Hapus siswa ini?')) {
      const updated = siswa.filter(s => s.id !== id);
      await api.saveSiswa(updated);
      setSiswa(updated);
      toast.info('Siswa dihapus');
    }
  };

  const filteredSiswa = siswa.filter(s => 
    s.nama.toLowerCase().includes(search.toLowerCase()) || 
    s.nis.includes(search)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Cari nama atau NIS..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button 
          onClick={() => {
            setEditingId(null);
            setFormData({ nama: '', nis: '', kelasId: '', tahunAjaranId: '' });
            setIsModalOpen(true);
          }}
          className="px-6 py-2 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 flex items-center gap-2"
        >
          <UserPlus size={18} />
          Tambah Siswa
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 text-sm uppercase">
              <tr>
                <th className="px-6 py-4 font-medium">NIS</th>
                <th className="px-6 py-4 font-medium">Nama Lengkap</th>
                <th className="px-6 py-4 font-medium">Kelas</th>
                <th className="px-6 py-4 font-medium">Tahun Ajaran</th>
                <th className="px-6 py-4 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {filteredSiswa.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-all">
                  <td className="px-6 py-4 font-mono text-sm">{s.nis}</td>
                  <td className="px-6 py-4 font-bold">{s.nama}</td>
                  <td className="px-6 py-4 text-sm">
                    {kelas.find(k => k.id === s.kelasId)?.nama || '-'}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    {tahun.find(t => t.id === s.tahunAjaranId)?.tahun || '-'}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => {
                          setEditingId(s.id);
                          setFormData({ nama: s.nama, nis: s.nis, kelasId: s.kelasId, tahunAjaranId: s.tahunAjaranId });
                          setIsModalOpen(true);
                        }}
                        className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(s.id)}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredSiswa.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                    Tidak ada data siswa ditemukan
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 w-full max-w-md rounded-2xl shadow-2xl p-8">
            <h3 className="text-xl font-bold mb-6">{editingId ? 'Edit Siswa' : 'Tambah Siswa Baru'}</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">NIS</label>
                <input 
                  type="text" 
                  required
                  value={formData.nis}
                  onChange={e => setFormData({...formData, nis: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Nama Lengkap</label>
                <input 
                  type="text" 
                  required
                  value={formData.nama}
                  onChange={e => setFormData({...formData, nama: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Kelas</label>
                <select 
                  required
                  value={formData.kelasId}
                  onChange={e => setFormData({...formData, kelasId: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Pilih Kelas</option>
                  {kelas.map(k => <option key={k.id} value={k.id}>{k.nama}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tahun Ajaran</label>
                <select 
                  required
                  value={formData.tahunAjaranId}
                  onChange={e => setFormData({...formData, tahunAjaranId: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Pilih Tahun</option>
                  {tahun.map(t => <option key={t.id} value={t.id}>{t.tahun}</option>)}
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg shadow-lg shadow-blue-500/30"
                >
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
