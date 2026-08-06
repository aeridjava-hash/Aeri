import React, { useState } from 'react';
import { TemuanHarian, KlarifikasiStaf } from '../types';
import { formatDate } from '../utils/helpers';
import { X, MessageSquarePlus, Send, ShieldAlert } from 'lucide-react';

interface FormKlarifikasiModalProps {
  isOpen: boolean;
  temuan: TemuanHarian | null;
  onClose: () => void;
  onSubmit: (temuanId: string, klarifikasi: KlarifikasiStaf) => void;
}

export const FormKlarifikasiModal: React.FC<FormKlarifikasiModalProps> = ({
  isOpen,
  temuan,
  onClose,
  onSubmit,
}) => {
  if (!isOpen || !temuan) return null;

  const now = new Date();
  const defaultDate = now.toISOString().split('T')[0];
  const defaultTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  const isFollowUp =
    !!temuan.klarifikasiStaf ||
    temuan.status === 'ditanggapi_supervisi' ||
    temuan.tanggapanSupervisi?.keputusan === 'ditolak_butuh_revisi';

  const [namaStaf, setNamaStaf] = useState(
    temuan.klarifikasiStaf?.namaStaf || temuan.namaKaryawan || ''
  );
  const [jabatanStaf, setJabatanStaf] = useState(
    temuan.klarifikasiStaf?.jabatanStaf || temuan.jabatanKaryawan || ''
  );
  const [kronologi, setKronologi] = useState(temuan.klarifikasiStaf?.kronologi || '');
  const [alasanPenyebab, setAlasanPenyebab] = useState(temuan.klarifikasiStaf?.alasanPenyebab || '');
  const [langkahPerbaikan, setLangkahPerbaikan] = useState(temuan.klarifikasiStaf?.langkahPerbaikan || '');
  const [lampiranBuktiUrl, setLampiranBuktiUrl] = useState(
    temuan.klarifikasiStaf?.lampiranBukti?.[0] || ''
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!kronologi.trim() || !alasanPenyebab.trim() || !langkahPerbaikan.trim()) {
      alert('Harap isi Kronologi, Faktor Penyebab, dan Rencana Langkah Perbaikan.');
      return;
    }

    const klarifikasiData: KlarifikasiStaf = {
      tanggalKlarifikasi: defaultDate,
      waktuKlarifikasi: defaultTime,
      namaStaf,
      jabatanStaf,
      kronologi,
      alasanPenyebab,
      langkahPerbaikan,
      lampiranBukti: lampiranBuktiUrl ? [lampiranBuktiUrl] : [],
    };

    onSubmit(temuan.id, klarifikasiData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-3xl shadow-2xl my-8 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 bg-amber-600 text-white">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-700/50 rounded-xl">
              <MessageSquarePlus className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold">
                {isFollowUp ? 'Form Klarifikasi & Penjelasan Lanjutan Staf' : 'Form Klarifikasi & Penjelasan Staf'}
              </h2>
              <p className="text-xs text-amber-100">
                {isFollowUp
                  ? 'Pengajuan Tanggapan Lanjutan / Revisi Atas Evaluasi Supervisi'
                  : 'Respon awal atas temuan harian supervisi'}{' '}
                — Kode: <span className="font-mono font-bold">{temuan.kodeTemuan}</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-amber-200 hover:text-white bg-amber-700/50 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 text-xs sm:text-sm">
          {/* Supervisor Response Banner (If Exists) */}
          {temuan.tanggapanSupervisi && (
            <div className="p-3.5 bg-rose-50 dark:bg-rose-950/40 rounded-xl border border-rose-200 dark:border-rose-900/60 space-y-1.5">
              <div className="flex items-center justify-between font-bold text-rose-800 dark:text-rose-300">
                <span>
                  ⚠️ Catatan Evaluasi Supervisi ({temuan.tanggapanSupervisi.namaSupervisi}):
                </span>
                <span className="text-[10px] text-rose-600 dark:text-rose-400">
                  {formatDate(temuan.tanggapanSupervisi.tanggalTanggapan)}
                </span>
              </div>
              <p className="text-xs text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-rose-200 dark:border-rose-900 font-medium">
                "{temuan.tanggapanSupervisi.catatanTanggapan}"
              </p>
              {temuan.tanggapanSupervisi.tindakLanjut && (
                <div className="text-[11px] text-rose-700 dark:text-rose-300">
                  <strong>Instruksi Supervisi:</strong> {temuan.tanggapanSupervisi.tindakLanjut}
                </div>
              )}
            </div>
          )}

          {/* Box Ringkasan Temuan Supervisi */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
                Catatan Temuan Supervisi ({temuan.supervisiPembuat})
              </span>
              <span className="text-[11px] text-slate-400">
                {formatDate(temuan.tanggal)} • {temuan.lokasiArea}
              </span>
            </div>

            <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm sm:text-base">
              {temuan.judul}
            </h3>

            <p className="text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800">
              "{temuan.deskripsi}"
            </p>
          </div>

          {/* Form Inputs for Staff */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Nama Staf Mengajukan <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={namaStaf}
                  onChange={(e) => setNamaStaf(e.target.value)}
                  className="w-full px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Jabatan / Unit
                </label>
                <input
                  type="text"
                  value={jabatanStaf}
                  onChange={(e) => setJabatanStaf(e.target.value)}
                  className="w-full px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                1. Penjelasan Kronologi Lengkap & Penjelasan Lanjutan <span className="text-rose-500">*</span>
              </label>
              <textarea
                rows={3}
                placeholder="Jelaskan secara rinci urutan kejadian, argumen pembelaan, atau tanggapan lanjutan atas permintaan revisi..."
                value={kronologi}
                onChange={(e) => setKronologi(e.target.value)}
                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs leading-relaxed"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                2. Faktor Penyebab Utama / Kendala Lapangan <span className="text-rose-500">*</span>
              </label>
              <textarea
                rows={2}
                placeholder="Apa faktor pemicu utama? (misal: kerusakan alat, kelelahan, keterbatasan material/SOP, dll)"
                value={alasanPenyebab}
                onChange={(e) => setAlasanPenyebab(e.target.value)}
                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                3. Komitmen Langkah Perbaikan & Pencegahan Berulang <span className="text-rose-500">*</span>
              </label>
              <textarea
                rows={2}
                placeholder="Apa tindakan nyata yang sudah atau akan Anda lakukan agar kejadian serupa tidak terulang kembali?"
                value={langkahPerbaikan}
                onChange={(e) => setLangkahPerbaikan(e.target.value)}
                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                URL Foto Bukti Pendukung Klarifikasi (Opsional)
              </label>
              <input
                type="text"
                placeholder="Contoh: https://images.unsplash.com/photo-..."
                value={lampiranBuktiUrl}
                onChange={(e) => setLampiranBuktiUrl(e.target.value)}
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
                className="px-5 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-1.5"
              >
                <Send className="w-4 h-4" />
                <span>{isFollowUp ? 'Kirim Klarifikasi Lanjutan ke SPV' : 'Kirim Klarifikasi ke Supervisi'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
