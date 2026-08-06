import React, { useState } from 'react';
import { SystemActivityLog, ActivityActionType, ActivityTargetType } from '../types';
import {
  X,
  History,
  Search,
  Filter,
  Trash2,
  Download,
  PlusCircle,
  Edit3,
  MessageSquare,
  CheckSquare,
  Info,
  ShieldAlert,
  UserCheck,
  Calendar,
  User
} from 'lucide-react';

interface ActivityLogModalProps {
  isOpen: boolean;
  onClose: () => void;
  logs: SystemActivityLog[];
  onClearLogs?: () => void;
}

export const ActivityLogModal: React.FC<ActivityLogModalProps> = ({
  isOpen,
  onClose,
  logs,
  onClearLogs,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [actionFilter, setActionFilter] = useState<string>('all');
  const [targetFilter, setTargetFilter] = useState<string>('all');

  if (!isOpen) return null;

  // Filter logic
  const filteredLogs = logs.filter((log) => {
    // Search
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const matchActor = log.namaAktor.toLowerCase().includes(q);
      const matchTarget = log.judulTarget.toLowerCase().includes(q);
      const matchDetail = log.detail.toLowerCase().includes(q);
      const matchReason = log.alasan?.toLowerCase().includes(q);
      const matchTime = log.waktu.toLowerCase().includes(q);
      if (!matchActor && !matchTarget && !matchDetail && !matchReason && !matchTime) {
        return false;
      }
    }

    // Action Filter
    if (actionFilter !== 'all' && log.tipeAksi !== actionFilter) {
      return false;
    }

    // Target Filter
    if (targetFilter !== 'all' && log.tipeTarget !== targetFilter) {
      return false;
    }

    return true;
  });

  const getActionBadge = (action: ActivityActionType) => {
    switch (action) {
      case 'Tambah':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
            <PlusCircle className="w-3 h-3" />
            Penambahan
          </span>
        );
      case 'Ubah':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
            <Edit3 className="w-3 h-3" />
            Perubahan
          </span>
        );
      case 'Hapus':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300 border border-rose-300 dark:border-rose-800">
            <Trash2 className="w-3 h-3" />
            Penghapusan
          </span>
        );
      case 'Klarifikasi':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-950/80 dark:text-blue-300 border border-blue-300 dark:border-blue-800">
            <MessageSquare className="w-3 h-3" />
            Klarifikasi
          </span>
        );
      case 'Tanggapan':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-100 text-purple-800 dark:bg-purple-950/80 dark:text-purple-300 border border-purple-300 dark:border-purple-800">
            <CheckSquare className="w-3 h-3" />
            Tanggapan SPV
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300">
            <Info className="w-3 h-3" />
            {action}
          </span>
        );
    }
  };

  const handleExportCSV = () => {
    if (logs.length === 0) return;
    const headers = ['ID', 'Waktu', 'Aktor', 'Peran', 'Aksi', 'Target', 'Judul Target', 'Detail', 'Alasan'];
    const rows = filteredLogs.map((l) => [
      l.id,
      l.waktu,
      `"${l.namaAktor}"`,
      l.peranAktor,
      l.tipeAksi,
      l.tipeTarget,
      `"${l.judulTarget.replace(/"/g, '""')}"`,
      `"${l.detail.replace(/"/g, '""')}"`,
      `"${(l.alasan || '-').replace(/"/g, '""')}"`,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Log_Aktivitas_Sistem_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-5xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-100 dark:bg-blue-950/80 rounded-xl text-blue-600 dark:text-blue-400">
              <History className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                Log Aktivitas & Riwayat Audit System
              </h2>
              <p className="text-xs text-slate-500">
                Pencatatan otomatis seluruh transaksi penambahan, perubahan, dan penghapusan data
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCSV}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-lg transition-colors border border-slate-300 dark:border-slate-700"
              title="Export Log ke CSV"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-1 flex-wrap items-center gap-3 min-w-[280px]">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Cari nama aktor, kode, alasan, detail..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Filter Aksi */}
            <div className="flex items-center gap-1.5 text-xs">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={actionFilter}
                onChange={(e) => setActionFilter(e.target.value)}
                className="py-2 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Semua Jenis Aksi</option>
                <option value="Tambah">Penambahan Data</option>
                <option value="Ubah">Perubahan Data</option>
                <option value="Hapus">Penghapusan Data</option>
                <option value="Klarifikasi">Klarifikasi Staf</option>
                <option value="Tanggapan">Tanggapan Supervisi</option>
              </select>
            </div>

            {/* Filter Target */}
            <div className="flex items-center gap-1.5 text-xs">
              <select
                value={targetFilter}
                onChange={(e) => setTargetFilter(e.target.value)}
                className="py-2 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Semua Objek Target</option>
                <option value="Temuan">Catatan Temuan</option>
                <option value="Pengguna">Pengguna System</option>
                <option value="Shift">Master Shift</option>
                <option value="SubKategori">Master Sub-Kategori</option>
              </select>
            </div>
          </div>

          <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Total Log: <strong className="text-slate-800 dark:text-slate-200">{filteredLogs.length}</strong> / {logs.length}
          </div>
        </div>

        {/* Logs Table Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filteredLogs.length === 0 ? (
            <div className="text-center py-12 space-y-2">
              <History className="w-10 h-10 text-slate-300 dark:text-slate-700 mx-auto" />
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                Belum ada log aktivitas yang cocok
              </p>
              <p className="text-xs text-slate-400">
                Cobalah untuk me-reset kata kunci pencarian atau filter aksi.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredLogs.map((log) => (
                <div
                  key={log.id}
                  className="bg-slate-50/70 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 rounded-xl p-3.5 transition-colors space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/60 dark:border-slate-700/60 pb-2">
                    <div className="flex items-center gap-2">
                      {getActionBadge(log.tipeAksi)}
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                        {log.tipeTarget}: {log.judulTarget}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        <strong className="text-slate-700 dark:text-slate-300">{log.namaAktor}</strong>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-medium">
                          {log.peranAktor}
                        </span>
                      </span>

                      <span className="flex items-center gap-1 font-mono text-[11px] text-slate-400">
                        <Calendar className="w-3 h-3" />
                        {log.waktu}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                    {log.detail}
                  </p>

                  {/* Highlighted Reason if present */}
                  {log.alasan && (
                    <div className="mt-2 p-2.5 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 rounded-lg text-xs space-y-0.5">
                      <span className="font-bold text-rose-700 dark:text-rose-400 flex items-center gap-1">
                        <ShieldAlert className="w-3.5 h-3.5" />
                        Alasan Penghapusan / Perubahan:
                      </span>
                      <p className="text-rose-800 dark:text-rose-200 italic pl-4">
                        "{log.alasan}"
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <UserCheck className="w-4 h-4 text-emerald-500" />
            <span>Sistem Audit Log Real-time Terintegrasi</span>
          </div>

          <div className="flex items-center gap-2">
            {onClearLogs && logs.length > 0 && (
              <button
                onClick={() => {
                  if (confirm('Apakah Anda yakin ingin mengosongkan seluruh catatan log aktivitas?')) {
                    onClearLogs();
                  }
                }}
                className="text-xs text-rose-600 hover:text-rose-700 dark:text-rose-400 font-medium hover:underline"
              >
                Kosongkan Log
              </button>
            )}
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-900 font-semibold rounded-xl hover:opacity-90 transition-opacity"
            >
              Tutup
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
