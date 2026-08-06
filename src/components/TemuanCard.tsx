import React from 'react';
import { TemuanHarian, UserRole } from '../types';
import {
  formatDate,
  getKategoriBadge,
  getStatusBadge,
  getKeparahanBadge,
  getKeputusanLabel
} from '../utils/helpers';
import {
  MapPin,
  User,
  Clock,
  ChevronRight,
  MessageSquarePlus,
  CheckCircle2,
  AlertTriangle,
  Award,
  Activity,
  ShieldCheck,
  FileText,
  Trash2
} from 'lucide-react';

interface TemuanCardProps {
  temuan: TemuanHarian;
  currentRole: UserRole;
  onOpenDetail: (temuan: TemuanHarian) => void;
  onOpenKlarifikasiModal: (temuan: TemuanHarian) => void;
  onOpenTanggapanModal: (temuan: TemuanHarian) => void;
  onDeleteTemuan?: (temuan: TemuanHarian) => void;
}

export const TemuanCard: React.FC<TemuanCardProps> = ({
  temuan,
  currentRole,
  onOpenDetail,
  onOpenKlarifikasiModal,
  onOpenTanggapanModal,
  onDeleteTemuan,
}) => {
  const kategoriBadge = getKategoriBadge(temuan.kategori);
  const statusBadge = getStatusBadge(temuan.status);
  const keparahanBadge = getKeparahanBadge(temuan.tingkatKeparahan);

  const isStaff = currentRole === 'staf';
  const isNotFinished = temuan.status !== 'selesai' && temuan.status !== 'ditutup';

  const canStaffClarify =
    isStaff &&
    isNotFinished &&
    (temuan.status === 'perlu_klarifikasi' ||
      temuan.status === 'ditanggapi_supervisi' ||
      temuan.tanggapanSupervisi?.keputusan === 'ditolak_butuh_revisi');

  const isFollowUp =
    !!temuan.klarifikasiStaf ||
    temuan.status === 'ditanggapi_supervisi' ||
    temuan.tanggapanSupervisi?.keputusan === 'ditolak_butuh_revisi';

  const isNeedResponse =
    currentRole === 'supervisi' && temuan.status === 'klarifikasi_diajukan';

  return (
    <div
      className={`group relative bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl border-2 transition-all duration-200 flex flex-col justify-between overflow-hidden ${
        canStaffClarify
          ? 'border-amber-400 dark:border-amber-500/80 ring-2 ring-amber-400/20 shadow-lg'
          : isNeedResponse
          ? 'border-blue-500 dark:border-blue-500/80 ring-2 ring-blue-500/20 shadow-lg'
          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm hover:shadow-md'
      }`}
    >
      {/* Top Banner Accent Line */}
      <div className={`h-1.5 w-full ${kategoriBadge.dotColor}`} />

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Header Row: Category Badge & Code */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-1.5">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold rounded-xl border ${kategoriBadge.bgColor}`}
              >
                {temuan.kategori === 'kesalahan' && <AlertTriangle className="w-3.5 h-3.5" />}
                {temuan.kategori === 'kebaikan' && <Award className="w-3.5 h-3.5" />}
                {temuan.kategori === 'kejadian' && <Activity className="w-3.5 h-3.5" />}
                {kategoriBadge.label}
              </span>

              {keparahanBadge && (
                <span
                  className={`px-2 py-0.5 text-[10px] font-bold rounded-lg ${keparahanBadge.className}`}
                >
                  {keparahanBadge.label}
                </span>
              )}
            </div>

            <span className="text-[11px] font-mono font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
              {temuan.kodeTemuan}
            </span>
          </div>

          {/* Title */}
          <h3
            onClick={() => onOpenDetail(temuan)}
            className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors cursor-pointer line-clamp-2 mb-2"
          >
            {temuan.judul}
          </h3>

          {/* Location & Person Meta */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-3">
            <div className="flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
              <span className="truncate" title={temuan.lokasiArea}>
                {temuan.lokasiArea}
              </span>
            </div>
            <div className="flex items-center gap-1.5 truncate">
              <User className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
              <span className="font-semibold text-slate-700 dark:text-slate-300 truncate">
                {temuan.namaKaryawan} ({temuan.departemen})
              </span>
            </div>
          </div>

          {/* Description Preview */}
          <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mb-3 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200/60 dark:border-slate-800">
            {temuan.deskripsi}
          </p>

          {/* Clarification & Supervisor Summary Preview */}
          {temuan.klarifikasiStaf && (
            <div className="mb-2 p-3 bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-900/40 rounded-xl text-xs space-y-1">
              <div className="flex items-center justify-between text-amber-900 dark:text-amber-300 font-bold">
                <span className="flex items-center gap-1">
                  <MessageSquarePlus className="w-3.5 h-3.5 text-amber-600" />
                  Klarifikasi Staf ({temuan.klarifikasiStaf.namaStaf}):
                </span>
                <span className="text-[10px] text-slate-400 font-normal">
                  {formatDate(temuan.klarifikasiStaf.tanggalKlarifikasi)}
                </span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 line-clamp-2 text-[11px] italic">
                "{temuan.klarifikasiStaf.kronologi}"
              </p>
            </div>
          )}

          {temuan.tanggapanSupervisi && (
            <div className="mb-2 p-3 bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/70 dark:border-indigo-900/40 rounded-xl text-xs space-y-1">
              <div className="flex items-center justify-between text-indigo-900 dark:text-indigo-300 font-bold">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
                  Tanggapan SPV ({temuan.tanggapanSupervisi.namaSupervisi}):
                </span>
                <span className="text-[10px] text-slate-400 font-normal">
                  {formatDate(temuan.tanggapanSupervisi.tanggalTanggapan)}
                </span>
              </div>
              <div className="text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                Keputusan:{' '}
                {getKeputusanLabel(temuan.tanggapanSupervisi.keputusan).label}
              </div>
              {temuan.tanggapanSupervisi.catatanTanggapan && (
                <p className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-1 italic">
                  "{temuan.tanggapanSupervisi.catatanTanggapan}"
                </p>
              )}
            </div>
          )}
        </div>

        {/* Footer Meta & Actions */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[11px] font-bold rounded-full border ${statusBadge.bgColor}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${statusBadge.badgeColor}`} />
              {statusBadge.label}
            </span>

            <span className="flex items-center gap-1 text-[11px] text-slate-400">
              <Clock className="w-3 h-3" />
              {formatDate(temuan.tanggal)}
            </span>
          </div>

          {/* Action Button Row */}
          <div className="flex items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpenDetail(temuan)}
                className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 font-semibold flex items-center gap-1"
              >
                <FileText className="w-3.5 h-3.5" />
                Detail & Riwayat
              </button>

              {currentRole === 'supervisi' && onDeleteTemuan && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteTemuan(temuan);
                  }}
                  className="p-1 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors"
                  title="Hapus Temuan"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {canStaffClarify && (
              <button
                onClick={() => onOpenKlarifikasiModal(temuan)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-600 active:scale-95 text-white text-xs font-bold rounded-xl shadow-md hover:shadow-lg transition-all"
              >
                <MessageSquarePlus className="w-3.5 h-3.5" />
                <span>{isFollowUp ? 'Beri Klarifikasi Lanjutan' : 'Beri Klarifikasi'}</span>
              </button>
            )}

            {isNeedResponse && (
              <button
                onClick={() => onOpenTanggapanModal(temuan)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-bold rounded-xl shadow-md hover:shadow-lg transition-all"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Beri Tanggapan</span>
              </button>
            )}

            {!canStaffClarify && !isNeedResponse && (
              <button
                onClick={() => onOpenDetail(temuan)}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
