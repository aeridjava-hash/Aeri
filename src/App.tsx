import React, { useState, useEffect } from 'react';
import {
  TemuanHarian,
  User,
  UserRole,
  FilterState,
  StatusTemuan,
  KlarifikasiStaf,
  TanggapanSupervisi,
  ShiftItem,
  SubKategoriItem,
  DepartemenItem,
  LokasiItem,
  SystemActivityLog,
  ActivityActionType,
  ActivityTargetType,
} from './types';
import { SAMPLE_TEMUAN_HARIAN } from './data/initialData';
import { INITIAL_USERS } from './data/initialUsers';
import { INITIAL_SHIFTS, INITIAL_SUB_KATEGORI, INITIAL_DEPARTEMEN, INITIAL_LOKASI } from './data/initialMasterData';
import { INITIAL_SYSTEM_LOGS } from './data/initialLogs';
import { LoginScreen } from './components/LoginScreen';
import { UserManagementModal } from './components/UserManagementModal';
import { Header } from './components/Header';
import { StatSummary } from './components/StatSummary';
import { FilterBar } from './components/FilterBar';
import { TemuanCard } from './components/TemuanCard';
import { TemuanTable } from './components/TemuanTable';
import { FormTemuanModal } from './components/FormTemuanModal';
import { FormKlarifikasiModal } from './components/FormKlarifikasiModal';
import { FormTanggapanModal } from './components/FormTanggapanModal';
import { DetailTemuanModal } from './components/DetailTemuanModal';
import { ActivityLogModal } from './components/ActivityLogModal';
import { AnalyticsView } from './components/AnalyticsView';
import { PrintTemplate } from './components/PrintTemplate';
import { CheckCircle2, AlertCircle, Info, X, ShieldAlert } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'supervisi_temuan_harian_v1';
const LOCAL_USERS_KEY = 'supervisi_users_v1';
const LOCAL_CURRENT_USER_KEY = 'supervisi_current_user_v1';
const LOCAL_DEPARTEMEN_KEY = 'supervisi_departemen_v1';
const LOCAL_LOKASI_KEY = 'supervisi_lokasi_v1';
const LOCAL_SHIFTS_KEY = 'supervisi_shifts_v1';
const LOCAL_SUB_KATEGORI_KEY = 'supervisi_sub_kategori_v1';
const LOCAL_LOGS_KEY = 'supervisi_activity_logs_v1';

export default function App() {
  // 1. Users & Authentication State
  const [users, setUsers] = useState<User[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_USERS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to parse saved users', e);
    }
    return INITIAL_USERS;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_CURRENT_USER_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.id) return parsed;
      }
    } catch (e) {
      console.error('Failed to parse current user', e);
    }
    return null;
  });

  // Master Departemen List State
  const [departemenList, setDepartemenList] = useState<DepartemenItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_DEPARTEMEN_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to parse departemen from local storage', e);
    }
    return INITIAL_DEPARTEMEN;
  });

  // Master Lokasi List State
  const [lokasiList, setLokasiList] = useState<LokasiItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_LOKASI_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to parse lokasi from local storage', e);
    }
    return INITIAL_LOKASI;
  });

  // Master Shift List State
  const [shiftList, setShiftList] = useState<ShiftItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_SHIFTS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to parse shifts from local storage', e);
    }
    return INITIAL_SHIFTS;
  });

  // Master Sub-Kategori List State
  const [subKategoriList, setSubKategoriList] = useState<SubKategoriItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_SUB_KATEGORI_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to parse sub-kategori from local storage', e);
    }
    return INITIAL_SUB_KATEGORI;
  });

  // System Activity & Audit Logs State
  const [systemLogs, setSystemLogs] = useState<SystemActivityLog[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_LOGS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to parse activity logs from local storage', e);
    }
    return INITIAL_SYSTEM_LOGS;
  });

  // 2. Findings List State
  const [temuanList, setTemuanList] = useState<TemuanHarian[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to parse local storage', e);
    }
    return SAMPLE_TEMUAN_HARIAN;
  });

  const [activeView, setActiveView] = useState<'list' | 'analytics'>('list');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'info' | 'error' } | null>(null);

  // Filters
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    kategori: 'all',
    status: 'all',
    departemen: '',
    tanggalAwal: '',
    tanggalAkhir: '',
    hanyaMilikSaya: false,
  });

  // Modals
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isUserManagementOpen, setIsUserManagementOpen] = useState(false);
  const [isActivityLogOpen, setIsActivityLogOpen] = useState(false);
  const [userManagementTab, setUserManagementTab] = useState<'users' | 'departemen' | 'lokasi' | 'shifts' | 'subKategori'>('users');
  const [selectedTemuan, setSelectedTemuan] = useState<TemuanHarian | null>(null);
  const [isKlarifikasiModalOpen, setIsKlarifikasiModalOpen] = useState(false);
  const [isTanggapanModalOpen, setIsTanggapanModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  
  // Delete Confirmation State
  const [deleteConfirmTemuan, setDeleteConfirmTemuan] = useState<TemuanHarian | null>(null);
  const [deleteReason, setDeleteReason] = useState('');
  const [deleteReasonError, setDeleteReasonError] = useState(false);

  const [isPrinting, setIsPrinting] = useState(false);

  // Sync state to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(temuanList));
    } catch (e) {
      console.error('Failed to save temuan to local storage', e);
    }
  }, [temuanList]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
    } catch (e) {
      console.error('Failed to save users to local storage', e);
    }
  }, [users]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_DEPARTEMEN_KEY, JSON.stringify(departemenList));
    } catch (e) {
      console.error('Failed to save departemen to local storage', e);
    }
  }, [departemenList]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_LOKASI_KEY, JSON.stringify(lokasiList));
    } catch (e) {
      console.error('Failed to save lokasi to local storage', e);
    }
  }, [lokasiList]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_SHIFTS_KEY, JSON.stringify(shiftList));
    } catch (e) {
      console.error('Failed to save shifts to local storage', e);
    }
  }, [shiftList]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_SUB_KATEGORI_KEY, JSON.stringify(subKategoriList));
    } catch (e) {
      console.error('Failed to save sub-kategori to local storage', e);
    }
  }, [subKategoriList]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_LOGS_KEY, JSON.stringify(systemLogs));
    } catch (e) {
      console.error('Failed to save activity logs to local storage', e);
    }
  }, [systemLogs]);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(LOCAL_CURRENT_USER_KEY, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(LOCAL_CURRENT_USER_KEY);
      }
    } catch (e) {
      console.error('Failed to save current user to local storage', e);
    }
  }, [currentUser]);

  // Toast helper
  const showToast = (text: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Activity Log Recording Helper
  const addActivityLog = (
    tipeAksi: ActivityActionType,
    tipeTarget: ActivityTargetType,
    judulTarget: string,
    detail: string,
    alasan?: string
  ) => {
    const now = new Date();
    const pad = (n: number) => n.toString().padStart(2, '0');
    const formattedDate = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

    const newLog: SystemActivityLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      waktu: formattedDate,
      namaAktor: currentUser ? currentUser.fullName : 'Sistem',
      peranAktor: currentUser ? (currentUser.role === 'supervisi' ? 'Supervisi' : 'Staf') : 'Sistem',
      tipeAksi,
      tipeTarget,
      judulTarget,
      detail,
      alasan: alasan?.trim() ? alasan.trim() : undefined,
    };

    setSystemLogs((prev) => [newLog, ...prev]);
  };

  // Login & Logout Handlers
  const handleLogin = (user: User) => {
    setCurrentUser(user);
    showToast(`Selamat datang, ${user.fullName}! Anda masuk sebagai ${user.role === 'supervisi' ? 'Supervisi' : 'Staf'}.`, 'success');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsUserManagementOpen(false);
    setIsActivityLogOpen(false);
    showToast('Anda telah keluar dari sistem.', 'info');
  };

  // User Management Handlers (Supervisi Only)
  const handleAddUser = (newUser: User) => {
    setUsers((prev) => [...prev, newUser]);
    addActivityLog(
      'Tambah',
      'Pengguna',
      `User: ${newUser.fullName}`,
      `Menambahkan akun pengguna baru [${newUser.username}] dengan peran ${newUser.role.toUpperCase()}.`
    );
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUsers((prev) => prev.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
    if (currentUser && currentUser.id === updatedUser.id) {
      setCurrentUser(updatedUser);
    }
    addActivityLog(
      'Ubah',
      'Pengguna',
      `User: ${updatedUser.fullName}`,
      `Memperbarui profil pengguna [${updatedUser.username}] (${updatedUser.departemen} - ${updatedUser.jabatan}).`
    );
  };

  const handleDeleteUser = (userId: string) => {
    const targetUser = users.find((u) => u.id === userId);
    setUsers((prev) => prev.filter((u) => u.id !== userId));
    addActivityLog(
      'Hapus',
      'Pengguna',
      targetUser ? `User: ${targetUser.fullName}` : `ID: ${userId}`,
      `Menghapus data akun pengguna dari sistem.`,
      'Penyesuaian otorisasi akun pengguna'
    );
  };

  // Shift Management Handlers
  const handleAddShift = (newShift: ShiftItem) => {
    setShiftList((prev) => [...prev, newShift]);
    addActivityLog(
      'Tambah',
      'Shift',
      newShift.namaShift,
      `Menambahkan shift operasional baru [Kode: ${newShift.kodeShift || '-'}].`
    );
  };

  const handleUpdateShift = (updatedShift: ShiftItem) => {
    setShiftList((prev) => prev.map((s) => (s.id === updatedShift.id ? updatedShift : s)));
    addActivityLog(
      'Ubah',
      'Shift',
      updatedShift.namaShift,
      `Memperbarui data shift operasional.`
    );
  };

  const handleDeleteShift = (shiftId: string) => {
    const targetShift = shiftList.find((s) => s.id === shiftId);
    setShiftList((prev) => prev.filter((s) => s.id !== shiftId));
    addActivityLog(
      'Hapus',
      'Shift',
      targetShift ? targetShift.namaShift : shiftId,
      `Menghapus data shift dari sistem master data.`,
      'Penyesuaian jadwal shift kerja'
    );
  };

  // Sub-Kategori Management Handlers
  const handleAddSubKategori = (newItem: SubKategoriItem) => {
    setSubKategoriList((prev) => [...prev, newItem]);
    addActivityLog(
      'Tambah',
      'SubKategori',
      newItem.namaSubKategori,
      `Menambahkan sub-kategori temuan baru untuk Kategori: ${newItem.kategori.toUpperCase()}.`
    );
  };

  const handleUpdateSubKategori = (updatedItem: SubKategoriItem) => {
    setSubKategoriList((prev) => prev.map((s) => (s.id === updatedItem.id ? updatedItem : s)));
    addActivityLog(
      'Ubah',
      'SubKategori',
      updatedItem.namaSubKategori,
      `Memperbarui sub-kategori temuan.`
    );
  };

  const handleDeleteSubKategori = (subKatId: string) => {
    const targetSub = subKategoriList.find((s) => s.id === subKatId);
    setSubKategoriList((prev) => prev.filter((s) => s.id !== subKatId));
    addActivityLog(
      'Hapus',
      'SubKategori',
      targetSub ? targetSub.namaSubKategori : subKatId,
      `Menghapus sub-kategori temuan dari master data.`,
      'Pembaruan taksonomi kategori'
    );
  };

  // Departemen Management Handlers
  const handleAddDepartemen = (newItem: DepartemenItem) => {
    setDepartemenList((prev) => [...prev, newItem]);
    addActivityLog(
      'Tambah',
      'Departemen',
      newItem.namaDepartemen,
      `Menambahkan master departemen/divisi baru [Kode: ${newItem.kodeDepartemen || '-'}].`
    );
  };

  const handleUpdateDepartemen = (updatedItem: DepartemenItem) => {
    setDepartemenList((prev) => prev.map((d) => (d.id === updatedItem.id ? updatedItem : d)));
    addActivityLog(
      'Ubah',
      'Departemen',
      updatedItem.namaDepartemen,
      `Memperbarui data master departemen.`
    );
  };

  const handleDeleteDepartemen = (deptId: string) => {
    const targetDept = departemenList.find((d) => d.id === deptId);
    setDepartemenList((prev) => prev.filter((d) => d.id !== deptId));
    addActivityLog(
      'Hapus',
      'Departemen',
      targetDept ? targetDept.namaDepartemen : deptId,
      `Menghapus data departemen dari master data.`,
      'Restrukturisasi atau penghapusan unit kerja'
    );
  };

  // Lokasi Management Handlers
  const handleAddLokasi = (newItem: LokasiItem) => {
    setLokasiList((prev) => [...prev, newItem]);
    addActivityLog(
      'Tambah',
      'Lokasi',
      newItem.namaLokasi,
      `Menambahkan master lokasi/area baru tempat kejadian [Kode: ${newItem.kodeLokasi || '-'}].`
    );
  };

  const handleUpdateLokasi = (updatedItem: LokasiItem) => {
    setLokasiList((prev) => prev.map((l) => (l.id === updatedItem.id ? updatedItem : l)));
    addActivityLog(
      'Ubah',
      'Lokasi',
      updatedItem.namaLokasi,
      `Memperbarui data master lokasi/area tempat kejadian.`
    );
  };

  const handleDeleteLokasi = (lokasiId: string) => {
    const targetLok = lokasiList.find((l) => l.id === lokasiId);
    setLokasiList((prev) => prev.filter((l) => l.id !== lokasiId));
    addActivityLog(
      'Hapus',
      'Lokasi',
      targetLok ? targetLok.namaLokasi : lokasiId,
      `Menghapus data lokasi/area tempat kejadian dari master data.`,
      'Pembaruan denah atau pemindahan area'
    );
  };

  // Open Master Data with specific Tab
  const handleOpenMasterDataTab = (tab: 'users' | 'departemen' | 'lokasi' | 'shifts' | 'subKategori') => {
    setUserManagementTab(tab);
    setIsUserManagementOpen(true);
  };

  // Handlers for Findings Creation, Clarification, and Supervisor Response
  const handleCreateTemuan = (newTemuan: TemuanHarian) => {
    setTemuanList((prev) => [newTemuan, ...prev]);
    addActivityLog(
      'Tambah',
      'Temuan',
      newTemuan.kodeTemuan,
      `Membuat catatan temuan baru: "${newTemuan.judul}" untuk Karyawan: ${newTemuan.namaKaryawan} (${newTemuan.departemen}).`
    );
    showToast(`Temuan ${newTemuan.kodeTemuan} berhasil dicatat.`, 'success');
  };

  const handleKlarifikasiSubmit = (temuanId: string, klarifikasi: KlarifikasiStaf) => {
    setTemuanList((prev) =>
      prev.map((t) => {
        if (t.id === temuanId) {
          const nowIso = new Date().toISOString();
          const isFollowUp =
            !!t.klarifikasiStaf ||
            t.status === 'ditanggapi_supervisi' ||
            t.tanggapanSupervisi?.keputusan === 'ditolak_butuh_revisi';

          const updatedRiwayat = [
            ...t.riwayatAktivitas,
            {
              id: `act-${Date.now()}`,
              waktu: `${klarifikasi.tanggalKlarifikasi} ${klarifikasi.waktuKlarifikasi}`,
              aktor: klarifikasi.namaStaf,
              peran: 'Staf' as const,
              aksi: isFollowUp
                ? 'Mengajukan Klarifikasi Lanjutan / Revisi'
                : 'Mengajukan Klarifikasi & Penjelasan',
              catatan: `Penjelasan dikirim ke supervisi. Kronologi: "${klarifikasi.kronologi.slice(0, 60)}..."`,
            },
          ];

          addActivityLog(
            'Klarifikasi',
            'Temuan',
            t.kodeTemuan,
            `Staf (${klarifikasi.namaStaf}) mengirimkan penjelasan klarifikasi. Kronologi: "${klarifikasi.kronologi.slice(0, 70)}..."`
          );

          return {
            ...t,
            klarifikasiStaf: klarifikasi,
            status: 'klarifikasi_diajukan' as StatusTemuan,
            riwayatAktivitas: updatedRiwayat,
            updatedAt: nowIso,
          };
        }
        return t;
      })
    );
    showToast('Klarifikasi Anda berhasil dikirim ke Supervisi.', 'success');
  };

  const handleTanggapanSubmit = (temuanId: string, tanggapan: TanggapanSupervisi) => {
    setTemuanList((prev) =>
      prev.map((t) => {
        if (t.id === temuanId) {
          const nowIso = new Date().toISOString();
          const isDone =
            tanggapan.keputusan === 'diterima' ||
            tanggapan.keputusan === 'apresiasi_diberikan' ||
            tanggapan.keputusan === 'diterima_dengan_catatan';

          const newStatus: StatusTemuan = isDone
            ? 'selesai'
            : tanggapan.keputusan === 'ditolak_butuh_revisi'
            ? 'perlu_klarifikasi'
            : 'ditanggapi_supervisi';

          const updatedRiwayat = [
            ...t.riwayatAktivitas,
            {
              id: `act-${Date.now()}`,
              waktu: `${tanggapan.tanggalTanggapan} ${tanggapan.waktuTanggapan}`,
              aktor: tanggapan.namaSupervisi,
              peran: 'Supervisi' as const,
              aksi: 'Memberikan Evaluasi & Keputusan Official',
              catatan: `Keputusan: ${tanggapan.keputusan}. Catatan: ${tanggapan.catatanTanggapan}`,
            },
          ];

          addActivityLog(
            'Tanggapan',
            'Temuan',
            t.kodeTemuan,
            `Supervisi (${tanggapan.namaSupervisi}) memberikan tanggapan evaluasi. Keputusan: [${tanggapan.keputusan}].`
          );

          return {
            ...t,
            tanggapanSupervisi: tanggapan,
            status: newStatus,
            riwayatAktivitas: updatedRiwayat,
            updatedAt: nowIso,
          };
        }
        return t;
      })
    );
    showToast('Tanggapan dan keputusan supervisi berhasil tersimpan.', 'success');
  };

  // Deletion Handlers with Reason Requirement
  const handleDeleteTemuan = (temuan: TemuanHarian) => {
    setDeleteConfirmTemuan(temuan);
    setDeleteReason('');
    setDeleteReasonError(false);
  };

  const confirmDeleteTemuan = () => {
    if (!deleteConfirmTemuan) return;
    if (!deleteReason.trim()) {
      setDeleteReasonError(true);
      return;
    }

    const idToDelete = deleteConfirmTemuan.id;
    const kodeToDelete = deleteConfirmTemuan.kodeTemuan;
    const judulToDelete = deleteConfirmTemuan.judul;
    const karyawan = deleteConfirmTemuan.namaKaryawan;

    setTemuanList((prev) => prev.filter((t) => t.id !== idToDelete));

    addActivityLog(
      'Hapus',
      'Temuan',
      kodeToDelete,
      `Menghapus catatan temuan "${judulToDelete}" (Karyawan Terkait: ${karyawan}).`,
      deleteReason
    );

    if (selectedTemuan?.id === idToDelete) {
      setSelectedTemuan(null);
      setIsDetailModalOpen(false);
    }
    setDeleteConfirmTemuan(null);
    setDeleteReason('');
    setDeleteReasonError(false);
    showToast(`Catatan temuan ${kodeToDelete} berhasil dihapus.`, 'info');
  };

  const handleResetData = () => {
    if (confirm('Apakah Anda yakin ingin mereset seluruh data kembali ke contoh data awal?')) {
      setTemuanList(SAMPLE_TEMUAN_HARIAN);
      setUsers(INITIAL_USERS);
      setShiftList(INITIAL_SHIFTS);
      setSubKategoriList(INITIAL_SUB_KATEGORI);
      setSystemLogs(INITIAL_SYSTEM_LOGS);
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      localStorage.removeItem(LOCAL_USERS_KEY);
      localStorage.removeItem(LOCAL_SHIFTS_KEY);
      localStorage.removeItem(LOCAL_SUB_KATEGORI_KEY);
      localStorage.removeItem(LOCAL_LOGS_KEY);

      addActivityLog('Ubah', 'Sistem', 'Reset Sistem', 'Mereset seluruh database kembali ke sample awal.');
      showToast('Data berhasil di-reset ke sample awal.', 'info');
    }
  };

  const handleExportCSV = () => {
    if (temuanList.length === 0) return;
    const headers = [
      'Kode',
      'Tanggal',
      'Shift',
      'Kategori',
      'SubKategori',
      'Area',
      'Departemen',
      'Karyawan',
      'Supervisor',
      'Judul',
      'Status',
      'Pernah Klarifikasi',
      'Keputusan SPV',
    ];

    const rows = temuanList.map((t) => [
      t.kodeTemuan,
      t.tanggal,
      t.shift,
      t.kategori,
      t.subKategori,
      `"${t.lokasiArea}"`,
      `"${t.departemen}"`,
      `"${t.namaKaryawan}"`,
      `"${t.supervisiPembuat}"`,
      `"${t.judul.replace(/"/g, '""')}"`,
      t.status,
      t.klarifikasiStaf ? 'Ya' : 'Tidak',
      t.tanggapanSupervisi ? t.tanggapanSupervisi.keputusan : '-',
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Laporan_Temuan_Supervisi_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('File CSV Laporan Temuan berhasil di-download.', 'success');
  };

  const handleTriggerPrint = (temuan: TemuanHarian) => {
    setSelectedTemuan(temuan);
    setIsPrinting(true);
    setTimeout(() => {
      window.print();
      setIsPrinting(false);
    }, 300);
  };

  // Filter Execution Logic
  const filteredTemuanList = temuanList.filter((t) => {
    // Search text
    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      const matchCode = t.kodeTemuan.toLowerCase().includes(q);
      const matchTitle = t.judul.toLowerCase().includes(q);
      const matchDesc = t.deskripsi.toLowerCase().includes(q);
      const matchPerson = t.namaKaryawan.toLowerCase().includes(q);
      const matchArea = t.lokasiArea.toLowerCase().includes(q);
      const matchDept = t.departemen.toLowerCase().includes(q);
      if (!matchCode && !matchTitle && !matchDesc && !matchPerson && !matchArea && !matchDept) {
        return false;
      }
    }

    // Kategori Filter
    if (filters.kategori !== 'all' && t.kategori !== filters.kategori) {
      return false;
    }

    // Status Filter
    if (filters.status !== 'all' && t.status !== filters.status) {
      return false;
    }

    // Departemen Filter
    if (filters.departemen && t.departemen !== filters.departemen) {
      return false;
    }

    // Only My Findings (If selected)
    if (filters.hanyaMilikSaya && currentUser) {
      const nameMatch = t.namaKaryawan.toLowerCase().includes(currentUser.fullName.toLowerCase()) ||
                        t.supervisiPembuat.toLowerCase().includes(currentUser.fullName.toLowerCase());
      if (!nameMatch) return false;
    }

    return true;
  });

  const totalPendingForStaff = temuanList.filter((t) => t.status === 'perlu_klarifikasi').length;

  // Render Login Screen if user is not authenticated
  if (!currentUser) {
    return <LoginScreen users={users} onLogin={handleLogin} />;
  }

  const currentRole: UserRole = currentUser.role;

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans flex flex-col">
      {/* Printable Area when window.print() is triggered */}
      {isPrinting && selectedTemuan && (
        <div className="fixed inset-0 bg-white z-[9999] overflow-auto p-4">
          <PrintTemplate temuan={selectedTemuan} />
        </div>
      )}

      {/* Main Header Component */}
      <Header
        currentUser={currentUser}
        onLogout={handleLogout}
        onOpenCreateModal={() => setIsCreateModalOpen(true)}
        onOpenUserManagement={() => handleOpenMasterDataTab('users')}
        onOpenActivityLogs={() => setIsActivityLogOpen(true)}
        activeView={activeView}
        onViewChange={setActiveView}
        onResetData={handleResetData}
        onExportCSV={handleExportCSV}
        totalPendingAction={totalPendingForStaff}
      />

      {/* Main Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Toast Notification Alert */}
        {toastMessage && (
          <div
            className={`fixed bottom-6 right-6 z-50 p-4 rounded-xl shadow-2xl border flex items-center gap-3 max-w-md animate-fade-in ${
              toastMessage.type === 'success'
                ? 'bg-emerald-900 text-emerald-100 border-emerald-700'
                : toastMessage.type === 'error'
                ? 'bg-rose-900 text-rose-100 border-rose-700'
                : 'bg-slate-900 text-slate-100 border-slate-700'
            }`}
          >
            {toastMessage.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />}
            {toastMessage.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />}
            {toastMessage.type === 'info' && <Info className="w-5 h-5 text-blue-400 flex-shrink-0" />}
            <span className="text-xs sm:text-sm font-medium flex-1">{toastMessage.text}</span>
            <button onClick={() => setToastMessage(null)} className="p-1 hover:opacity-80">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* View Router: List vs Analytics */}
        {activeView === 'list' ? (
          <>
            {/* Stat Summary Metrics */}
            <StatSummary
              temuanList={temuanList}
              onSelectKategoriFilter={(kat) => setFilters((prev) => ({ ...prev, kategori: kat }))}
              onSelectStatusFilter={(stat) => setFilters((prev) => ({ ...prev, status: stat }))}
              activeKategori={filters.kategori}
              activeStatus={filters.status}
            />

            {/* Filter Bar */}
            <FilterBar
              filters={filters}
              onFilterChange={(newF) => setFilters((prev) => ({ ...prev, ...newF }))}
              onResetFilters={() =>
                setFilters({
                  search: '',
                  kategori: 'all',
                  status: 'all',
                  departemen: '',
                  tanggalAwal: '',
                  tanggalAkhir: '',
                  hanyaMilikSaya: false,
                })
              }
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              totalFilteredCount={filteredTemuanList.length}
              departemenList={departemenList}
            />

            {/* Content Display: Grid Cards vs Table */}
            {filteredTemuanList.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-12 border border-slate-200 dark:border-slate-800 text-center space-y-3 shadow-sm">
                <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto text-slate-400">
                  <Info className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
                  Tidak Ada Catatan Temuan Ditemukan
                </h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Cobalah untuk mengubah filter pencarian atau menambahkan temuan harian supervisi baru.
                </p>
                {currentRole === 'supervisi' && (
                  <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg text-xs shadow-md hover:bg-blue-500 transition-colors"
                  >
                    + Catat Temuan Baru
                  </button>
                )}
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {filteredTemuanList.map((temuan) => (
                  <TemuanCard
                    key={temuan.id}
                    temuan={temuan}
                    currentRole={currentRole}
                    onOpenDetail={(item) => {
                      setSelectedTemuan(item);
                      setIsDetailModalOpen(true);
                    }}
                    onOpenKlarifikasiModal={(item) => {
                      setSelectedTemuan(item);
                      setIsKlarifikasiModalOpen(true);
                    }}
                    onOpenTanggapanModal={(item) => {
                      setSelectedTemuan(item);
                      setIsTanggapanModalOpen(true);
                    }}
                    onDeleteTemuan={handleDeleteTemuan}
                  />
                ))}
              </div>
            ) : (
              <TemuanTable
                temuanList={filteredTemuanList}
                currentRole={currentRole}
                onOpenDetail={(item) => {
                  setSelectedTemuan(item);
                  setIsDetailModalOpen(true);
                }}
                onOpenKlarifikasiModal={(item) => {
                  setSelectedTemuan(item);
                  setIsKlarifikasiModalOpen(true);
                }}
                onOpenTanggapanModal={(item) => {
                  setSelectedTemuan(item);
                  setIsTanggapanModalOpen(true);
                }}
                onDeleteTemuan={handleDeleteTemuan}
              />
            )}
          </>
        ) : (
          <AnalyticsView temuanList={temuanList} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-4 mt-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-slate-500 dark:text-slate-400">
          Sistem Pencatatan Temuan Harian Supervisi & Clarification System © {new Date().getFullYear()} • Terintegrasi dengan Audit Log Aktivitas
        </div>
      </footer>

      {/* Modal Dialogs */}
      <FormTemuanModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateTemuan}
        users={users}
        departemenList={departemenList}
        lokasiList={lokasiList}
        shiftList={shiftList}
        subKategoriList={subKategoriList}
        currentUser={currentUser}
        onOpenMasterData={(tab) => {
          setIsCreateModalOpen(false);
          handleOpenMasterDataTab(tab);
        }}
      />

      <FormKlarifikasiModal
        isOpen={isKlarifikasiModalOpen}
        temuan={selectedTemuan}
        onClose={() => {
          setIsKlarifikasiModalOpen(false);
          setSelectedTemuan(null);
        }}
        onSubmit={handleKlarifikasiSubmit}
      />

      <FormTanggapanModal
        isOpen={isTanggapanModalOpen}
        temuan={selectedTemuan}
        onClose={() => {
          setIsTanggapanModalOpen(false);
          setSelectedTemuan(null);
        }}
        onSubmit={handleTanggapanSubmit}
      />

      <DetailTemuanModal
        isOpen={isDetailModalOpen}
        temuan={selectedTemuan}
        currentRole={currentRole}
        onClose={() => {
          setIsDetailModalOpen(false);
          setSelectedTemuan(null);
        }}
        onOpenKlarifikasi={(item) => {
          setSelectedTemuan(item);
          setIsKlarifikasiModalOpen(true);
        }}
        onOpenTanggapan={(item) => {
          setSelectedTemuan(item);
          setIsTanggapanModalOpen(true);
        }}
        onPrint={handleTriggerPrint}
        onDeleteTemuan={handleDeleteTemuan}
      />

      {/* Activity & Audit Log Modal */}
      <ActivityLogModal
        isOpen={isActivityLogOpen}
        onClose={() => setIsActivityLogOpen(false)}
        logs={systemLogs}
        onClearLogs={currentRole === 'supervisi' ? () => setSystemLogs([]) : undefined}
      />

      {/* Enhanced Confirmation Modal for Deleting Temuan with Reason Input */}
      {deleteConfirmTemuan && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-rose-600 dark:text-rose-400 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="p-3 bg-rose-100 dark:bg-rose-950/60 rounded-xl">
                <AlertCircle className="w-6 h-6 text-rose-600 dark:text-rose-400" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Konfirmasi Hapus Catatan Temuan
                </h3>
                <p className="text-xs text-slate-500 font-mono">
                  Kode: {deleteConfirmTemuan.kodeTemuan}
                </p>
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 space-y-1">
              <p className="font-semibold text-slate-900 dark:text-slate-100">
                "{deleteConfirmTemuan.judul}"
              </p>
              <p className="text-[11px] text-slate-500">
                Karyawan: {deleteConfirmTemuan.namaKaryawan} • Dept: {deleteConfirmTemuan.departemen}
              </p>
            </div>

            {/* Reason Input Area */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                <span>Alasan Penghapusan Catatan</span>
                <span className="text-rose-500">*</span>
              </label>

              {/* Quick Preset Buttons */}
              <div className="flex flex-wrap gap-1.5 pb-1">
                {[
                  'Kesalahan input data / duplikat',
                  'Dibatalkan oleh Supervisi / K3',
                  'Data uji coba / testing',
                  'Informasi tidak valid / tidak terbukti',
                ].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setDeleteReason(preset);
                      setDeleteReasonError(false);
                    }}
                    className={`text-[11px] px-2.5 py-1 rounded-lg border transition-colors ${
                      deleteReason === preset
                        ? 'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/80 dark:text-rose-200 dark:border-rose-800 font-semibold'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    + {preset}
                  </button>
                ))}
              </div>

              <textarea
                rows={3}
                placeholder="Tuliskan alasan mengapa catatan temuan ini dihapus dari sistem..."
                value={deleteReason}
                onChange={(e) => {
                  setDeleteReason(e.target.value);
                  if (e.target.value.trim()) setDeleteReasonError(false);
                }}
                className={`w-full p-3 text-xs bg-slate-50 dark:bg-slate-800 border rounded-xl focus:outline-none focus:ring-2 ${
                  deleteReasonError
                    ? 'border-rose-500 ring-rose-300 dark:ring-rose-900'
                    : 'border-slate-300 dark:border-slate-700 focus:ring-rose-500'
                }`}
              />
              {deleteReasonError && (
                <p className="text-[11px] text-rose-500 font-semibold flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  Alasan penghapusan wajib diisi sebelum menghapus data.
                </p>
              )}
            </div>

            <p className="text-[11px] text-slate-400 italic">
              * Alasan ini akan dicatat secara permanen di Log Aktivitas & Riwayat Audit System.
            </p>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setDeleteConfirmTemuan(null);
                  setDeleteReason('');
                  setDeleteReasonError(false);
                }}
                className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-xs rounded-xl transition-colors"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={confirmDeleteTemuan}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 active:scale-95 text-white font-bold text-xs rounded-xl shadow-md hover:shadow-lg transition-all"
              >
                Ya, Hapus Data
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Master Data & User Management Modal for Supervisi */}
      {currentRole === 'supervisi' && (
        <UserManagementModal
          isOpen={isUserManagementOpen}
          onClose={() => setIsUserManagementOpen(false)}
          users={users}
          currentUser={currentUser}
          onAddUser={handleAddUser}
          onUpdateUser={handleUpdateUser}
          onDeleteUser={handleDeleteUser}
          departemenList={departemenList}
          onAddDepartemen={handleAddDepartemen}
          onUpdateDepartemen={handleUpdateDepartemen}
          onDeleteDepartemen={handleDeleteDepartemen}
          lokasiList={lokasiList}
          onAddLokasi={handleAddLokasi}
          onUpdateLokasi={handleUpdateLokasi}
          onDeleteLokasi={handleDeleteLokasi}
          shiftList={shiftList}
          onAddShift={handleAddShift}
          onUpdateShift={handleUpdateShift}
          onDeleteShift={handleDeleteShift}
          subKategoriList={subKategoriList}
          onAddSubKategori={handleAddSubKategori}
          onUpdateSubKategori={handleUpdateSubKategori}
          onDeleteSubKategori={handleDeleteSubKategori}
          showToast={showToast}
          initialTab={userManagementTab}
        />
      )}
    </div>
  );
}
