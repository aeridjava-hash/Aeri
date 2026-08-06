import React from 'react';
import { FilterState, KategoriTemuan, StatusTemuan, DepartemenItem } from '../types';
import { DEPARTEMEN_LIST } from '../utils/helpers';
import {
  Search,
  X,
  LayoutGrid,
  Table as TableIcon,
  Filter,
  RefreshCw
} from 'lucide-react';

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (newFilters: Partial<FilterState>) => void;
  onResetFilters: () => void;
  viewMode: 'grid' | 'table';
  onViewModeChange: (mode: 'grid' | 'table') => void;
  totalFilteredCount: number;
  departemenList?: DepartemenItem[];
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  viewMode,
  onViewModeChange,
  totalFilteredCount,
  departemenList,
}) => {
  const availableDepts = departemenList && departemenList.length > 0 ? departemenList.map(d => d.namaDepartemen) : DEPARTEMEN_LIST;

  const isFiltered =
    filters.search !== '' ||
    filters.kategori !== 'all' ||
    filters.status !== 'all' ||
    filters.departemen !== '' ||
    filters.hanyaMilikSaya;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl p-4 sm:p-5 border-2 border-slate-200 dark:border-slate-800 shadow-sm mb-6 space-y-3">
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onFilterChange({ search: e.target.value })}
            placeholder="Cari kode temuan, nama karyawan, lokasi, judul, atau kata kunci..."
            className="w-full pl-10 pr-9 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
          {filters.search && (
            <button
              onClick={() => onFilterChange({ search: '' })}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Dropdown Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Kategori */}
          <select
            value={filters.kategori}
            onChange={(e) =>
              onFilterChange({ kategori: e.target.value as 'all' | KategoriTemuan })
            }
            className="px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Semua Kategori</option>
            <option value="kesalahan">Kesalahan / Pelanggaran</option>
            <option value="kebaikan">Kebaikan / Apresiasi</option>
            <option value="kejadian">Kejadian / Insiden</option>
          </select>

          {/* Status */}
          <select
            value={filters.status}
            onChange={(e) =>
              onFilterChange({ status: e.target.value as 'all' | StatusTemuan })
            }
            className="px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Semua Status</option>
            <option value="perlu_klarifikasi">Perlu Klarifikasi Staf</option>
            <option value="klarifikasi_diajukan">Klarifikasi Diajukan (Menunggu SPV)</option>
            <option value="ditanggapi_supervisi">Sudah Ditanggapi SPV</option>
            <option value="selesai">Selesai / Closed</option>
          </select>

          {/* Departemen */}
          <select
            value={filters.departemen}
            onChange={(e) => onFilterChange({ departemen: e.target.value })}
            className="px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Semua Departemen</option>
            {availableDepts.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>

          {/* Reset Filters */}
          {isFiltered && (
            <button
              onClick={onResetFilters}
              className="flex items-center gap-1 px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 hover:bg-rose-100 rounded-lg transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset Filter
            </button>
          )}

          {/* View Toggle */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700 ml-auto lg:ml-0">
            <button
              onClick={() => onViewModeChange('grid')}
              className={`p-1.5 rounded-md transition-all ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
              }`}
              title="Tampilan Kartu Grid"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => onViewModeChange('table')}
              className={`p-1.5 rounded-md transition-all ${
                viewMode === 'table'
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
              }`}
              title="Tampilan Tabel Rinci"
            >
              <TableIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Filter Info Bar */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
        <span className="font-medium">
          Menampilkan <strong className="text-slate-800 dark:text-slate-200">{totalFilteredCount}</strong> catatan temuan
        </span>
        {isFiltered && (
          <span className="flex items-center gap-1 text-blue-600 dark:text-blue-400">
            <Filter className="w-3 h-3" /> Filter Aktif Diterapkan
          </span>
        )}
      </div>
    </div>
  );
};
