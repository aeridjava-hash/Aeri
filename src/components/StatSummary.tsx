import React from 'react';
import { TemuanHarian, KategoriTemuan, StatusTemuan } from '../types';
import {
  FileText,
  AlertTriangle,
  Award,
  Activity,
  Clock,
  CheckCircle2,
  HelpCircle
} from 'lucide-react';

interface StatSummaryProps {
  temuanList: TemuanHarian[];
  onSelectKategoriFilter: (kategori: 'all' | KategoriTemuan) => void;
  onSelectStatusFilter: (status: 'all' | StatusTemuan) => void;
  activeKategori: string;
  activeStatus: string;
}

export const StatSummary: React.FC<StatSummaryProps> = ({
  temuanList,
  onSelectKategoriFilter,
  onSelectStatusFilter,
  activeKategori,
  activeStatus,
}) => {
  const total = temuanList.length;
  const totalKesalahan = temuanList.filter((t) => t.kategori === 'kesalahan').length;
  const totalKebaikan = temuanList.filter((t) => t.kategori === 'kebaikan').length;
  const totalKejadian = temuanList.filter((t) => t.kategori === 'kejadian').length;

  const perluKlarifikasi = temuanList.filter((t) => t.status === 'perlu_klarifikasi').length;
  const klarifikasiDiajukan = temuanList.filter((t) => t.status === 'klarifikasi_diajukan').length;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-6">
      {/* Total Card */}
      <button
        onClick={() => {
          onSelectKategoriFilter('all');
          onSelectStatusFilter('all');
        }}
        className={`p-4 rounded-2xl sm:rounded-3xl border-2 text-left transition-all ${
          activeKategori === 'all' && activeStatus === 'all'
            ? 'bg-slate-900 text-white border-slate-700 shadow-xl ring-2 ring-slate-400/50'
            : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm'
        }`}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Total Temuan
          </span>
          <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl">
            <FileText className="w-4 h-4 text-slate-600 dark:text-slate-300" />
          </div>
        </div>
        <div className="text-2xl sm:text-3xl font-extrabold tracking-tight">{total}</div>
        <p className="text-[11px] text-slate-400 mt-1">Semua catatan harian</p>
      </button>

      {/* Kesalahan Card */}
      <button
        onClick={() => onSelectKategoriFilter('kesalahan')}
        className={`p-4 rounded-2xl sm:rounded-3xl border-2 text-left transition-all ${
          activeKategori === 'kesalahan'
            ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-950 dark:text-rose-100 shadow-xl ring-2 ring-rose-500/50'
            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-rose-300 shadow-sm'
        }`}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider">
            Kesalahan
          </span>
          <div className="p-2 bg-rose-100 dark:bg-rose-900/40 rounded-xl">
            <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-300" />
          </div>
        </div>
        <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-rose-600 dark:text-rose-400">
          {totalKesalahan}
        </div>
        <p className="text-[11px] text-slate-400 mt-1">Pelanggaran / Defect</p>
      </button>

      {/* Kebaikan Card */}
      <button
        onClick={() => onSelectKategoriFilter('kebaikan')}
        className={`p-4 rounded-2xl sm:rounded-3xl border-2 text-left transition-all ${
          activeKategori === 'kebaikan'
            ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-950 dark:text-emerald-100 shadow-xl ring-2 ring-emerald-500/50'
            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-emerald-300 shadow-sm'
        }`}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
            Kebaikan
          </span>
          <div className="p-2 bg-emerald-100 dark:bg-emerald-900/40 rounded-xl">
            <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-300" />
          </div>
        </div>
        <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-emerald-600 dark:text-emerald-400">
          {totalKebaikan}
        </div>
        <p className="text-[11px] text-slate-400 mt-1">Apresiasi & Inovasi</p>
      </button>

      {/* Kejadian Card */}
      <button
        onClick={() => onSelectKategoriFilter('kejadian')}
        className={`p-4 rounded-2xl sm:rounded-3xl border-2 text-left transition-all ${
          activeKategori === 'kejadian'
            ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-500 text-amber-950 dark:text-amber-100 shadow-xl ring-2 ring-amber-500/50'
            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-amber-300 shadow-sm'
        }`}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
            Kejadian
          </span>
          <div className="p-2 bg-amber-100 dark:bg-amber-900/40 rounded-xl">
            <Activity className="w-4 h-4 text-amber-600 dark:text-amber-300" />
          </div>
        </div>
        <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-amber-600 dark:text-amber-400">
          {totalKejadian}
        </div>
        <p className="text-[11px] text-slate-400 mt-1">Insiden / Near-miss</p>
      </button>

      {/* Perlu Klarifikasi Staf */}
      <button
        onClick={() => onSelectStatusFilter('perlu_klarifikasi')}
        className={`p-4 rounded-2xl sm:rounded-3xl border-2 text-left transition-all ${
          activeStatus === 'perlu_klarifikasi'
            ? 'bg-amber-100/90 dark:bg-amber-950 border-amber-500 text-slate-900 dark:text-slate-100 shadow-xl ring-2 ring-amber-500/50'
            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-amber-300 shadow-sm'
        }`}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold text-amber-700 dark:text-amber-300 uppercase tracking-wider">
            Butuh Klarifikasi
          </span>
          <div className="p-2 bg-amber-100 dark:bg-amber-900/50 rounded-xl">
            <HelpCircle className="w-4 h-4 text-amber-700 dark:text-amber-300" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-amber-700 dark:text-amber-300">
            {perluKlarifikasi}
          </div>
          {perluKlarifikasi > 0 && (
            <span className="inline-flex items-center px-2 py-0.5 text-[10px] font-bold bg-amber-500 text-white rounded-full animate-pulse">
              Aktif
            </span>
          )}
        </div>
        <p className="text-[11px] text-slate-400 mt-1">Menunggu respon staf</p>
      </button>

      {/* Menunggu Tanggapan SPV */}
      <button
        onClick={() => onSelectStatusFilter('klarifikasi_diajukan')}
        className={`p-4 rounded-2xl sm:rounded-3xl border-2 text-left transition-all ${
          activeStatus === 'klarifikasi_diajukan'
            ? 'bg-blue-100/90 dark:bg-blue-950 border-blue-500 text-slate-900 dark:text-slate-100 shadow-xl ring-2 ring-blue-500/50'
            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-blue-300 shadow-sm'
        }`}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold text-blue-700 dark:text-blue-300 uppercase tracking-wider">
            Klarifikasi Masuk
          </span>
          <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-xl">
            <Clock className="w-4 h-4 text-blue-700 dark:text-blue-300" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-blue-700 dark:text-blue-300">
            {klarifikasiDiajukan}
          </div>
          {klarifikasiDiajukan > 0 && (
            <span className="inline-flex items-center px-2 py-0.5 text-[10px] font-bold bg-blue-600 text-white rounded-full">
              Review SPV
            </span>
          )}
        </div>
        <p className="text-[11px] text-slate-400 mt-1">Staf sudah menjawab</p>
      </button>
    </div>
  );
};
