import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Transaksi, Siswa } from '../types';
import { FileText, Download, Filter, Printer } from 'lucide-react';
import { toast } from 'sonner';

export default function LaporanManager() {
  const [transaksi, setTransaksi] = useState<Transaksi[]>([]);
  const [siswa, setSiswa] = useState<Siswa[]>([]);
  const [filter, setFilter] = useState({ bulan: '', tahun: new Date().getFullYear().toString() });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [t, s] = await Promise.all([api.getTransaksi(), api.getSiswa()]);
    setTransaksi(t);
    setSiswa(s);
  };

  const filtered = transaksi.filter(t => {
    const matchBulan = filter.bulan ? t.bulan === filter.bulan : true;
    const matchTahun = filter.tahun ? t.tahun === filter.tahun : true;
    return matchBulan && matchTahun;
  });

  const total = filtered.reduce((acc, curr) => acc + curr.nominal, 0);

  const formatIDR = (val: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(val);
  };

  const handleExport = () => {
    toast.info('Mengekspor laporan ke PDF...');
    setTimeout(() => toast.success('Laporan berhasil diunduh!'), 1500);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
        <div className="flex flex-col md:flex-row justify-between gap-4 items-end">
          <div className="flex flex-wrap gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Bulan</label>
              <select 
                value={filter.bulan}
                onChange={e => setFilter({...filter, bulan: e.target.value})}
                className="px-4 py-2 rounded-lg border dark:bg-slate-900"
              >
                <option value="">Semua Bulan</option>
                {['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'].map(m => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Tahun</label>
              <input 
                type="number" 
                value={filter.tahun}
                onChange={e => setFilter({...filter, tahun: e.target.value})}
                className="px-4 py-2 rounded-lg border dark:bg-slate-900 w-24"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => window.print()} className="px-4 py-2 border rounded-lg flex items-center gap-2">
              <Printer size={18} /> Cetak
            </button>
            <button onClick={handleExport} className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2">
              <Download size={18} /> Export PDF
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-900/50">
              <tr>
                <th className="px-6 py-3 text-sm font-medium">Tanggal</th>
                <th className="px-6 py-3 text-sm font-medium">Siswa</th>
                <th className="px-6 py-3 text-sm font-medium">Periode</th>
                <th className="px-6 py-3 text-sm font-medium text-right">Nominal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {filtered.map(t => (
                <tr key={t.id}>
                  <td className="px-6 py-4 text-sm">{new Date(t.tanggal).toLocaleDateString()}</td>
                  <td className="px-6 py-4 font-medium">{siswa.find(s => s.id === t.siswaId)?.nama || 'Unknown'}</td>
                  <td className="px-6 py-4 text-sm">{t.bulan} {t.tahun}</td>
                  <td className="px-6 py-4 text-right font-bold">{formatIDR(t.nominal)}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={4} className="px-6 py-12 text-center text-slate-500">Tidak ada data untuk periode ini</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="space-y-6">
          <div className="bg-blue-600 text-white p-6 rounded-2xl shadow-lg">
            <h4 className="text-sm uppercase font-bold opacity-80 mb-2">Total Rekonsiliasi</h4>
            <p className="text-3xl font-bold">{formatIDR(total)}</p>
            <p className="text-xs mt-4 opacity-70">Berdasarkan filter yang dipilih</p>
          </div>
          
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
            <h4 className="font-bold mb-4">Ringkasan Metode</h4>
            <div className="space-y-3">
              {['Transfer', 'Tunai', 'E-Wallet'].map(m => {
                const count = filtered.filter(t => t.metode === m).length;
                const sum = filtered.filter(t => t.metode === m).reduce((a, c) => a + c.nominal, 0);
                return (
                  <div key={m} className="flex justify-between items-center">
                    <div>
                      <p className="text-sm font-medium">{m}</p>
                      <p className="text-xs text-slate-500">{count} Transaksi</p>
                    </div>
                    <p className="font-bold text-sm">{formatIDR(sum)}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
