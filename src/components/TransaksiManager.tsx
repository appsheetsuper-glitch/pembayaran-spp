import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Transaksi, Siswa, SPP } from '../types';
import { Plus, Search, Filter, CreditCard, Download, CheckCircle, Clock, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export default function TransaksiManager() {
  const [transaksi, setTransaksi] = useState<Transaksi[]>([]);
  const [siswa, setSiswa] = useState<Siswa[]>([]);
  const [spp, setSpp] = useState<SPP[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    siswaId: '',
    bulan: '',
    tahun: new Date().getFullYear().toString(),
    nominal: 0,
    metode: 'Transfer',
    status: 'Lunas' as 'Lunas' | 'Belum'
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [t, s, p] = await Promise.all([api.getTransaksi(), api.getSiswa(), api.getSPP()]);
    setTransaksi(t);
    setSiswa(s);
    setSpp(p);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const newTransaksi: Transaksi = {
      id: 'TRX-' + Date.now().toString().slice(-6),
      ...formData,
      tanggal: new Date().toISOString()
    };
    const updated = [newTransaksi, ...transaksi];
    await api.saveTransaksi(updated);
    setTransaksi(updated);
    setIsModalOpen(false);
    toast.success('Transaksi berhasil dicatat!');
  };

  const handleDelete = async (id: string) => {
    if (confirm('Hapus transaksi ini?')) {
      const updated = transaksi.filter(t => t.id !== id);
      await api.saveTransaksi(updated);
      setTransaksi(updated);
      toast.info('Transaksi dihapus');
    }
  };

  const formatIDR = (val: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(val);
  };

  const generateInvoice = (t: Transaksi) => {
    const s = siswa.find(item => item.id === t.siswaId);
    toast.info(`Generating invoice for ${s?.nama}...`);
    // Simulation
    setTimeout(() => {
      toast.success('Invoice berhasil diunduh (Simulasi)');
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Riwayat Transaksi</h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-2 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 flex items-center gap-2"
        >
          <Plus size={18} />
          Bayar SPP
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 text-sm uppercase">
              <tr>
                <th className="px-6 py-4 font-medium">ID TRX</th>
                <th className="px-6 py-4 font-medium">Siswa</th>
                <th className="px-6 py-4 font-medium">Periode</th>
                <th className="px-6 py-4 font-medium">Nominal</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {transaksi.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-all">
                  <td className="px-6 py-4 font-mono text-sm font-bold text-blue-600">{t.id}</td>
                  <td className="px-6 py-4">
                    <p className="font-bold">{siswa.find(s => s.id === t.siswaId)?.nama || 'Unknown'}</p>
                    <p className="text-xs text-slate-500">{t.metode}</p>
                  </td>
                  <td className="px-6 py-4 text-sm">{t.bulan} {t.tahun}</td>
                  <td className="px-6 py-4 font-bold">{formatIDR(t.nominal)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 w-fit ${
                      t.status === 'Lunas' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {t.status === 'Lunas' ? <CheckCircle size={12} /> : <Clock size={12} />}
                      {t.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => generateInvoice(t)}
                        className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
                        title="Download Invoice"
                      >
                        <Download size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(t.id)}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {transaksi.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                    Belum ada transaksi tercatat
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
          <div className="bg-white dark:bg-slate-800 w-full max-w-lg rounded-2xl shadow-2xl p-8">
            <h3 className="text-xl font-bold mb-6">Input Pembayaran SPP</h3>
            <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">Pilih Siswa</label>
                <select 
                  required
                  value={formData.siswaId}
                  onChange={e => setFormData({...formData, siswaId: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Pilih Siswa</option>
                  {siswa.map(s => <option key={s.id} value={s.id}>{s.nama} ({s.nis})</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Bulan</label>
                <select 
                  required
                  value={formData.bulan}
                  onChange={e => setFormData({...formData, bulan: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Pilih Bulan</option>
                  {['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'].map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tahun</label>
                <input 
                  type="number" 
                  required
                  value={formData.tahun}
                  onChange={e => setFormData({...formData, tahun: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Nominal (Rp)</label>
                <input 
                  type="number" 
                  required
                  value={formData.nominal}
                  onChange={e => setFormData({...formData, nominal: Number(e.target.value)})}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Metode</label>
                <select 
                  required
                  value={formData.metode}
                  onChange={e => setFormData({...formData, metode: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Transfer">Transfer Bank</option>
                  <option value="Tunai">Tunai / Cash</option>
                  <option value="E-Wallet">E-Wallet</option>
                </select>
              </div>
              <div className="md:col-span-2 flex justify-end gap-3 pt-6">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="px-8 py-2 bg-blue-600 text-white font-bold rounded-lg shadow-lg shadow-blue-500/30 flex items-center gap-2"
                >
                  <CreditCard size={18} />
                  Proses Pembayaran
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
