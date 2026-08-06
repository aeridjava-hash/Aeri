import React from 'react';
import { TemuanHarian } from '../types';
import {
  BarChart3,
  PieChart,
  Award,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  MapPin,
  Building2,
  Users
} from 'lucide-react';

interface AnalyticsViewProps {
  temuanList: TemuanHarian[];
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ temuanList }) => {
  const total = temuanList.length;
  const totalKesalahan = temuanList.filter((t) => t.kategori === 'kesalahan').length;
  const totalKebaikan = temuanList.filter((t) => t.kategori === 'kebaikan').length;
  const totalKejadian = temuanList.filter((t) => t.kategori === 'kejadian').length;

  const totalSelesai = temuanList.filter((t) => t.status === 'selesai' || t.status === 'ditanggapi_supervisi').length;
  const resolutionRate = total > 0 ? Math.round((totalSelesai / total) * 100) : 0;

  // Group by Departemen
  const deptCounts: Record<string, { kesalahan: number; kebaikan: number; kejadian: number; total: number }> = {};
  temuanList.forEach((t) => {
    if (!deptCounts[t.departemen]) {
      deptCounts[t.departemen] = { kesalahan: 0, kebaikan: 0, kejadian: 0, total: 0 };
    }
    deptCounts[t.departemen][t.kategori]++;
    deptCounts[t.departemen].total++;
  });

  const sortedDepts = Object.entries(deptCounts).sort((a, b) => b[1].total - a[1].total);

  // Group by Area
  const areaCounts: Record<string, number> = {};
  temuanList.forEach((t) => {
    areaCounts[t.lokasiArea] = (areaCounts[t.lokasiArea] || 0) + 1;
  });
  const sortedAreas = Object.entries(areaCounts).sort((a, b) => b[1] - a[1]);

  // Wall of Praise (Kebaikan findings)
  const kebaikanList = temuanList.filter((t) => t.kategori === 'kebaikan');

  return (
    <div className="space-y-6">
      {/* Overview Metric Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-5 rounded-2xl shadow-md border border-slate-700">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold mb-2">
            <span>Rasio Penyelesaian</span>
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-3xl font-extrabold text-white mb-1">
            {resolutionRate}%
          </div>
          <p className="text-xs text-slate-300">
            {totalSelesai} dari {total} temuan diselesaikan
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between text-rose-600 dark:text-rose-400 text-xs font-semibold mb-2">
            <span>Total Kesalahan</span>
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 mb-1">
            {totalKesalahan}
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
            <div
              className="bg-rose-500 h-2 rounded-full"
              style={{ width: `${total > 0 ? (totalKesalahan / total) * 100 : 0}%` }}
            />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400 text-xs font-semibold mb-2">
            <span>Total Kebaikan</span>
            <Award className="w-5 h-5" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 mb-1">
            {totalKebaikan}
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
            <div
              className="bg-emerald-500 h-2 rounded-full"
              style={{ width: `${total > 0 ? (totalKebaikan / total) * 100 : 0}%` }}
            />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between text-amber-600 dark:text-amber-400 text-xs font-semibold mb-2">
            <span>Total Kejadian</span>
            <TrendingUp className="w-5 h-5" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 mb-1">
            {totalKejadian}
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
            <div
              className="bg-amber-500 h-2 rounded-full"
              style={{ width: `${total > 0 ? (totalKejadian / total) * 100 : 0}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Breakdown by Departemen */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-2">
              <Building2 className="w-4 h-4 text-blue-600" />
              Distribusi Temuan per Departemen
            </h3>
            <span className="text-xs text-slate-400">Total Per Unit</span>
          </div>

          <div className="space-y-3">
            {sortedDepts.map(([deptName, stats]) => {
              const maxVal = sortedDepts[0]?.[1]?.total || 1;
              const pct = Math.round((stats.total / maxVal) * 100);

              return (
                <div key={deptName} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-700 dark:text-slate-300">{deptName}</span>
                    <span className="text-slate-500">{stats.total} Temuan</span>
                  </div>
                  <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex">
                    {stats.kesalahan > 0 && (
                      <div
                        className="bg-rose-500 h-full"
                        style={{ width: `${(stats.kesalahan / stats.total) * pct}%` }}
                        title={`Kesalahan: ${stats.kesalahan}`}
                      />
                    )}
                    {stats.kebaikan > 0 && (
                      <div
                        className="bg-emerald-500 h-full"
                        style={{ width: `${(stats.kebaikan / stats.total) * pct}%` }}
                        title={`Kebaikan: ${stats.kebaikan}`}
                      />
                    )}
                    {stats.kejadian > 0 && (
                      <div
                        className="bg-amber-500 h-full"
                        style={{ width: `${(stats.kejadian / stats.total) * pct}%` }}
                        title={`Kejadian: ${stats.kejadian}`}
                      />
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-slate-400">
                    <span className="text-rose-600 dark:text-rose-400">● Kesalahan: {stats.kesalahan}</span>
                    <span className="text-emerald-600 dark:text-emerald-400">● Kebaikan: {stats.kebaikan}</span>
                    <span className="text-amber-600 dark:text-amber-400">● Kejadian: {stats.kejadian}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Area Watchlist / Frequency */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-600" />
              Frekuensi Temuan per Lokasi Area
            </h3>
            <span className="text-xs text-slate-400">Hotspot Area</span>
          </div>

          <div className="space-y-2.5">
            {sortedAreas.map(([areaName, count]) => (
              <div
                key={areaName}
                className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl text-xs"
              >
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {areaName}
                  </span>
                </div>
                <span className="px-2.5 py-1 bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 font-bold rounded-lg text-xs">
                  {count} Kejadian
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Wall of Commendation (Wall of Praise) */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-500" />
            Galeri Apresiasi & Kebaikan Karyawan
          </h3>
          <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
            {kebaikanList.length} Catatan Apresiasi
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {kebaikanList.map((item) => (
            <div
              key={item.id}
              className="p-3.5 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-xl border border-emerald-200 dark:border-emerald-900/40 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-emerald-900 dark:text-emerald-200 text-xs">
                  {item.namaKaryawan}
                </span>
                <span className="text-[10px] text-slate-400">{item.tanggal}</span>
              </div>
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                {item.judul}
              </p>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 line-clamp-2">
                "{item.deskripsi}"
              </p>
              <div className="text-[10px] text-emerald-700 dark:text-emerald-400 font-medium">
                Pencatat: {item.supervisiPembuat}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
