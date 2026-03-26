import { Settings, Siswa, Kelas, TahunAjaran, SPP, Transaksi } from '../types';

const STORAGE_KEYS = {
  SETTINGS: 'spp_settings',
  SISWA: 'spp_siswa',
  KELAS: 'spp_kelas',
  TAHUN_AJARAN: 'spp_tahun_ajaran',
  SPP: 'spp_nominal',
  TRANSAKSI: 'spp_transaksi',
  AUTH: 'spp_auth'
};

const defaultSettings: Settings = {
  schoolName: 'SMA Negeri 1 Digital',
  logoUrl: 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png',
  footerText: '© 2026 Sistem Pembayaran SPP Digital',
  primaryColor: '#3b82f6',
  secondaryColor: '#1e40af',
  backgroundColor: '#f8fafc',
  buttonColor: '#2563eb',
  darkMode: false
};

// Initial Dummy Data
const initialSiswa: Siswa[] = [
  { id: '1', nama: 'Ahmad Fauzi', nis: '1001', kelasId: '1', tahunAjaranId: '1' },
  { id: '2', nama: 'Siti Aminah', nis: '1002', kelasId: '1', tahunAjaranId: '1' },
  { id: '3', nama: 'Budi Santoso', nis: '1003', kelasId: '2', tahunAjaranId: '1' },
];

const initialKelas: Kelas[] = [
  { id: '1', nama: 'X-IPA-1' },
  { id: '2', nama: 'X-IPS-1' },
];

const initialTahun: TahunAjaran[] = [
  { id: '1', tahun: '2025/2026' },
];

const initialSPP: SPP[] = [
  { id: '1', tahunAjaranId: '1', nominal: 500000 },
];

const initialTransaksi: Transaksi[] = [
  { id: 'TRX-001', siswaId: '1', bulan: 'Januari', tahun: '2026', nominal: 500000, metode: 'Transfer', status: 'Lunas', tanggal: new Date().toISOString() },
  { id: 'TRX-002', siswaId: '2', bulan: 'Januari', tahun: '2026', nominal: 500000, metode: 'Tunai', status: 'Lunas', tanggal: new Date().toISOString() },
];

const getFromStorage = <T>(key: string, defaultValue: T): T => {
  const data = localStorage.getItem(key);
  if (!data) {
    // Initialize with dummy data if empty
    if (key === STORAGE_KEYS.SISWA) return initialSiswa as unknown as T;
    if (key === STORAGE_KEYS.KELAS) return initialKelas as unknown as T;
    if (key === STORAGE_KEYS.TAHUN_AJARAN) return initialTahun as unknown as T;
    if (key === STORAGE_KEYS.SPP) return initialSPP as unknown as T;
    if (key === STORAGE_KEYS.TRANSAKSI) return initialTransaksi as unknown as T;
    return defaultValue;
  }
  return JSON.parse(data);
};

const saveToStorage = <T>(key: string, data: T) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const api = {
  checkLogin: async (username: string, password: string): Promise<boolean> => {
    // Simulate network delay
    await new Promise(r => setTimeout(r, 500));
    if (username === 'admin' && password === '123') {
      saveToStorage(STORAGE_KEYS.AUTH, { username, role: 'admin' });
      return true;
    }
    return false;
  },

  logoutUser: async () => {
    localStorage.removeItem(STORAGE_KEYS.AUTH);
  },

  getAuth: () => getFromStorage(STORAGE_KEYS.AUTH, null),

  getSettings: async (): Promise<Settings> => {
    return getFromStorage(STORAGE_KEYS.SETTINGS, defaultSettings);
  },

  saveSettings: async (settings: Settings): Promise<void> => {
    saveToStorage(STORAGE_KEYS.SETTINGS, settings);
  },

  // Siswa
  getSiswa: async (): Promise<Siswa[]> => getFromStorage(STORAGE_KEYS.SISWA, []),
  saveSiswa: async (data: Siswa[]) => saveToStorage(STORAGE_KEYS.SISWA, data),

  // Kelas
  getKelas: async (): Promise<Kelas[]> => getFromStorage(STORAGE_KEYS.KELAS, []),
  saveKelas: async (data: Kelas[]) => saveToStorage(STORAGE_KEYS.KELAS, data),

  // Tahun Ajaran
  getTahunAjaran: async (): Promise<TahunAjaran[]> => getFromStorage(STORAGE_KEYS.TAHUN_AJARAN, []),
  saveTahunAjaran: async (data: TahunAjaran[]) => saveToStorage(STORAGE_KEYS.TAHUN_AJARAN, data),

  // SPP
  getSPP: async (): Promise<SPP[]> => getFromStorage(STORAGE_KEYS.SPP, []),
  saveSPP: async (data: SPP[]) => saveToStorage(STORAGE_KEYS.SPP, data),

  // Transaksi
  getTransaksi: async (): Promise<Transaksi[]> => getFromStorage(STORAGE_KEYS.TRANSAKSI, []),
  saveTransaksi: async (data: Transaksi[]) => saveToStorage(STORAGE_KEYS.TRANSAKSI, data),
};
