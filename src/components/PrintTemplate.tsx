import React from 'react';
import { TemuanHarian } from '../types';
import { formatDate, getKeputusanLabel } from '../utils/helpers';

interface PrintTemplateProps {
  temuan: TemuanHarian;
}

export const PrintTemplate: React.FC<PrintTemplateProps> = ({ temuan }) => {
  return (
    <div className="p-8 max-w-3xl mx-auto bg-white text-slate-900 font-sans print:p-0">
      {/* Company Header */}
      <div className="border-b-2 border-slate-900 pb-4 mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold uppercase tracking-wider">
            Laporan Resmi Temuan Supervisi Lapangan
          </h1>
          <p className="text-xs text-slate-600">
            Sistem Informasi Operasional & Pengawasan Mutu K3 / SOP
          </p>
        </div>
        <div className="text-right">
          <div className="font-mono text-sm font-bold text-slate-800">
            {temuan.kodeTemuan}
          </div>
          <p className="text-xs text-slate-500">
            Tgl: {formatDate(temuan.tanggal)}
          </p>
        </div>
      </div>

      {/* Overview Table */}
      <table className="w-full text-xs border-collapse border border-slate-300 mb-6">
        <tbody>
          <tr className="border-b border-slate-300">
            <td className="p-2 bg-slate-100 font-bold w-1/4 border-r border-slate-300">
              Kategori Temuan
            </td>
            <td className="p-2 font-bold uppercase border-r border-slate-300">
              {temuan.kategori} ({temuan.subKategori})
            </td>
            <td className="p-2 bg-slate-100 font-bold w-1/4 border-r border-slate-300">
              Shift / Waktu
            </td>
            <td className="p-2">{temuan.shift} ({temuan.waktu})</td>
          </tr>
          <tr className="border-b border-slate-300">
            <td className="p-2 bg-slate-100 font-bold border-r border-slate-300">
              Lokasi Area
            </td>
            <td className="p-2 border-r border-slate-300">{temuan.lokasiArea}</td>
            <td className="p-2 bg-slate-100 font-bold border-r border-slate-300">
              Departemen
            </td>
            <td className="p-2">{temuan.departemen}</td>
          </tr>
          <tr className="border-b border-slate-300">
            <td className="p-2 bg-slate-100 font-bold border-r border-slate-300">
              Karyawan Terkait
            </td>
            <td className="p-2 border-r border-slate-300">
              {temuan.namaKaryawan} ({temuan.jabatanKaryawan})
            </td>
            <td className="p-2 bg-slate-100 font-bold border-r border-slate-300">
              Supervisor Pencatat
            </td>
            <td className="p-2">{temuan.supervisiPembuat}</td>
          </tr>
        </tbody>
      </table>

      {/* Finding Detail */}
      <div className="mb-6 space-y-3">
        <h3 className="font-bold text-sm border-b border-slate-300 pb-1 uppercase">
          1. Deskripsi Observation / Temuan
        </h3>
        <p className="text-xs text-slate-800 leading-relaxed p-3 bg-slate-50 border border-slate-200 rounded">
          {temuan.deskripsi}
        </p>
        {temuan.dampakRisiko && (
          <p className="text-xs">
            <strong>Dampak / Risiko:</strong> {temuan.dampakRisiko}
          </p>
        )}
        {temuan.tindakanLangsung && (
          <p className="text-xs">
            <strong>Tindakan Pengamanan Langsung:</strong> {temuan.tindakanLangsung}
          </p>
        )}
      </div>

      {/* Staff Clarification */}
      {temuan.klarifikasiStaf && (
        <div className="mb-6 space-y-3">
          <h3 className="font-bold text-sm border-b border-slate-300 pb-1 uppercase">
            2. Klarifikasi & Penjelasan Staf ({temuan.klarifikasiStaf.namaStaf})
          </h3>
          <p className="text-xs text-slate-800 leading-relaxed p-3 bg-slate-50 border border-slate-200 rounded italic">
            "{temuan.klarifikasiStaf.kronologi}"
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <strong>Penyebab Utama:</strong> {temuan.klarifikasiStaf.alasanPenyebab}
            </div>
            <div>
              <strong>Langkah Perbaikan:</strong> {temuan.klarifikasiStaf.langkahPerbaikan}
            </div>
          </div>
        </div>
      )}

      {/* Supervisor Response */}
      {temuan.tanggapanSupervisi && (
        <div className="mb-6 space-y-3">
          <h3 className="font-bold text-sm border-b border-slate-300 pb-1 uppercase">
            3. Tanggapan & Keputusan Resmi Supervisi
          </h3>
          <p className="text-xs font-bold text-blue-900">
            Keputusan: {getKeputusanLabel(temuan.tanggapanSupervisi.keputusan).label}
          </p>
          <p className="text-xs text-slate-800 p-3 bg-slate-50 border border-slate-200 rounded">
            {temuan.tanggapanSupervisi.catatanTanggapan}
          </p>
          {temuan.tanggapanSupervisi.tindakLanjut && (
            <p className="text-xs">
              <strong>Rencana Tindak Lanjut:</strong> {temuan.tanggapanSupervisi.tindakLanjut}
            </p>
          )}
        </div>
      )}

      {/* Signatures */}
      <div className="grid grid-cols-2 gap-8 pt-12 text-xs text-center border-t border-slate-300 mt-8">
        <div>
          <p className="mb-16 font-semibold">Staf Terkait / Diperiksa</p>
          <p className="font-bold underline">{temuan.namaKaryawan}</p>
          <p className="text-[10px] text-slate-500">{temuan.jabatanKaryawan}</p>
        </div>
        <div>
          <p className="mb-16 font-semibold">Supervisor Penanggung Jawab</p>
          <p className="font-bold underline">{temuan.supervisiPembuat}</p>
          <p className="text-[10px] text-slate-500">Departemen {temuan.departemen}</p>
        </div>
      </div>
    </div>
  );
};
