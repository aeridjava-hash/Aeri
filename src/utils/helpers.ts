import { KategoriTemuan, StatusTemuan, KeputusanSupervisi, TingkatKeparahan } from '../types';

export const DEPARTEMEN_LIST = [
  'Operasional Produksi',
  'Quality Control (QC)',
  'Warehouse & Logistik',
  'Maintenance & Teknik',
  'HSE & K3 (Keselamatan Kerja)',
  'HR & General Affairs',
  'Sanitasi & Kebersihan',
];

export const AREA_LIST = [
  'Lini Produksi A',
  'Lini Produksi B',
  'Area Gudang Bahan Baku',
  'Area Gudang Jadi',
  'Laboratorium QC',
  'Ruang Maintenance Engine',
  'Area Loading Dock',
  'Kantin & Area Istirahat',
];

export const SUB_KATEGORI_KESALAHAN = [
  'Pelanggaran SOP / Prosedur',
  'Kelalaian Penggunaan APD',
  'Ketidaksesuaian Kualitas (Defect)',
  'Keterlambatan Admin / Logbook',
  'Handling Produk Tidak Sesuai',
  'Ketidakdisiplinan Jam Kerja',
];

export const SUB_KATEGORI_KEBAIKAN = [
  'Inisiatif Pencegahan Resiko',
  'Apresiasi Kedisiplinan Tinggi',
  'Inovasi / Perbaikan Proses (Kaizen)',
  'Bantuan Antar Tim & Kerjasama',
  'Penerapan 5R Sangat Baik',
];

export const SUB_KATEGORI_KEJADIAN = [
  'Insiden Keselamatan / Near-Miss',
  'Kerusakan Mesin / Equipment Halt',
  'Mati Listrik / Utility Disturbance',
  'Temuan Barang Tidak Teridentifikasi',
  'Kejadian Lingkungan / Kebocoran',
];

export function formatDate(dateString: string): string {
  if (!dateString) return '-';
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  } catch {
    return dateString;
  }
}

export function formatDateTime(dateTimeString: string): string {
  if (!dateTimeString) return '-';
  try {
    const date = new Date(dateTimeString);
    if (isNaN(date.getTime())) return dateTimeString;
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return dateTimeString;
  }
}

export function generateKodeTemuan(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const randomNum = Math.floor(100 + Math.random() * 900);
  return `TMP-${year}${month}-${randomNum}`;
}

export function getKategoriBadge(kategori: KategoriTemuan) {
  switch (kategori) {
    case 'kesalahan':
      return {
        label: 'Kesalahan / Pelanggaran',
        bgColor: 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800',
        dotColor: 'bg-rose-500',
        iconName: 'AlertTriangle',
      };
    case 'kebaikan':
      return {
        label: 'Kebaikan / Apresiasi',
        bgColor: 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800',
        dotColor: 'bg-emerald-500',
        iconName: 'Award',
      };
    case 'kejadian':
      return {
        label: 'Kejadian / Insiden',
        bgColor: 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800',
        dotColor: 'bg-amber-500',
        iconName: 'Activity',
      };
  }
}

export function getStatusBadge(status: StatusTemuan) {
  switch (status) {
    case 'perlu_klarifikasi':
      return {
        label: 'Perlu Klarifikasi Staf',
        bgColor: 'bg-amber-50 text-amber-700 border-amber-300 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-700',
        badgeColor: 'bg-amber-500',
      };
    case 'klarifikasi_diajukan':
      return {
        label: 'Klarifikasi Diajukan (Menunggu SPV)',
        bgColor: 'bg-blue-50 text-blue-700 border-blue-300 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-700',
        badgeColor: 'bg-blue-500',
      };
    case 'ditanggapi_supervisi':
      return {
        label: 'Sudah Ditanggapi SPV',
        bgColor: 'bg-indigo-50 text-indigo-700 border-indigo-300 dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-700',
        badgeColor: 'bg-indigo-500',
      };
    case 'selesai':
      return {
        label: 'Selesai / Closed',
        bgColor: 'bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-700',
        badgeColor: 'bg-emerald-500',
      };
    case 'ditutup':
      return {
        label: 'Diarsipkan',
        bgColor: 'bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
        badgeColor: 'bg-slate-500',
      };
  }
}

export function getKeputusanLabel(keputusan: KeputusanSupervisi): { label: string; color: string } {
  switch (keputusan) {
    case 'diterima':
      return { label: 'Klarifikasi Diterima (Selesai)', color: 'text-emerald-600 dark:text-emerald-400' };
    case 'diterima_dengan_catatan':
      return { label: 'Diterima dengan Catatan Pembinaan', color: 'text-blue-600 dark:text-blue-400' };
    case 'ditolak_butuh_revisi':
      return { label: 'Ditolak / Minta Clarifikasi Ulang', color: 'text-rose-600 dark:text-rose-400' };
    case 'pembinaan':
      return { label: 'Diberikan Pembinaan / Surat Peringatan', color: 'text-amber-600 dark:text-amber-400' };
    case 'apresiasi_diberikan':
      return { label: 'Diberikan Reward / Apresiasi Resmi', color: 'text-purple-600 dark:text-purple-400' };
  }
}

export function getKeparahanBadge(keparahan?: TingkatKeparahan) {
  if (!keparahan) return null;
  switch (keparahan) {
    case 'ringan':
      return { label: 'Ringan', className: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300' };
    case 'sedang':
      return { label: 'Sedang', className: 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300' };
    case 'berat':
      return { label: 'Berat', className: 'bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300' };
    case 'kritis':
      return { label: 'Kritis', className: 'bg-rose-100 text-rose-800 font-bold dark:bg-rose-900/60 dark:text-rose-200' };
  }
}
