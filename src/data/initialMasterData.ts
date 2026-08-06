import { ShiftItem, SubKategoriItem, DepartemenItem, LokasiItem } from '../types';

export const INITIAL_DEPARTEMEN: DepartemenItem[] = [
  { id: 'dept-1', namaDepartemen: 'Operasional Produksi', kodeDepartemen: 'PROD', keterangan: 'Lini manufaktur dan perakitan utama' },
  { id: 'dept-2', namaDepartemen: 'Quality Control (QC)', kodeDepartemen: 'QC', keterangan: 'Pengawasan kualitas dan inspeksi produk' },
  { id: 'dept-3', namaDepartemen: 'Warehouse & Logistik', kodeDepartemen: 'LOG', keterangan: 'Gudang bahan baku, barang jadi, & distribusi' },
  { id: 'dept-4', namaDepartemen: 'Maintenance & Teknik', kodeDepartemen: 'MNT', keterangan: 'Pemeliharaan mesin, utilitas, & fasilitas' },
  { id: 'dept-5', namaDepartemen: 'HSE & K3 (Keselamatan Kerja)', kodeDepartemen: 'HSE', keterangan: 'Keselamatan, kesehatan kerja, & lingkungan' },
  { id: 'dept-6', namaDepartemen: 'HR & General Affairs', kodeDepartemen: 'HRGA', keterangan: 'Manajemen SDM & sarana prasarana' },
  { id: 'dept-7', namaDepartemen: 'Sanitasi & Kebersihan', kodeDepartemen: 'SAN', keterangan: 'Sanitasi area kerja & kebersihan fasilitas' },
];

export const INITIAL_LOKASI: LokasiItem[] = [
  { id: 'lok-1', namaLokasi: 'Area Produksi Utama - Lini A', kodeLokasi: 'PROD-A', keterangan: 'Ruang proses produksi utama dan pemrosesan' },
  { id: 'lok-2', namaLokasi: 'Area Produksi Utama - Lini B', kodeLokasi: 'PROD-B', keterangan: 'Lini pengemasan dan penyegelan' },
  { id: 'lok-3', namaLokasi: 'Gudang Bahan Baku (Raw Material)', kodeLokasi: 'GDG-RAW', keterangan: 'Penyimpanan bahan baku & penerimaan barang' },
  { id: 'lok-4', namaLokasi: 'Gudang Barang Jadi (Finished Goods)', kodeLokasi: 'GDG-FG', keterangan: 'Penyimpanan produk siap kirim' },
  { id: 'lok-5', namaLokasi: 'Area Loading Dock & Ekspedisi', kodeLokasi: 'DOCK', keterangan: 'Bongkar muat truk dan pengiriman' },
  { id: 'lok-6', namaLokasi: 'Laboratorium Quality Assurance', kodeLokasi: 'LAB-QA', keterangan: 'Pengujian sampel produk dan kimia' },
  { id: 'lok-7', namaLokasi: 'Ruang Panel Listrik & Generator Utility', kodeLokasi: 'UTL-ELEC', keterangan: 'Sentral kelistrikan dan kompresor' },
  { id: 'lok-8', namaLokasi: 'Workshop Maintenance & Perkakas', kodeLokasi: 'MNT-WS', keterangan: 'Area perbaikan mesin dan perkakas teknik' },
  { id: 'lok-9', namaLokasi: 'Kantin & Area Istirahat Karyawan', kodeLokasi: 'REST-AREA', keterangan: 'Fasilitas umum dan kantin pabrik' },
  { id: 'lok-10', namaLokasi: 'Area Parkir & Gerbang Utama', kodeLokasi: 'GATE-MAIN', keterangan: 'Pos keamanan dan area parkir armada' },
];

export const INITIAL_SHIFTS: ShiftItem[] = [
  { id: 'shf-1', namaShift: 'Shift 1 (07.00 - 15.00)', kodeShift: 'S1' },
  { id: 'shf-2', namaShift: 'Shift 2 (15.00 - 23.00)', kodeShift: 'S2' },
  { id: 'shf-3', namaShift: 'Shift 3 (23.00 - 07.00)', kodeShift: 'S3' },
  { id: 'shf-4', namaShift: 'Non-Shift (Office / Fleksibel)', kodeShift: 'NS' },
];

export const INITIAL_SUB_KATEGORI: SubKategoriItem[] = [
  // Kesalahan
  { id: 'sk-err-1', kategori: 'kesalahan', namaSubKategori: 'Pelanggaran SOP / Prosedur' },
  { id: 'sk-err-2', kategori: 'kesalahan', namaSubKategori: 'Kelalaian Penggunaan APD' },
  { id: 'sk-err-3', kategori: 'kesalahan', namaSubKategori: 'Ketidaksesuaian Kualitas (Defect)' },
  { id: 'sk-err-4', kategori: 'kesalahan', namaSubKategori: 'Keterlambatan Admin / Logbook' },
  { id: 'sk-err-5', kategori: 'kesalahan', namaSubKategori: 'Handling Produk Tidak Sesuai' },
  { id: 'sk-err-6', kategori: 'kesalahan', namaSubKategori: 'Ketidakdisiplinan Jam Kerja' },

  // Kebaikan
  { id: 'sk-good-1', kategori: 'kebaikan', namaSubKategori: 'Inisiatif Pencegahan Resiko' },
  { id: 'sk-good-2', kategori: 'kebaikan', namaSubKategori: 'Apresiasi Kedisiplinan Tinggi' },
  { id: 'sk-good-3', kategori: 'kebaikan', namaSubKategori: 'Inovasi / Perbaikan Proses (Kaizen)' },
  { id: 'sk-good-4', kategori: 'kebaikan', namaSubKategori: 'Bantuan Antar Tim & Kerjasama' },
  { id: 'sk-good-5', kategori: 'kebaikan', namaSubKategori: 'Penerapan 5R Sangat Baik' },

  // Kejadian
  { id: 'sk-evt-1', kategori: 'kejadian', namaSubKategori: 'Insiden Keselamatan / Near-Miss' },
  { id: 'sk-evt-2', kategori: 'kejadian', namaSubKategori: 'Kerusakan Mesin / Equipment Halt' },
  { id: 'sk-evt-3', kategori: 'kejadian', namaSubKategori: 'Mati Listrik / Utility Disturbance' },
  { id: 'sk-evt-4', kategori: 'kejadian', namaSubKategori: 'Temuan Barang Tidak Teridentifikasi' },
  { id: 'sk-evt-5', kategori: 'kejadian', namaSubKategori: 'Kejadian Lingkungan / Kebocoran' },
];
