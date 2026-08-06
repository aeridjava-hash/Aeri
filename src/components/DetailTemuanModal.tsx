import React, { useState } from 'react';
import { TemuanHarian, UserRole } from '../types';
import {
  formatDate,
  getKategoriBadge,
  getStatusBadge,
  getKeparahanBadge,
  getKeputusanLabel
} from '../utils/helpers';
import {
  X,
  Printer,
  Calendar,
  Clock,
  MapPin,
  User,
  ShieldAlert,
  MessageSquare,
  ShieldCheck,
  History,
  AlertTriangle,
  Award,
  Activity,
  Image as ImageIcon,
  Trash2
} from 'lucide-react';

interface DetailTemuanModalProps {
  isOpen: boolean;
  temuan: TemuanHarian | null;
  currentRole: UserRole;
  onClose: () => void;
  onOpenKlarifikasi: (temuan: TemuanHarian) => void;
  onOpenTanggapan: (temuan: TemuanHarian) => void;
  onPrint: (temuan: TemuanHarian) => void;
  onDeleteTemuan?: (temuan: TemuanHarian) => void;
}

export const DetailTemuanModal: React.FC<DetailTemuanModalProps> = ({
  isOpen,
  temuan,
  currentRole,
  onClose,
  onOpenKlarifikasi,
  onOpenTanggapan,
  onPrint,
  onDeleteTemuan,
}) => {
  if (!isOpen || !temuan) return null;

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

  const canSupervisorRespond =
    currentRole === 'supervisi' && temuan.status === 'klarifikasi_diajukan';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-4xl shadow-2xl my-8 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 bg-slate-900 text-white border-b border-slate-800">
          <div className="flex items-center gap-3">
            <span
              className={`p-2 rounded-xl border ${kategoriBadge.bgColor}`}
            >
              {temuan.kategori === 'kesalahan' && <AlertTriangle className="w-5 h-5" />}
              {temuan.kategori === 'kebaikan' && <Award className="w-5 h-5" />}
              {temuan.kategori === 'kejadian' && <Activity className="w-5 h-5" />}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-blue-400">
                  {temuan.kodeTemuan}
                </span>
                <span
                  className={`px-2 py-0.5 text-[10px] font-semibold rounded-full border ${statusBadge.bgColor}`}
                >
                  {statusBadge.label}
                </span>
              </div>
              <h2 className="text-base font-bold text-white line-clamp-1">
                {temuan.judul}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {currentRole === 'supervisi' && onDeleteTemuan && (
              <button
                onClick={() => {
                  onClose();
                  onDeleteTemuan(temuan);
                }}
                className="flex items-center gap-1 px-3 py-1.5 bg-rose-900/80 hover:bg-rose-800 text-rose-200 text-xs font-semibold rounded-lg border border-rose-700 transition-colors"
                title="Hapus Temuan Ini"
              >
                <Trash2 className="w-4 h-4" />
                <span className="hidden sm:inline">Hapus</span>
              </button>
            )}
            <button
              onClick={() => onPrint(temuan)}
              className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 transition-colors"
              title="Cetak Laporan Temuan"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Cetak / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 text-xs sm:text-sm">
          {/* Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 dark:bg-slate-800/50 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700">
            <div>
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                Tanggal & Shift
              </span>
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {formatDate(temuan.tanggal)} ({temuan.shift})
              </span>
            </div>

            <div>
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                Sub-Kategori
              </span>
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {temuan.subKategori}
              </span>
            </div>

            <div>
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                Area & Departemen
              </span>
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {temuan.lokasiArea}
              </span>
            </div>

            <div>
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                Karyawan Terkait
              </span>
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {temuan.namaKaryawan} ({temuan.jabatanKaryawan})
              </span>
            </div>
          </div>

          {/* Section 1: Detailed Observation */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-blue-600" />
              1. Rincian Temuan Lapangan
            </h3>
            <div className="p-4 bg-white dark:bg-slate-850 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
              <p className="text-slate-800 dark:text-slate-200 leading-relaxed font-normal">
                {temuan.deskripsi}
              </p>

              {temuan.dampakRisiko && (
                <div className="p-2.5 bg-rose-50/50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900/40 rounded-lg text-xs text-rose-900 dark:text-rose-200">
                  <strong>Dampak / Risiko Potensial:</strong> {temuan.dampakRisiko}
                </div>
              )}

              {temuan.tindakanLangsung && (
                <div className="p-2.5 bg-blue-50/50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/40 rounded-lg text-xs text-blue-900 dark:text-blue-200">
                  <strong>Tindakan Langsung Di Tempat:</strong> {temuan.tindakanLangsung}
                </div>
              )}

              {/* Photos */}
              {temuan.lampiranFoto && temuan.lampiranFoto.length > 0 && (
                <div>
                  <span className="text-xs font-semibold text-slate-500 block mb-2 flex items-center gap-1">
                    <ImageIcon className="w-3.5 h-3.5" /> Lampiran Foto Bukti Lapangan:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {temuan.lampiranFoto.map((imgUrl, idx) => (
                      <a
                        key={idx}
                        href={imgUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="block rounded-lg overflow-hidden border border-slate-200 hover:opacity-90 transition-opacity"
                      >
                        <img
                          src={imgUrl}
                          alt="Lampiran Bukti"
                          className="w-32 h-24 object-cover"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Section 2: Staff Clarification (If Any) */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4" />
              2. Tanggapan & Klarifikasi Staf
            </h3>
            {temuan.klarifikasiStaf ? (
              <div className="p-4 bg-amber-50/40 dark:bg-amber-950/20 rounded-xl border border-amber-200 dark:border-amber-900/40 space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-amber-900 dark:text-amber-200 border-b border-amber-200/60 pb-2">
                  <span>
                    Diajukan oleh: <strong>{temuan.klarifikasiStaf.namaStaf}</strong> ({temuan.klarifikasiStaf.jabatanStaf || 'Staf'})
                  </span>
                  <span className="text-slate-400 font-normal">
                    {formatDate(temuan.klarifikasiStaf.tanggalKlarifikasi)} Pukul {temuan.klarifikasiStaf.waktuKlarifikasi}
                  </span>
                </div>

                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
                    Kronologi Lengkap:
                  </span>
                  <p className="text-slate-700 dark:text-slate-300 italic bg-white dark:bg-slate-900 p-3 rounded-lg border border-amber-200 dark:border-amber-900">
                    "{temuan.klarifikasiStaf.kronologi}"
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 block">
                      Faktor Penyebab:
                    </span>
                    <span className="text-slate-600 dark:text-slate-400">
                      {temuan.klarifikasiStaf.alasanPenyebab}
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 block">
                      Komitmen Langkah Perbaikan:
                    </span>
                    <span className="text-slate-600 dark:text-slate-400">
                      {temuan.klarifikasiStaf.langkahPerbaikan}
                    </span>
                  </div>
                </div>

                {canStaffClarify && (
                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => {
                        onClose();
                        onOpenKlarifikasi(temuan);
                      }}
                      className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg text-xs shadow-sm flex items-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      + Ajukan Klarifikasi Lanjutan / Revisi
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 italic flex items-center justify-between">
                <span>Belum ada klarifikasi diajukan oleh staf.</span>
                {canStaffClarify && (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenKlarifikasi(temuan);
                    }}
                    className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg text-xs not-italic shadow-sm"
                  >
                    + Masukkan Klarifikasi Sekarang
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Section 3: Supervisor Evaluation & Decision */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-indigo-700 dark:text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              3. Tanggapan & Keputusan Final Supervisi
            </h3>
            {temuan.tanggapanSupervisi ? (
              <div className="p-4 bg-indigo-50/40 dark:bg-indigo-950/20 rounded-xl border border-indigo-200 dark:border-indigo-900/40 space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-indigo-900 dark:text-indigo-200 border-b border-indigo-200/60 pb-2">
                  <span>
                    Ditinjau oleh: <strong>{temuan.tanggapanSupervisi.namaSupervisi}</strong>
                  </span>
                  <span className="text-slate-400 font-normal">
                    {formatDate(temuan.tanggapanSupervisi.tanggalTanggapan)} Pukul {temuan.tanggapanSupervisi.waktuTanggapan}
                  </span>
                </div>

                <div className="p-2.5 bg-white dark:bg-slate-900 rounded-lg border border-indigo-200 dark:border-indigo-900">
                  <span className="text-xs font-bold text-slate-500 block">
                    Keputusan Resmi:
                  </span>
                  <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                    {getKeputusanLabel(temuan.tanggapanSupervisi.keputusan).label}
                  </span>
                </div>

                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
                    Catatan Evaluasi / Feedback:
                  </span>
                  <p className="text-slate-700 dark:text-slate-300">
                    {temuan.tanggapanSupervisi.catatanTanggapan}
                  </p>
                </div>

                {temuan.tanggapanSupervisi.tindakLanjut && (
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    <strong>Tindak Lanjut Mandat:</strong> {temuan.tanggapanSupervisi.tindakLanjut}
                  </div>
                )}
              </div>
            ) : (
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 italic flex items-center justify-between">
                <span>Belum ada keputusan / tanggapan final dari supervisor.</span>
                {canSupervisorRespond && (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenTanggapan(temuan);
                    }}
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs not-italic shadow-sm"
                  >
                    + Beri Tanggapan Supervisi
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Section 4: Audit Trail History Timeline */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
              <History className="w-4 h-4" />
              4. Riwayat Aktivitas & Timeline Audit Log
            </h3>
            <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="relative pl-6 border-l-2 border-slate-300 dark:border-slate-700 space-y-4">
                {temuan.riwayatAktivitas.map((act) => (
                  <div key={act.id} className="relative">
                    <span className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-blue-600 ring-4 ring-white dark:ring-slate-900" />
                    <div className="flex items-center justify-between font-semibold text-slate-800 dark:text-slate-200">
                      <span>
                        {act.aksi} — <span className="text-blue-600 dark:text-blue-400">{act.aktor}</span> ({act.peran})
                      </span>
                      <span className="text-[10px] text-slate-400">{act.waktu}</span>
                    </div>
                    {act.catatan && (
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {act.catatan}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800">
          <span className="text-xs text-slate-400">
            Dibuat oleh: {temuan.supervisiPembuat}
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-200 font-semibold rounded-lg text-xs"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
