import React from 'react';
import { TemuanHarian, UserRole } from '../types';
import {
  formatDate,
  getKategoriBadge,
  getStatusBadge,
  getKeparahanBadge
} from '../utils/helpers';
import { MessageSquarePlus, CheckCircle2, Eye, FileText, Trash2 } from 'lucide-react';

interface TemuanTableProps {
  temuanList: TemuanHarian[];
  currentRole: UserRole;
  onOpenDetail: (temuan: TemuanHarian) => void;
  onOpenKlarifikasiModal: (temuan: TemuanHarian) => void;
  onOpenTanggapanModal: (temuan: TemuanHarian) => void;
  onDeleteTemuan?: (temuan: TemuanHarian) => void;
}

export const TemuanTable: React.FC<TemuanTableProps> = ({
  temuanList,
  currentRole,
  onOpenDetail,
  onOpenKlarifikasiModal,
  onOpenTanggapanModal,
  onDeleteTemuan,
}) => {
  if (temuanList.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-xl p-8 border border-slate-200 dark:border-slate-800 text-center text-slate-500">
        Tidak ada temuan yang sesuai kriteria pencarian.
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 font-semibold uppercase tracking-wider border-b border-slate-200 dark:border-slate-700">
            <tr>
              <th className="px-4 py-3">Kode & Tanggal</th>
              <th className="px-4 py-3">Kategori</th>
              <th className="px-4 py-3">Judul Temuan</th>
              <th className="px-4 py-3">Area & Karyawan</th>
              <th className="px-4 py-3">Status Clarifikasi</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {temuanList.map((temuan) => {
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
                <tr
                  key={temuan.id}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors"
                >
                  {/* Kode & Tanggal */}
                  <td className="px-4 py-3 font-mono">
                    <div className="font-bold text-slate-900 dark:text-slate-100">
                      {temuan.kodeTemuan}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {formatDate(temuan.tanggal)} • {temuan.shift}
                    </div>
                  </td>

                  {/* Kategori */}
                  <td className="px-4 py-3">
                    <div className="flex flex-col items-start gap-1">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 text-[10px] font-bold rounded-md border ${kategoriBadge.bgColor}`}
                      >
                        {kategoriBadge.label}
                      </span>
                      {keparahanBadge && (
                        <span className={`text-[9px] px-1.5 py-0.2 rounded font-bold ${keparahanBadge.className}`}>
                          {keparahanBadge.label}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Judul */}
                  <td className="px-4 py-3 max-w-xs">
                    <div
                      onClick={() => onOpenDetail(temuan)}
                      className="font-semibold text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer truncate"
                      title={temuan.judul}
                    >
                      {temuan.judul}
                    </div>
                    <div className="text-[11px] text-slate-400 truncate">
                      {temuan.subKategori}
                    </div>
                  </td>

                  {/* Area & Karyawan */}
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-800 dark:text-slate-200">
                      {temuan.namaKaryawan}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {temuan.lokasiArea} ({temuan.departemen})
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold rounded-full border ${statusBadge.bgColor}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${statusBadge.badgeColor}`} />
                      {statusBadge.label}
                    </span>
                  </td>

                  {/* Action */}
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      {canStaffClarify && (
                        <button
                          onClick={() => onOpenKlarifikasiModal(temuan)}
                          className="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg text-[11px] flex items-center gap-1 shadow-sm transition-all"
                        >
                          <MessageSquarePlus className="w-3 h-3" />
                          <span>{isFollowUp ? 'Klarifikasi Lanjutan' : 'Klarifikasi'}</span>
                        </button>
                      )}

                      {isNeedResponse && (
                        <button
                          onClick={() => onOpenTanggapanModal(temuan)}
                          className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-[11px] flex items-center gap-1 shadow-sm"
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          Tanggapan
                        </button>
                      )}

                      <button
                        onClick={() => onOpenDetail(temuan)}
                        className="p-1.5 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 rounded transition-colors"
                        title="Lihat Detail"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      {currentRole === 'supervisi' && onDeleteTemuan && (
                        <button
                          onClick={() => onDeleteTemuan(temuan)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded transition-colors"
                          title="Hapus Catatan Temuan"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
