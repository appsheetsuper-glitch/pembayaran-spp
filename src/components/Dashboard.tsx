import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Transaksi, Siswa } from '../types';
import { Users, CreditCard, TrendingUp, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalSiswa: 0,
    totalPemasukan: 0,
    transaksiBulanIni: 0,
    tunggakan: 0
  });
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const siswa = await api.getSiswa();
    const transaksi = await api.getTransaksi();
    
    const totalPemasukan = transaksi.reduce((acc, curr) => acc + curr.nominal, 0);
    const bulanIni = new Date().getMonth();
    const tahunIni = new Date().getFullYear();
    
    const transaksiBulanIni = transaksi.filter(t => {
      const d = new Date(t.tanggal);
      return d.getMonth() === bulanIni && d.getFullYear() === tahunIni;
    }).length;

    setStats({
      totalSiswa: siswa.length,
      totalPemasukan,
      transaksiBulanIni,
      tunggakan: 12 // Dummy
    });

    // Chart data simulation
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const data = months.map(m => ({
      name: m,
      total: Math.floor(Math.random() * 5000000) + 1000000
    }));
    setChartData(data);
  };

  const formatIDR = (val: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(val);
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Siswa" 
          value={stats.totalSiswa.toString()} 
          icon={<Users className="text-blue-500" />} 
          color="bg-blue-50 dark:bg-blue-900/20"
        />
        <StatCard 
          title="Total Pemasukan" 
          value={formatIDR(stats.totalPemasukan)} 
          icon={<TrendingUp className="text-green-500" />} 
          color="bg-green-50 dark:bg-green-900/20"
        />
        <StatCard 
          title="Transaksi Bulan Ini" 
          value={stats.transaksiBulanIni.toString()} 
          icon={<CreditCard className="text-purple-500" />} 
          color="bg-purple-50 dark:bg-purple-900/20"
        />
        <StatCard 
          title="Tunggakan" 
          value={stats.tunggakan.toString()} 
          icon={<AlertCircle className="text-red-500" />} 
          color="bg-red-50 dark:bg-red-900/20"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-bold mb-6">Statistik Pembayaran (6 Bulan Terakhir)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} tickFormatter={(v) => `${v/1000000}jt`} />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="total" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === chartData.length - 1 ? '#3b82f6' : '#94a3b8'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-bold mb-6">Aktivitas Terbaru</h3>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all">
                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600">
                  <CreditCard size={18} />
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="text-sm font-bold truncate">Pembayaran SPP - Siswa {i}</p>
                  <p className="text-xs text-slate-500">2 menit yang lalu</p>
                </div>
                <p className="text-sm font-bold text-green-600">+500rb</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }: { title: string; value: string; icon: React.ReactNode; color: string }) {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
        <p className="text-xl font-bold">{value}</p>
      </div>
    </div>
  );
}
