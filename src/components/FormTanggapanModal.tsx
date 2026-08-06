import React, { useState } from 'react';
import { TemuanHarian, TanggapanSupervisi, KeputusanSupervisi } from '../types';
import { formatDate } from '../utils/helpers';
import { X, CheckCircle2, ShieldCheck, MessageSquare, AlertCircle } from 'lucide-react';

interface FormTanggapanModalProps {
  isOpen: boolean;
  temuan: TemuanHarian | null;
  onClose: () => void;
  onSubmit: (temuanId: string, tanggapan: TanggapanSupervisi) => void;
}

export const FormTanggapanModal: React.FC<FormTanggapanModalProps> = ({
  isOpen,
  temuan,
  onClose,
  onSubmit,
}) => {
  if (!isOpen || !temuan) return null;

  const now = new Date();
  const defaultDate = now.toISOString().split('T')[0];
  const defaultTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  const [namaSupervisi, setNamaSupervisi] = useState(
    temuan.supervisiPembuat || 'Budi Santoso (Supervisor)'
  );
  const [keputusan, setKeputusan] = useState<KeputusanSupervisi>(
    temuan.kategori === 'kebaikan' ? 'apresiasi_diberikan' : 'diterima'
  );
  const [catatanTanggapan, setCatatanTanggapan] = useState('');
  const [tindakLanjut, setTindakLanjut] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catatanTanggapan.trim()) {
      alert('Harap masukkan Catatan Tanggapan & Evaluasi dari Supervisi.');
      return;
    }

    const tanggapanData: TanggapanSupervisi = {
      tanggalTanggapan: defaultDate,
      waktuTanggapan: defaultTime,
      namaSupervisi,
      keputusan,
      catatanTanggapan,
      tindakLanjut: tindakLanjut || 'Tindak lanjut rutin operasional.',
    };

    onSubmit(temuan.id, tanggapanData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-3xl shadow-2xl my-8 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 bg-blue-600 text-white">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-700/50 rounded-xl">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold">Evaluasi & Tanggapan Supervisi</h2>
              <p className="text-xs text-blue-100">
                Memberikan tanggapan resmi atas temuan: <span className="font-mono font-bold">{temuan.kodeTemuan}</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-blue-200 hover:text-white bg-blue-700/50 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 text-xs sm:text-sm">
          {/* Comparison Cards: Finding vs Staff Clarification */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Box 1: Finding */}
            <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                1. Catatan Temuan Harian
              </div>
              <div className="font-bold text-slate-900 dark:text-slate-100">
                {temuan.judul}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 p-2 rounded border border-slate-200 dark:border-slate-800">
                "{temuan.deskripsi}"
              </p>
            </div>

            {/* Box 2: Staff Clarification */}
            <div className="p-3.5 bg-amber-50/60 dark:bg-amber-950/30 rounded-xl border border-amber-200 dark:border-amber-800 space-y-2">
              <div className="text-[11px] font-bold text-amber-700 dark:text-amber-300 uppercase tracking-wider flex items-center justify-between">
                <span>2. Klarifikasi Staf ({temuan.klarifikasiStaf?.namaStaf || temuan.namaKaryawan})</span>
                <span className="text-[10px] text-slate-400 font-normal">
                  {formatDate(temuan.klarifikasiStaf?.tanggalKlarifikasi || '')}
                </span>
              </div>
              {temuan.klarifikasiStaf ? (
                <div className="space-y-1 text-xs">
                  <p className="text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 p-2 rounded border border-amber-200 dark:border-amber-900">
                    <strong>Kronologi:</strong> "{temuan.klarifikasiStaf.kronologi}"
                  </p>
                  <p className="text-slate-600 dark:text-slate-400">
                    <strong>Faktor Penyebab:</strong> {temuan.klarifikasiStaf.alasanPenyebab}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400">
                    <strong>Langkah Perbaikan:</strong> {temuan.klarifikasiStaf.langkahPerbaikan}
                  </p>
                </div>
              ) : (
                <p className="text-xs text-slate-400 italic">
                  Belum ada klarifikasi staf diajukan (tanggapan langsung oleh supervisi).
                </p>
              )}
            </div>
          </div>

          {/* Supervisor Response Form */}
          <form onSubmit={handleSubmit} className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Nama Supervisor Penanggung Jawab
                </label>
                <input
                  type="text"
                  value={namaSupervisi}
                  onChange={(e) => setNamaSupervisi(e.target.value)}
                  className="w-full px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Keputusan & Status Akhir <span className="text-rose-500">*</span>
                </label>
                <select
                  value={keputusan}
                  onChange={(e) => setKeputusan(e.target.value as KeputusanSupervisi)}
                  className="w-full px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-bold text-slate-800 dark:text-slate-200"
                >
                  <option value="diterima">✅ Klarifikasi Diterima (Temuan Diselesaikan)</option>
                  <option value="diterima_dengan_catatan">📝 Diterima dengan Catatan Pembinaan Lanjutan</option>
                  <option value="ditolak_butuh_revisi">⚠️ Klarifikasi Ditolak / Minta Clarifikasi Ulang</option>
                  <option value="pembinaan">📑 Diberikan Pembinaan / Surat Peringatan (SP)</option>
                  <option value="apresiasi_diberikan">🏅 Diberikan Reward & Apresiasi Resmi</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                Catatan Evaluasi / Feedback Tanggapan Supervisi <span className="text-rose-500">*</span>
              </label>
              <textarea
                rows={3}
                placeholder="Berikan penilaian profesional atas klaim staf, objektivitas kronologi, dan kesesuaian tindakan..."
                value={catatanTanggapan}
                onChange={(e) => setCatatanTanggapan(e.target.value)}
                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs leading-relaxed"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Instruksi Tindak Lanjut / Recommendation Plan
              </label>
              <input
                type="text"
                placeholder="Contoh: Jadwalkan ulang pelatihan K3 mingguan & penggantian APD rutin"
                value={tindakLanjut}
                onChange={(e) => setTindakLanjut(e.target.value)}
                className="w-full px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 text-xs font-semibold rounded-lg transition-colors"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Simpan Tanggapan & Selesaikan</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
