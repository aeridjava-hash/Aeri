import React from 'react';
import { User } from '../types';
import {
  ShieldAlert,
  UserCheck,
  PlusCircle,
  BarChart3,
  ListFilter,
  FileSpreadsheet,
  RotateCcw,
  Users,
  LogOut,
  User as UserIcon,
  History,
} from 'lucide-react';

interface HeaderProps {
  currentUser: User;
  onLogout: () => void;
  onOpenCreateModal: () => void;
  onOpenUserManagement: () => void;
  onOpenActivityLogs: () => void;
  activeView: 'list' | 'analytics';
  onViewChange: (view: 'list' | 'analytics') => void;
  onResetData: () => void;
  onExportCSV: () => void;
  totalPendingAction: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  onLogout,
  onOpenCreateModal,
  onOpenUserManagement,
  onOpenActivityLogs,
  activeView,
  onViewChange,
  onResetData,
  onExportCSV,
  totalPendingAction,
}) => {
  const isSupervisi = currentUser.role === 'supervisi';

  return (
    <header className="sticky top-0 z-30 bg-slate-900 text-white shadow-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between py-3 gap-3">
          {/* Logo & App Title */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-xl shadow-lg shadow-blue-500/20 ring-1 ring-white/20">
                <ShieldAlert className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg font-bold tracking-tight text-slate-100">
                    Sistem Temuan Supervisi
                  </h1>
                  <span className="px-2 py-0.5 text-xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-full">
                    v1.0
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Pencatatan Harian, Klarifikasi Staf & Tanggapan Supervisi
                </p>
              </div>
            </div>

            {/* Mobile View Switcher */}
            <div className="md:hidden flex items-center gap-1">
              <button
                onClick={() => onViewChange('list')}
                className={`p-2 rounded-lg text-xs font-medium ${
                  activeView === 'list'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
                title="Daftar Temuan"
              >
                <ListFilter className="w-4 h-4" />
              </button>
              <button
                onClick={() => onViewChange('analytics')}
                className={`p-2 rounded-lg text-xs font-medium ${
                  activeView === 'analytics'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
                title="Analitik"
              >
                <BarChart3 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Center Navigation & User Profile info */}
          <div className="flex flex-wrap items-center justify-center gap-2 w-full md:w-auto">
            {/* View Switcher (Desktop) */}
            <div className="hidden md:flex items-center p-1 bg-slate-800/80 rounded-lg border border-slate-700">
              <button
                onClick={() => onViewChange('list')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  activeView === 'list'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                <ListFilter className="w-3.5 h-3.5" />
                Daftar Temuan
              </button>
              <button
                onClick={() => onViewChange('analytics')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  activeView === 'analytics'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                Analitik & Statistik
              </button>
            </div>

            {/* Logged-In User Profile Card */}
            <div className="flex items-center gap-2 bg-slate-800/90 px-3 py-1.5 rounded-xl border border-slate-700/80">
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${
                  isSupervisi
                    ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/30'
                    : 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/30'
                }`}
              >
                {currentUser.fullName ? currentUser.fullName.charAt(0) : 'U'}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-slate-200">{currentUser.fullName}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                      isSupervisi
                        ? 'bg-indigo-500/30 text-indigo-300 border border-indigo-500/40'
                        : 'bg-emerald-500/30 text-emerald-300 border border-emerald-500/40'
                    }`}
                  >
                    {isSupervisi ? 'Supervisi' : 'Staf'}
                  </span>
                  {!isSupervisi && totalPendingAction > 0 && (
                    <span className="px-1.5 py-0.2 text-[10px] font-bold bg-amber-400 text-slate-900 rounded-full animate-pulse">
                      {totalPendingAction}
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-slate-400 font-mono">@{currentUser.username}</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-end">
            {isSupervisi && (
              <>
                <button
                  onClick={onOpenUserManagement}
                  title="Kelola Pengguna (Supervisi)"
                  className="flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-indigo-300 hover:text-indigo-200 text-xs font-semibold rounded-lg border border-slate-700 transition-colors"
                >
                  <Users className="w-4 h-4 text-indigo-400" />
                  <span className="hidden sm:inline">Master Data & Pengguna</span>
                </button>

                <button
                  onClick={onOpenCreateModal}
                  className="flex-1 md:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold rounded-lg shadow-sm hover:shadow transition-all ring-1 ring-white/10 active:scale-95"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>+ Catat Temuan</span>
                </button>
              </>
            )}

            <button
              onClick={onOpenActivityLogs}
              title="Log Aktivitas & Audit System"
              className="flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-blue-300 hover:text-blue-200 text-xs font-semibold rounded-lg border border-slate-700 transition-colors"
            >
              <History className="w-4 h-4 text-blue-400" />
              <span className="hidden sm:inline">Log Aktivitas</span>
            </button>

            <button
              onClick={onExportCSV}
              title="Ekspor CSV Laporan"
              className="p-2 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition-colors"
            >
              <FileSpreadsheet className="w-4 h-4" />
            </button>

            <button
              onClick={onResetData}
              title="Reset ke Data Sample"
              className="p-2 text-slate-400 hover:text-rose-300 bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={onLogout}
              title="Keluar / Logout"
              className="p-2 text-slate-400 hover:text-rose-400 bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition-colors flex items-center gap-1"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
