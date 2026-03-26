export interface Settings {
  schoolName: string;
  logoUrl: string;
  footerText: string;
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  buttonColor: string;
  darkMode: boolean;
}

export interface Siswa {
  id: string;
  nama: string;
  nis: string;
  kelasId: string;
  tahunAjaranId: string;
}

export interface Kelas {
  id: string;
  nama: string;
}

export interface TahunAjaran {
  id: string;
  tahun: string;
}

export interface SPP {
  id: string;
  tahunAjaranId: string;
  nominal: number;
}

export interface Transaksi {
  id: string;
  siswaId: string;
  bulan: string;
  tahun: string;
  nominal: number;
  metode: string;
  status: 'Lunas' | 'Belum';
  tanggal: string;
}

export interface User {
  username: string;
  role: 'admin' | 'orangtua';
}
