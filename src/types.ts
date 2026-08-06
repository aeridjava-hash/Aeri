export type KategoriTemuan = 'kesalahan' | 'kebaikan' | 'kejadian';

export type TingkatKeparahan = 'ringan' | 'sedang' | 'berat' | 'kritis';

export type StatusTemuan = 
  | 'perlu_klarifikasi'
  | 'klarifikasi_diajukan'
  | 'ditanggapi_supervisi'
  | 'selesai'
  | 'ditutup';

export type KeputusanSupervisi = 
  | 'diterima'
  | 'diterima_dengan_catatan'
  | 'ditolak_butuh_revisi'
  | 'pembinaan'
  | 'apresiasi_diberikan';

export type UserRole = 'supervisi' | 'staf';

export interface ShiftItem {
  id: string;
  namaShift: string;
  kodeShift?: string;
}

export interface SubKategoriItem {
  id: string;
  kategori: KategoriTemuan;
  namaSubKategori: string;
}

export interface User {
  id: string;
  username: string;
  password?: string;
  fullName: string;
  role: UserRole;
  departemen: string;
  jabatan: string;
  email?: string;
  createdAt: string;
}

export interface KlarifikasiStaf {
  tanggalKlarifikasi: string;
  waktuKlarifikasi: string;
  namaStaf: string;
  jabatanStaf?: string;
  kronologi: string;
  alasanPenyebab: string;
  langkahPerbaikan: string;
  lampiranBukti?: string[];
}

export interface TanggapanSupervisi {
  tanggalTanggapan: string;
  waktuTanggapan: string;
  namaSupervisi: string;
  keputusan: KeputusanSupervisi;
  catatanTanggapan: string;
  tindakLanjut: string;
  rekomendasi?: string;
}

export interface RiwayatAktivitas {
  id: string;
  waktu: string;
  aktor: string;
  peran: 'Supervisi' | 'Staf' | 'Sistem';
  aksi: string;
  catatan?: string;
}

export interface TemuanHarian {
  id: string;
  kodeTemuan: string; // e.g. "TMP-2026-001"
  tanggal: string; // YYYY-MM-DD
  waktu: string; // HH:mm
  shift: string;
  kategori: KategoriTemuan;
  subKategori: string;
  tingkatKeparahan?: TingkatKeparahan;
  lokasiArea: string;
  departemen: string;
  namaKaryawan: string;
  jabatanKaryawan: string;
  supervisiPembuat: string;
  judul: string;
  deskripsi: string;
  dampakRisiko?: string;
  tindakanLangsung?: string;
  status: StatusTemuan;
  butuhKlarifikasi: boolean;
  lampiranFoto?: string[];
  klarifikasiStaf?: KlarifikasiStaf | null;
  tanggapanSupervisi?: TanggapanSupervisi | null;
  riwayatAktivitas: RiwayatAktivitas[];
  createdAt: string;
  updatedAt: string;
}

export interface FilterState {
  search: string;
  kategori: 'all' | KategoriTemuan;
  status: 'all' | StatusTemuan;
  departemen: string;
  tanggalAwal: string;
  tanggalAkhir: string;
  hanyaMilikSaya: boolean;
}

export type ActivityActionType = 'Tambah' | 'Ubah' | 'Hapus' | 'Klarifikasi' | 'Tanggapan' | 'Lainnya';
export type ActivityTargetType = 'Temuan' | 'Pengguna' | 'Departemen' | 'Lokasi' | 'Shift' | 'SubKategori' | 'MasterData' | 'Sistem';

export interface DepartemenItem {
  id: string;
  namaDepartemen: string;
  kodeDepartemen?: string;
  keterangan?: string;
}

export interface LokasiItem {
  id: string;
  namaLokasi: string;
  kodeLokasi?: string;
  keterangan?: string;
}

export interface SystemActivityLog {
  id: string;
  waktu: string; // YYYY-MM-DD HH:mm:ss
  namaAktor: string;
  peranAktor: 'Supervisi' | 'Staf' | 'Sistem';
  tipeAksi: ActivityActionType;
  tipeTarget: ActivityTargetType;
  judulTarget: string;
  detail: string;
  alasan?: string;
}
