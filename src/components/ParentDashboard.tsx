import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Transaksi, Siswa } from '../types';
import { Search, CreditCard, CheckCircle, Clock, Download, Bell } from 'lucide-react';
import { toast } from 'sonner';

export default function ParentDashboard() {
  const [search, setSearch] = useState('');
  const [foundSiswa, setFoundSiswa] = useState<Siswa | null>(null);
  const [history, setHistory] = useState<Transaksi[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!search) return;
    setLoading(true);
    const siswaList = await api.getSiswa();
    const s = siswaList.find(item => item.nis === search || item.nama.toLowerCase().includes(search.toLowerCase()));
    
    if (s) {
      setFoundSiswa(s);
      const allTrx = await api.getTransaksi();
      setHistory(allTrx.filter(t => t.siswaId === s.id));
      toast.success('Data ditemukan!');
    } else {
      setFoundSiswa(null);
      setHistory([]);
      toast.error('Siswa tidak ditemukan');
    }
    setLoading(false);
  };

  const formatIDR = (val: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(val);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700 text-center">
        <h2 className="text-2xl font-bold mb-2">Cek Status Pembayaran Siswa</h2>
        <p className="text-slate-500 mb-8">Masukkan NIS atau Nama Siswa untuk melihat riwayat pembayaran</p>
        
        <div className="flex gap-2 max-w-md mx-auto">
          <input 
            type="text" 
            placeholder="Contoh: 12345"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="flex-1 px-6 py-3 rounded-2xl border dark:bg-slate-900 outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button 
            onClick={handleSearch}
            disabled={loading}
            className="px-8 py-3 bg-blue-600 text-white font-bold rounded-2xl shadow-lg hover:bg-blue-700 transition-all"
          >
            {loading ? '...' : 'Cari'}
          </button>
        </div>
      </div>

      {foundSiswa && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700">
              <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center text-blue-600">
                <span className="text-2xl font-bold">{foundSiswa.nama.charAt(0)}</span>
              </div>
              <h3 className="text-xl font-bold text-center">{foundSiswa.nama}</h3>
              <p className="text-center text-slate-500 text-sm mb-6">NIS: {foundSiswa.nis}</p>
              
              <div className="space-y-3 pt-6 border-t border-slate-100 dark:border-slate-700">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Kelas</span>
                  <span className="font-bold">X-IPA-1</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Status</span>
                  <span className="text-green-600 font-bold">Aktif</span>
                </div>
              </div>
            </div>

            <button 
              onClick={() => toast.success('Pengingat akan dikirim via WhatsApp (Simulasi)')}
              className="w-full py-4 bg-green-600 text-white font-bold rounded-2xl shadow-lg flex items-center justify-center gap-2"
            >
              <Bell size={20} /> Hubungi Admin
            </button>
          </div>

          <div className="md:col-span-2 space-y-6">
            <h3 className="text-xl font-bold">Riwayat Pembayaran</h3>
            <div className="space-y-4">
              {history.map(t => (
                <div key={t.id} className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-50 dark:bg-slate-900 rounded-xl flex items-center justify-center text-blue-600">
                      <CreditCard size={24} />
                    </div>
                    <div>
                      <p className="font-bold">{t.bulan} {t.tahun}</p>
                      <p className="text-xs text-slate-500">{new Date(t.tanggal).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-blue-600">{formatIDR(t.nominal)}</p>
                    <span className="text-[10px] uppercase font-bold text-green-600 flex items-center justify-end gap-1">
                      <CheckCircle size={10} /> Lunas
                    </span>
                  </div>
                </div>
              ))}
              {history.length === 0 && (
                <div className="p-12 text-center bg-white dark:bg-slate-800 rounded-2xl border border-dashed border-slate-300">
                  <p className="text-slate-500">Belum ada riwayat pembayaran</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
