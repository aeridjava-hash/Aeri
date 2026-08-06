import React, { useState, useEffect } from 'react';
import { User, UserRole, ShiftItem, SubKategoriItem, DepartemenItem, LokasiItem, KategoriTemuan } from '../types';
import {
  X,
  Users,
  UserPlus,
  Pencil,
  Trash2,
  Search,
  ShieldAlert,
  UserCheck,
  AlertTriangle,
  Lock,
  User as UserIcon,
  Clock,
  Tags,
  Plus,
  Check,
  Sliders,
  Building2,
  MapPin,
} from 'lucide-react';

interface UserManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  users: User[];
  currentUser: User;
  onAddUser: (newUser: User) => void;
  onUpdateUser: (updatedUser: User) => void;
  onDeleteUser: (userId: string) => void;
  departemenList: DepartemenItem[];
  onAddDepartemen: (newItem: DepartemenItem) => void;
  onUpdateDepartemen: (updatedItem: DepartemenItem) => void;
  onDeleteDepartemen: (deptId: string) => void;
  lokasiList: LokasiItem[];
  onAddLokasi: (newItem: LokasiItem) => void;
  onUpdateLokasi: (updatedItem: LokasiItem) => void;
  onDeleteLokasi: (lokasiId: string) => void;
  shiftList: ShiftItem[];
  onAddShift: (newShift: ShiftItem) => void;
  onUpdateShift: (updatedShift: ShiftItem) => void;
  onDeleteShift: (shiftId: string) => void;
  subKategoriList: SubKategoriItem[];
  onAddSubKategori: (newItem: SubKategoriItem) => void;
  onUpdateSubKategori: (updatedItem: SubKategoriItem) => void;
  onDeleteSubKategori: (subKatId: string) => void;
  showToast: (text: string, type?: 'success' | 'info' | 'error') => void;
  initialTab?: 'users' | 'departemen' | 'lokasi' | 'shifts' | 'subKategori';
}

export const UserManagementModal: React.FC<UserManagementModalProps> = ({
  isOpen,
  onClose,
  users,
  currentUser,
  onAddUser,
  onUpdateUser,
  onDeleteUser,
  departemenList,
  onAddDepartemen,
  onUpdateDepartemen,
  onDeleteDepartemen,
  lokasiList,
  onAddLokasi,
  onUpdateLokasi,
  onDeleteLokasi,
  shiftList,
  onAddShift,
  onUpdateShift,
  onDeleteShift,
  subKategoriList,
  onAddSubKategori,
  onUpdateSubKategori,
  onDeleteSubKategori,
  showToast,
  initialTab = 'users',
}) => {
  const [activeTab, setActiveTab] = useState<'users' | 'departemen' | 'lokasi' | 'shifts' | 'subKategori'>(initialTab);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  // Search & Filters for Users
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all');

  // User Form & Delete Sub-state
  const [isUserFormOpen, setIsUserFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [userFormData, setUserFormData] = useState({
    username: '',
    password: '',
    fullName: '',
    role: 'staf' as UserRole,
    departemen: 'Operasional Produksi',
    jabatan: '',
    email: '',
  });
  const [deletingUser, setDeletingUser] = useState<User | null>(null);

  // Departemen Form Sub-state
  const [isDeptFormOpen, setIsDeptFormOpen] = useState(false);
  const [editingDept, setEditingDept] = useState<DepartemenItem | null>(null);
  const [deptFormData, setDeptFormData] = useState({
    namaDepartemen: '',
    kodeDepartemen: '',
    keterangan: '',
  });
  const [deletingDept, setDeletingDept] = useState<DepartemenItem | null>(null);

  // Lokasi Form Sub-state
  const [isLokasiFormOpen, setIsLokasiFormOpen] = useState(false);
  const [editingLokasi, setEditingLokasi] = useState<LokasiItem | null>(null);
  const [lokasiFormData, setLokasiFormData] = useState({
    namaLokasi: '',
    kodeLokasi: '',
    keterangan: '',
  });
  const [deletingLokasi, setDeletingLokasi] = useState<LokasiItem | null>(null);

  // Shift Form Sub-state
  const [isShiftFormOpen, setIsShiftFormOpen] = useState(false);
  const [editingShift, setEditingShift] = useState<ShiftItem | null>(null);
  const [shiftFormData, setShiftFormData] = useState({
    namaShift: '',
    kodeShift: '',
  });
  const [deletingShift, setDeletingShift] = useState<ShiftItem | null>(null);

  // Sub-Kategori Form Sub-state
  const [selectedKatFilter, setSelectedKatFilter] = useState<'all' | KategoriTemuan>('all');
  const [isSubKatFormOpen, setIsSubKatFormOpen] = useState(false);
  const [editingSubKat, setEditingSubKat] = useState<SubKategoriItem | null>(null);
  const [subKatFormData, setSubKatFormData] = useState({
    kategori: 'kesalahan' as KategoriTemuan,
    namaSubKategori: '',
  });
  const [deletingSubKat, setDeletingSubKat] = useState<SubKategoriItem | null>(null);

  if (!isOpen) return null;

  // ---------------- USER HANDLERS ----------------
  const filteredUsers = users.filter((u) => {
    if (roleFilter !== 'all' && u.role !== roleFilter) return false;
    if (userSearchQuery.trim()) {
      const q = userSearchQuery.toLowerCase();
      const matchName = u.fullName.toLowerCase().includes(q);
      const matchUser = u.username.toLowerCase().includes(q);
      const matchDept = u.departemen.toLowerCase().includes(q);
      const matchJabatan = u.jabatan.toLowerCase().includes(q);
      return matchName || matchUser || matchDept || matchJabatan;
    }
    return true;
  });

  const handleOpenAddUser = () => {
    setEditingUser(null);
    setUserFormData({
      username: '',
      password: 'user123',
      fullName: '',
      role: 'staf',
      departemen: 'Operasional Produksi',
      jabatan: 'Staff Operasional',
      email: '',
    });
    setIsUserFormOpen(true);
  };

  const handleOpenEditUser = (user: User) => {
    setEditingUser(user);
    setUserFormData({
      username: user.username,
      password: user.password || 'super123',
      fullName: user.fullName,
      role: user.role,
      departemen: user.departemen,
      jabatan: user.jabatan,
      email: user.email || '',
    });
    setIsUserFormOpen(true);
  };

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();

    if (!userFormData.username.trim() || !userFormData.fullName.trim() || !userFormData.password.trim()) {
      showToast('Username, Password, dan Nama Lengkap wajib diisi.', 'error');
      return;
    }

    const usernameTaken = users.some(
      (u) => u.username.toLowerCase() === userFormData.username.trim().toLowerCase() && u.id !== editingUser?.id
    );

    if (usernameTaken) {
      showToast('Username sudah digunakan pengguna lain. Gunakan username lain.', 'error');
      return;
    }

    if (editingUser) {
      const updated: User = {
        ...editingUser,
        username: userFormData.username.trim(),
        password: userFormData.password.trim(),
        fullName: userFormData.fullName.trim(),
        role: userFormData.role,
        departemen: userFormData.departemen.trim(),
        jabatan: userFormData.jabatan.trim(),
        email: userFormData.email.trim(),
      };
      onUpdateUser(updated);
      showToast(`Pengguna ${updated.fullName} berhasil diperbarui.`, 'success');
    } else {
      const newUser: User = {
        id: `usr-${Date.now()}`,
        username: userFormData.username.trim(),
        password: userFormData.password.trim(),
        fullName: userFormData.fullName.trim(),
        role: userFormData.role,
        departemen: userFormData.departemen.trim(),
        jabatan: userFormData.jabatan.trim(),
        email: userFormData.email.trim(),
        createdAt: new Date().toISOString(),
      };
      onAddUser(newUser);
      showToast(`Pengguna baru ${newUser.fullName} berhasil ditambahkan.`, 'success');
    }

    setIsUserFormOpen(false);
  };

  const handleConfirmDeleteUser = () => {
    if (!deletingUser) return;
    if (deletingUser.id === currentUser.id) {
      showToast('Anda tidak dapat menghapus akun Anda sendiri yang sedang aktif.', 'error');
      setDeletingUser(null);
      return;
    }

    onDeleteUser(deletingUser.id);
    showToast(`Pengguna ${deletingUser.fullName} berhasil dihapus.`, 'success');
    setDeletingUser(null);
  };

  // ---------------- DEPARTEMEN HANDLERS ----------------
  const handleOpenAddDept = () => {
    setEditingDept(null);
    setDeptFormData({ namaDepartemen: '', kodeDepartemen: '', keterangan: '' });
    setIsDeptFormOpen(true);
  };

  const handleOpenEditDept = (dept: DepartemenItem) => {
    setEditingDept(dept);
    setDeptFormData({
      namaDepartemen: dept.namaDepartemen,
      kodeDepartemen: dept.kodeDepartemen || '',
      keterangan: dept.keterangan || '',
    });
    setIsDeptFormOpen(true);
  };

  const handleSaveDept = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deptFormData.namaDepartemen.trim()) {
      showToast('Nama Departemen wajib diisi.', 'error');
      return;
    }

    const isDuplicate = departemenList.some(
      (d) => d.namaDepartemen.toLowerCase() === deptFormData.namaDepartemen.trim().toLowerCase() && d.id !== editingDept?.id
    );
    if (isDuplicate) {
      showToast('Nama departemen sudah ada dalam daftar.', 'error');
      return;
    }

    if (editingDept) {
      const updated: DepartemenItem = {
        ...editingDept,
        namaDepartemen: deptFormData.namaDepartemen.trim(),
        kodeDepartemen: deptFormData.kodeDepartemen.trim() || undefined,
        keterangan: deptFormData.keterangan.trim() || undefined,
      };
      onUpdateDepartemen(updated);
      showToast(`Departemen "${updated.namaDepartemen}" berhasil diperbarui.`, 'success');
    } else {
      const newDept: DepartemenItem = {
        id: `dept-${Date.now()}`,
        namaDepartemen: deptFormData.namaDepartemen.trim(),
        kodeDepartemen: deptFormData.kodeDepartemen.trim() || undefined,
        keterangan: deptFormData.keterangan.trim() || undefined,
      };
      onAddDepartemen(newDept);
      showToast(`Departemen baru "${newDept.namaDepartemen}" berhasil ditambahkan.`, 'success');
    }

    setIsDeptFormOpen(false);
  };

  const handleConfirmDeleteDept = () => {
    if (!deletingDept) return;
    onDeleteDepartemen(deletingDept.id);
    showToast(`Departemen "${deletingDept.namaDepartemen}" berhasil dihapus.`, 'success');
    setDeletingDept(null);
  };

  // ---------------- LOKASI HANDLERS ----------------
  const handleOpenAddLokasi = () => {
    setEditingLokasi(null);
    setLokasiFormData({ namaLokasi: '', kodeLokasi: '', keterangan: '' });
    setIsLokasiFormOpen(true);
  };

  const handleOpenEditLokasi = (lok: LokasiItem) => {
    setEditingLokasi(lok);
    setLokasiFormData({
      namaLokasi: lok.namaLokasi,
      kodeLokasi: lok.kodeLokasi || '',
      keterangan: lok.keterangan || '',
    });
    setIsLokasiFormOpen(true);
  };

  const handleSaveLokasi = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lokasiFormData.namaLokasi.trim()) {
      showToast('Nama Lokasi / Area wajib diisi.', 'error');
      return;
    }

    const isDuplicate = lokasiList.some(
      (l) => l.namaLokasi.toLowerCase() === lokasiFormData.namaLokasi.trim().toLowerCase() && l.id !== editingLokasi?.id
    );
    if (isDuplicate) {
      showToast('Nama lokasi sudah ada dalam daftar.', 'error');
      return;
    }

    if (editingLokasi) {
      const updated: LokasiItem = {
        ...editingLokasi,
        namaLokasi: lokasiFormData.namaLokasi.trim(),
        kodeLokasi: lokasiFormData.kodeLokasi.trim() || undefined,
        keterangan: lokasiFormData.keterangan.trim() || undefined,
      };
      onUpdateLokasi(updated);
      showToast(`Lokasi "${updated.namaLokasi}" berhasil diperbarui.`, 'success');
    } else {
      const newLokasi: LokasiItem = {
        id: `lok-${Date.now()}`,
        namaLokasi: lokasiFormData.namaLokasi.trim(),
        kodeLokasi: lokasiFormData.kodeLokasi.trim() || undefined,
        keterangan: lokasiFormData.keterangan.trim() || undefined,
      };
      onAddLokasi(newLokasi);
      showToast(`Lokasi baru "${newLokasi.namaLokasi}" berhasil ditambahkan.`, 'success');
    }

    setIsLokasiFormOpen(false);
  };

  const handleConfirmDeleteLokasi = () => {
    if (!deletingLokasi) return;
    onDeleteLokasi(deletingLokasi.id);
    showToast(`Lokasi "${deletingLokasi.namaLokasi}" berhasil dihapus.`, 'success');
    setDeletingLokasi(null);
  };

  // ---------------- SHIFT HANDLERS ----------------
  const handleOpenAddShift = () => {
    setEditingShift(null);
    setShiftFormData({ namaShift: '', kodeShift: '' });
    setIsShiftFormOpen(true);
  };

  const handleOpenEditShift = (shf: ShiftItem) => {
    setEditingShift(shf);
    setShiftFormData({ namaShift: shf.namaShift, kodeShift: shf.kodeShift || '' });
    setIsShiftFormOpen(true);
  };

  const handleSaveShift = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shiftFormData.namaShift.trim()) {
      showToast('Nama Shift wajib diisi.', 'error');
      return;
    }

    if (editingShift) {
      const updated: ShiftItem = {
        ...editingShift,
        namaShift: shiftFormData.namaShift.trim(),
        kodeShift: shiftFormData.kodeShift.trim() || undefined,
      };
      onUpdateShift(updated);
      showToast(`Shift "${updated.namaShift}" berhasil diperbarui.`, 'success');
    } else {
      const newShf: ShiftItem = {
        id: `shf-${Date.now()}`,
        namaShift: shiftFormData.namaShift.trim(),
        kodeShift: shiftFormData.kodeShift.trim() || `S${shiftList.length + 1}`,
      };
      onAddShift(newShf);
      showToast(`Shift baru "${newShf.namaShift}" berhasil ditambahkan.`, 'success');
    }

    setIsShiftFormOpen(false);
  };

  const handleConfirmDeleteShift = () => {
    if (!deletingShift) return;
    onDeleteShift(deletingShift.id);
    showToast(`Shift "${deletingShift.namaShift}" berhasil dihapus.`, 'success');
    setDeletingShift(null);
  };

  // ---------------- SUB KATEGORI HANDLERS ----------------
  const filteredSubKategori = subKategoriList.filter((sk) => {
    if (selectedKatFilter !== 'all' && sk.kategori !== selectedKatFilter) return false;
    return true;
  });

  const handleOpenAddSubKat = () => {
    setEditingSubKat(null);
    setSubKatFormData({
      kategori: selectedKatFilter !== 'all' ? selectedKatFilter : 'kesalahan',
      namaSubKategori: '',
    });
    setIsSubKatFormOpen(true);
  };

  const handleOpenEditSubKat = (sk: SubKategoriItem) => {
    setEditingSubKat(sk);
    setSubKatFormData({
      kategori: sk.kategori,
      namaSubKategori: sk.namaSubKategori,
    });
    setIsSubKatFormOpen(true);
  };

  const handleSaveSubKat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subKatFormData.namaSubKategori.trim()) {
      showToast('Nama Sub-Kategori wajib diisi.', 'error');
      return;
    }

    if (editingSubKat) {
      const updated: SubKategoriItem = {
        ...editingSubKat,
        kategori: subKatFormData.kategori,
        namaSubKategori: subKatFormData.namaSubKategori.trim(),
      };
      onUpdateSubKategori(updated);
      showToast(`Sub-Kategori "${updated.namaSubKategori}" berhasil diperbarui.`, 'success');
    } else {
      const newSk: SubKategoriItem = {
        id: `sk-${Date.now()}`,
        kategori: subKatFormData.kategori,
        namaSubKategori: subKatFormData.namaSubKategori.trim(),
      };
      onAddSubKategori(newSk);
      showToast(`Sub-Kategori baru "${newSk.namaSubKategori}" berhasil ditambahkan.`, 'success');
    }

    setIsSubKatFormOpen(false);
  };

  const handleConfirmDeleteSubKat = () => {
    if (!deletingSubKat) return;
    onDeleteSubKategori(deletingSubKat.id);
    showToast(`Sub-Kategori "${deletingSubKat.namaSubKategori}" berhasil dihapus.`, 'success');
    setDeletingSubKat(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-slate-100">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-800/80 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 rounded-xl">
              <Sliders className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                Pusat Pengelolaan Master Data & Pengguna
              </h2>
              <p className="text-xs text-slate-400">
                Kelola Pengguna/Karyawan, Shift Kerja, dan Sub-Kategori Temuan Supervisi
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/60 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Tabs Navigation */}
        <div className="px-6 pt-3 bg-slate-900/90 border-b border-slate-800 flex items-center gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('users')}
            className={`flex items-center gap-2 px-4 py-2.5 font-bold text-xs rounded-t-xl border-b-2 transition-all ${
              activeTab === 'users'
                ? 'border-indigo-500 text-indigo-400 bg-slate-800/80'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Karyawan & Pengguna ({users.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('departemen')}
            className={`flex items-center gap-2 px-4 py-2.5 font-bold text-xs rounded-t-xl border-b-2 transition-all ${
              activeTab === 'departemen'
                ? 'border-indigo-500 text-indigo-400 bg-slate-800/80'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>Master Departemen ({departemenList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('lokasi')}
            className={`flex items-center gap-2 px-4 py-2.5 font-bold text-xs rounded-t-xl border-b-2 transition-all ${
              activeTab === 'lokasi'
                ? 'border-indigo-500 text-indigo-400 bg-slate-800/80'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>Master Lokasi ({lokasiList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('shifts')}
            className={`flex items-center gap-2 px-4 py-2.5 font-bold text-xs rounded-t-xl border-b-2 transition-all ${
              activeTab === 'shifts'
                ? 'border-indigo-500 text-indigo-400 bg-slate-800/80'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Shift Kerja ({shiftList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('subKategori')}
            className={`flex items-center gap-2 px-4 py-2.5 font-bold text-xs rounded-t-xl border-b-2 transition-all ${
              activeTab === 'subKategori'
                ? 'border-indigo-500 text-indigo-400 bg-slate-800/80'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
            }`}
          >
            <Tags className="w-4 h-4" />
            <span>Sub-Kategori Temuan ({subKategoriList.length})</span>
          </button>
        </div>

        {/* TAB 1: USERS / KARYAWAN */}
        {activeTab === 'users' && (
          <>
            <div className="p-4 bg-slate-900 border-b border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2 w-full sm:w-auto flex-1">
                <div className="relative flex-1 max-w-sm">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={userSearchQuery}
                    onChange={(e) => setUserSearchQuery(e.target.value)}
                    placeholder="Cari nama, username, dept..."
                    className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value as any)}
                  className="py-2 px-3 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">Semua Peran ({users.length})</option>
                  <option value="supervisi">Supervisi ({users.filter((u) => u.role === 'supervisi').length})</option>
                  <option value="staf">Staf ({users.filter((u) => u.role === 'staf').length})</option>
                </select>
              </div>

              <button
                onClick={handleOpenAddUser}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs rounded-xl shadow-md transition-all active:scale-95"
              >
                <UserPlus className="w-4 h-4" />
                <span>+ Tambah Pengguna Baru</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {filteredUsers.length === 0 ? (
                <div className="text-center py-12 bg-slate-800/40 rounded-2xl border border-slate-800">
                  <Users className="w-10 h-10 text-slate-500 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-slate-300">Pengguna Tidak Ditemukan</p>
                  <p className="text-xs text-slate-500">Tidak ada pengguna yang cocok dengan kriteria pencarian.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredUsers.map((u) => {
                    const isSelf = u.id === currentUser.id;
                    return (
                      <div
                        key={u.id}
                        className={`bg-slate-800/80 border rounded-2xl p-4 flex flex-col justify-between space-y-3 transition-all ${
                          isSelf ? 'border-indigo-500/60 ring-1 ring-indigo-500/20' : 'border-slate-700/70 hover:border-slate-600'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${
                                u.role === 'supervisi'
                                  ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30'
                                  : 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/30'
                              }`}
                            >
                              {u.fullName.charAt(0)}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="text-sm font-bold text-slate-100">{u.fullName}</h3>
                                {isSelf && (
                                  <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-500/30 text-indigo-200 border border-indigo-500/40 rounded-full">
                                    Anda
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-400 font-mono">@{u.username}</p>
                            </div>
                          </div>

                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                              u.role === 'supervisi'
                                ? 'bg-indigo-950/80 text-indigo-300 border-indigo-800'
                                : 'bg-emerald-950/80 text-emerald-300 border-emerald-800'
                            }`}
                          >
                            {u.role === 'supervisi' ? (
                              <>
                                <ShieldAlert className="w-3 h-3 text-indigo-400" /> Supervisi
                              </>
                            ) : (
                              <>
                                <UserCheck className="w-3 h-3 text-emerald-400" /> Staf
                              </>
                            )}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 py-2 px-3 bg-slate-900/60 rounded-xl text-xs text-slate-300 border border-slate-700/50">
                          <div>
                            <span className="text-[10px] text-slate-500 block">Departemen</span>
                            <span className="font-medium text-slate-200 truncate block">{u.departemen}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-slate-500 block">Jabatan</span>
                            <span className="font-medium text-slate-200 truncate block">{u.jabatan}</span>
                          </div>
                          <div className="col-span-2 pt-1 border-t border-slate-800 flex items-center justify-between text-[11px]">
                            <span className="text-slate-500">Password:</span>
                            <span className="font-mono bg-slate-800 px-2 py-0.5 rounded text-amber-300 border border-slate-700">
                              {u.password || '••••••••'}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-end gap-2 pt-1 border-t border-slate-700/50">
                          <button
                            onClick={() => handleOpenEditUser(u)}
                            className="flex items-center gap-1 px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 hover:text-white rounded-lg text-xs font-medium transition-colors"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>

                          <button
                            onClick={() => setDeletingUser(u)}
                            disabled={isSelf}
                            title={isSelf ? 'Tidak dapat menghapus akun sendiri' : 'Hapus Pengguna'}
                            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                              isSelf
                                ? 'bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-700/40'
                                : 'bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-800/60'
                            }`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Hapus</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}

        {/* TAB 2: MASTER DEPARTEMEN */}
        {activeTab === 'departemen' && (
          <>
            <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-slate-400">Daftar Master Departemen & Divisi Operasional Pabrik</p>
              </div>
              <button
                onClick={handleOpenAddDept}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs rounded-xl shadow-md transition-all active:scale-95"
              >
                <Plus className="w-4 h-4" />
                <span>+ Tambah Departemen Baru</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-3">
              {departemenList.length === 0 ? (
                <div className="text-center py-12 bg-slate-800/40 rounded-2xl border border-slate-800">
                  <Building2 className="w-10 h-10 text-slate-500 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-slate-300">Belum Ada Departemen</p>
                  <p className="text-xs text-slate-500">Klik tombol Tambah Departemen Baru untuk menambahkan unit kerja.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {departemenList.map((dept) => {
                    const userCountInDept = users.filter((u) => u.departemen === dept.namaDepartemen).length;
                    return (
                      <div
                        key={dept.id}
                        className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-3.5 flex items-center justify-between gap-3 hover:border-slate-600 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 rounded-lg font-mono text-xs font-bold">
                            {dept.kodeDepartemen || 'DEPT'}
                          </div>
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-slate-100">{dept.namaDepartemen}</h4>
                            <p className="text-[10px] text-slate-400">
                              {dept.keterangan || 'Tanpa deskripsi'} • <strong className="text-indigo-300">{userCountInDept} Personel</strong>
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleOpenEditDept(dept)}
                            className="p-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-xs"
                            title="Edit Departemen"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setDeletingDept(dept)}
                            className="p-1.5 bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-800/60 rounded-lg text-xs"
                            title="Hapus Departemen"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}

        {/* TAB 3: MASTER LOKASI / AREA */}
        {activeTab === 'lokasi' && (
          <>
            <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-slate-400">Daftar Master Lokasi & Area Spesifik Tempat Kejadian Temuan</p>
              </div>
              <button
                onClick={handleOpenAddLokasi}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs rounded-xl shadow-md transition-all active:scale-95"
              >
                <Plus className="w-4 h-4" />
                <span>+ Tambah Lokasi / Area Baru</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-3">
              {lokasiList.length === 0 ? (
                <div className="text-center py-12 bg-slate-800/40 rounded-2xl border border-slate-800">
                  <MapPin className="w-10 h-10 text-slate-500 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-slate-300">Belum Ada Master Lokasi</p>
                  <p className="text-xs text-slate-500">Klik tombol Tambah Lokasi / Area Baru untuk menambahkan tempat kejadian.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {lokasiList.map((lok) => {
                    return (
                      <div
                        key={lok.id}
                        className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-3.5 flex items-center justify-between gap-3 hover:border-slate-600 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded-lg font-mono text-xs font-bold">
                            {lok.kodeLokasi || 'AREA'}
                          </div>
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-slate-100">{lok.namaLokasi}</h4>
                            <p className="text-[10px] text-slate-400">
                              {lok.keterangan || 'Tanpa deskripsi'}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleOpenEditLokasi(lok)}
                            className="p-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-xs"
                            title="Edit Lokasi"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setDeletingLokasi(lok)}
                            className="p-1.5 bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-800/60 rounded-lg text-xs"
                            title="Hapus Lokasi"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}

        {/* TAB 4: SHIFT KERJA */}
        {activeTab === 'shifts' && (
          <>
            <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-slate-400">Daftar Shift Kerja Operasional Pabrik & Kantor</p>
              </div>
              <button
                onClick={handleOpenAddShift}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs rounded-xl shadow-md transition-all active:scale-95"
              >
                <Plus className="w-4 h-4" />
                <span>+ Tambah Shift Kerja</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-3">
              {shiftList.length === 0 ? (
                <div className="text-center py-12 bg-slate-800/40 rounded-2xl border border-slate-800">
                  <Clock className="w-10 h-10 text-slate-500 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-slate-300">Belum Ada Shift Kerja</p>
                  <p className="text-xs text-slate-500">Klik tombol Tambah Shift Kerja untuk menambahkan opsi baru.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {shiftList.map((shf) => (
                    <div
                      key={shf.id}
                      className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-3.5 flex items-center justify-between gap-3 hover:border-slate-600 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded-lg font-mono text-xs font-bold">
                          {shf.kodeShift || 'SHF'}
                        </div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold text-slate-100">{shf.namaShift}</h4>
                          <p className="text-[10px] text-slate-400">Opsi Terdaftar Database Master</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleOpenEditShift(shf)}
                          className="p-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-xs"
                          title="Edit Shift"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeletingShift(shf)}
                          className="p-1.5 bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-800/60 rounded-lg text-xs"
                          title="Hapus Shift"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* TAB 3: SUB-KATEGORI */}
        {activeTab === 'subKategori' && (
          <>
            <div className="p-4 bg-slate-900 border-b border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <span className="text-xs text-slate-400">Filter Kategori Utama:</span>
                <select
                  value={selectedKatFilter}
                  onChange={(e) => setSelectedKatFilter(e.target.value as any)}
                  className="py-1.5 px-3 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">Semua Kategori Utama ({subKategoriList.length})</option>
                  <option value="kesalahan">⚠️ Kesalahan ({subKategoriList.filter((s) => s.kategori === 'kesalahan').length})</option>
                  <option value="kebaikan">🌟 Kebaikan ({subKategoriList.filter((s) => s.kategori === 'kebaikan').length})</option>
                  <option value="kejadian">⚡ Kejadian ({subKategoriList.filter((s) => s.kategori === 'kejadian').length})</option>
                </select>
              </div>

              <button
                onClick={handleOpenAddSubKat}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs rounded-xl shadow-md transition-all active:scale-95"
              >
                <Plus className="w-4 h-4" />
                <span>+ Tambah Sub-Kategori</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-3">
              {filteredSubKategori.length === 0 ? (
                <div className="text-center py-12 bg-slate-800/40 rounded-2xl border border-slate-800">
                  <Tags className="w-10 h-10 text-slate-500 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-slate-300">Belum Ada Sub-Kategori</p>
                  <p className="text-xs text-slate-500">Klik tombol Tambah Sub-Kategori untuk membuat pilihan baru.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {filteredSubKategori.map((sk) => (
                    <div
                      key={sk.id}
                      className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-3.5 flex items-center justify-between gap-3 hover:border-slate-600 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${
                            sk.kategori === 'kesalahan'
                              ? 'bg-rose-950/80 text-rose-300 border border-rose-800'
                              : sk.kategori === 'kebaikan'
                              ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800'
                              : 'bg-amber-950/80 text-amber-300 border border-amber-800'
                          }`}
                        >
                          {sk.kategori}
                        </span>
                        <h4 className="text-xs sm:text-sm font-semibold text-slate-100">{sk.namaSubKategori}</h4>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleOpenEditSubKat(sk)}
                          className="p-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-xs"
                          title="Edit Sub-Kategori"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeletingSubKat(sk)}
                          className="p-1.5 bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-800/60 rounded-lg text-xs"
                          title="Hapus Sub-Kategori"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* SUB-MODAL FOR USER CREATION / EDIT */}
        {isUserFormOpen && (
          <div className="fixed inset-0 z-60 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg shadow-2xl p-6 space-y-4 animate-scale-in">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-blue-400" />
                  {editingUser ? 'Edit Data Pengguna' : 'Tambah Pengguna Baru'}
                </h3>
                <button
                  onClick={() => setIsUserFormOpen(false)}
                  className="p-1 text-slate-400 hover:text-white rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveUser} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Username <span className="text-rose-400">*</span>
                    </label>
                    <div className="relative">
                      <UserIcon className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={userFormData.username}
                        onChange={(e) => setUserFormData({ ...userFormData, username: e.target.value })}
                        placeholder="Contoh: spv_budi"
                        className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Password Log In <span className="text-rose-400">*</span>
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={userFormData.password}
                        onChange={(e) => setUserFormData({ ...userFormData, password: e.target.value })}
                        placeholder="Password akun..."
                        className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-100 font-mono placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Nama Lengkap Karyawan / Supervisor <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={userFormData.fullName}
                    onChange={(e) => setUserFormData({ ...userFormData, fullName: e.target.value })}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Peran Sistem (Role)
                    </label>
                    <select
                      value={userFormData.role}
                      onChange={(e) => setUserFormData({ ...userFormData, role: e.target.value as UserRole })}
                      className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                    >
                      <option value="staf">Staf / Karyawan (Akses Klarifikasi)</option>
                      <option value="supervisi">Supervisi (Akses Evaluasi & Temuan)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Departemen
                    </label>
                    <select
                      value={userFormData.departemen}
                      onChange={(e) => setUserFormData({ ...userFormData, departemen: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {departemenList.map((d) => (
                        <option key={d.id} value={d.namaDepartemen}>
                          {d.namaDepartemen}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Jabatan
                    </label>
                    <input
                      type="text"
                      value={userFormData.jabatan}
                      onChange={(e) => setUserFormData({ ...userFormData, jabatan: e.target.value })}
                      placeholder="Contoh: Supervisor Logistik / Operator"
                      className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Email (Opsional)
                    </label>
                    <input
                      type="email"
                      value={userFormData.email}
                      onChange={(e) => setUserFormData({ ...userFormData, email: e.target.value })}
                      placeholder="nama@perusahaan.com"
                      className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsUserFormOpen(false)}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-md transition-all"
                  >
                    {editingUser ? 'Simpan Perubahan' : 'Tambah Pengguna'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* SUB-MODAL FOR DELETE USER CONFIRMATION */}
        {deletingUser && (
          <div className="fixed inset-0 z-60 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl p-6 space-y-4 text-slate-100">
              <div className="flex items-center gap-3 text-rose-400">
                <div className="p-3 bg-rose-500/20 border border-rose-500/30 rounded-full">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Konfirmasi Hapus Pengguna</h3>
                  <p className="text-xs text-slate-400">Tindakan ini tidak dapat dibatalkan</p>
                </div>
              </div>

              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 text-xs space-y-1">
                <p className="text-slate-300">
                  Apakah Anda yakin ingin menghapus pengguna <strong className="text-white">{deletingUser.fullName}</strong> (@{deletingUser.username})?
                </p>
                <p className="text-[11px] text-slate-400">
                  Peran: <span className="capitalize">{deletingUser.role}</span> • Dept: {deletingUser.departemen}
                </p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  onClick={() => setDeletingUser(null)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium"
                >
                  Batal
                </button>
                <button
                  onClick={handleConfirmDeleteUser}
                  className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl shadow-md transition-all"
                >
                  Hapus Pengguna
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SUB-MODAL FOR SHIFT FORM */}
        {isShiftFormOpen && (
          <div className="fixed inset-0 z-60 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-400" />
                  {editingShift ? 'Edit Shift Kerja' : 'Tambah Shift Kerja Baru'}
                </h3>
                <button
                  onClick={() => setIsShiftFormOpen(false)}
                  className="p-1 text-slate-400 hover:text-white rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveShift} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Nama Shift & Jam Kerja <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={shiftFormData.namaShift}
                    onChange={(e) => setShiftFormData({ ...shiftFormData, namaShift: e.target.value })}
                    placeholder="Contoh: Shift Malam (23.00 - 07.00)"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Kode Shift (Opsional)
                  </label>
                  <input
                    type="text"
                    value={shiftFormData.kodeShift}
                    onChange={(e) => setShiftFormData({ ...shiftFormData, kodeShift: e.target.value })}
                    placeholder="Contoh: S3 / S-Lembur"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                  />
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsShiftFormOpen(false)}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-md transition-all"
                  >
                    {editingShift ? 'Simpan Shift' : 'Tambah Shift'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* SUB-MODAL FOR DELETE SHIFT CONFIRMATION */}
        {deletingShift && (
          <div className="fixed inset-0 z-60 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl p-6 space-y-4 text-slate-100">
              <div className="flex items-center gap-3 text-rose-400">
                <div className="p-3 bg-rose-500/20 border border-rose-500/30 rounded-full">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Hapus Shift Kerja</h3>
                  <p className="text-xs text-slate-400">Tindakan ini menghapus opsi shift ini dari sistem</p>
                </div>
              </div>

              <p className="text-xs text-slate-300">
                Apakah Anda yakin ingin menghapus shift <strong className="text-white">{deletingShift.namaShift}</strong>?
              </p>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  onClick={() => setDeletingShift(null)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium"
                >
                  Batal
                </button>
                <button
                  onClick={handleConfirmDeleteShift}
                  className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl shadow-md transition-all"
                >
                  Hapus Shift
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SUB-MODAL FOR SUB-KATEGORI FORM */}
        {isSubKatFormOpen && (
          <div className="fixed inset-0 z-60 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Tags className="w-5 h-5 text-blue-400" />
                  {editingSubKat ? 'Edit Sub-Kategori' : 'Tambah Sub-Kategori Baru'}
                </h3>
                <button
                  onClick={() => setIsSubKatFormOpen(false)}
                  className="p-1 text-slate-400 hover:text-white rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveSubKat} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Kategori Utama
                  </label>
                  <select
                    value={subKatFormData.kategori}
                    onChange={(e) => setSubKatFormData({ ...subKatFormData, kategori: e.target.value as KategoriTemuan })}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                  >
                    <option value="kesalahan">⚠️ Kesalahan / Pelanggaran</option>
                    <option value="kebaikan">🌟 Kebaikan / Apresiasi</option>
                    <option value="kejadian">⚡ Kejadian / Insiden</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Nama Sub-Kategori <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={subKatFormData.namaSubKategori}
                    onChange={(e) => setSubKatFormData({ ...subKatFormData, namaSubKategori: e.target.value })}
                    placeholder="Contoh: Ketidaksesuaian Label Kemasan"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsSubKatFormOpen(false)}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-md transition-all"
                  >
                    {editingSubKat ? 'Simpan Sub-Kategori' : 'Tambah Sub-Kategori'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* SUB-MODAL FOR DELETE SUB-KATEGORI CONFIRMATION */}
        {deletingSubKat && (
          <div className="fixed inset-0 z-60 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl p-6 space-y-4 text-slate-100">
              <div className="flex items-center gap-3 text-rose-400">
                <div className="p-3 bg-rose-500/20 border border-rose-500/30 rounded-full">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Hapus Sub-Kategori</h3>
                  <p className="text-xs text-slate-400">Tindakan ini menghapus opsi sub-kategori ini</p>
                </div>
              </div>

              <p className="text-xs text-slate-300">
                Apakah Anda yakin ingin menghapus sub-kategori <strong className="text-white">{deletingSubKat.namaSubKategori}</strong>?
              </p>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  onClick={() => setDeletingSubKat(null)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium"
                >
                  Batal
                </button>
                <button
                  onClick={handleConfirmDeleteSubKat}
                  className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl shadow-md transition-all"
                >
                  Hapus Sub-Kategori
                </button>
              </div>
            </div>
          </div>
        )}
        {/* SUB-MODAL FOR DEPARTEMEN FORM */}
        {isDeptFormOpen && (
          <div className="fixed inset-0 z-60 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-blue-400" />
                  {editingDept ? 'Edit Departemen' : 'Tambah Departemen Baru'}
                </h3>
                <button
                  onClick={() => setIsDeptFormOpen(false)}
                  className="p-1 text-slate-400 hover:text-white rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveDept} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Nama Departemen / Divisi <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={deptFormData.namaDepartemen}
                    onChange={(e) => setDeptFormData({ ...deptFormData, namaDepartemen: e.target.value })}
                    placeholder="Contoh: Engineering & Facility"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Kode Singkatan (Opsional)
                  </label>
                  <input
                    type="text"
                    value={deptFormData.kodeDepartemen}
                    onChange={(e) => setDeptFormData({ ...deptFormData, kodeDepartemen: e.target.value })}
                    placeholder="Contoh: ENG / QA"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono uppercase"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Keterangan / Deskripsi Ringkas
                  </label>
                  <textarea
                    rows={2}
                    value={deptFormData.keterangan}
                    onChange={(e) => setDeptFormData({ ...deptFormData, keterangan: e.target.value })}
                    placeholder="Fungsi dan cakupan area departemen..."
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsDeptFormOpen(false)}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-md transition-all"
                  >
                    {editingDept ? 'Simpan Departemen' : 'Tambah Departemen'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* SUB-MODAL FOR DELETE DEPARTEMEN CONFIRMATION */}
        {deletingDept && (
          <div className="fixed inset-0 z-60 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl p-6 space-y-4 text-slate-100">
              <div className="flex items-center gap-3 text-rose-400">
                <div className="p-3 bg-rose-500/20 border border-rose-500/30 rounded-full">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Hapus Departemen</h3>
                  <p className="text-xs text-slate-400">Tindakan ini menghapus departemen dari sistem</p>
                </div>
              </div>

              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 text-xs space-y-1">
                <p className="text-slate-300">
                  Apakah Anda yakin ingin menghapus departemen <strong className="text-white">{deletingDept.namaDepartemen}</strong>?
                </p>
                {users.some((u) => u.departemen === deletingDept.namaDepartemen) && (
                  <p className="text-rose-400 font-semibold pt-1">
                    ⚠️ Perhatian: Terdapat anggota/pengguna yang saat ini terdaftar di departemen ini.
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  onClick={() => setDeletingDept(null)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium"
                >
                  Batal
                </button>
                <button
                  onClick={handleConfirmDeleteDept}
                  className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl shadow-md transition-all"
                >
                  Hapus Departemen
                </button>
              </div>
            </div>
          </div>
        )}
        {/* SUB-MODAL FOR LOKASI FORM */}
        {isLokasiFormOpen && (
          <div className="fixed inset-0 z-60 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-blue-400" />
                  {editingLokasi ? 'Edit Lokasi / Area' : 'Tambah Lokasi / Area Baru'}
                </h3>
                <button
                  onClick={() => setIsLokasiFormOpen(false)}
                  className="p-1 text-slate-400 hover:text-white rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveLokasi} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Nama Lokasi / Area Spesifik <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={lokasiFormData.namaLokasi}
                    onChange={(e) => setLokasiFormData({ ...lokasiFormData, namaLokasi: e.target.value })}
                    placeholder="Contoh: Lini Packing Utama - Lini 2"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Kode / ID Lokasi (Opsional)
                  </label>
                  <input
                    type="text"
                    value={lokasiFormData.kodeLokasi}
                    onChange={(e) => setLokasiFormData({ ...lokasiFormData, kodeLokasi: e.target.value })}
                    placeholder="Contoh: PCK-L2 / UTL-01"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono uppercase"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Keterangan / Deskripsi Area
                  </label>
                  <textarea
                    rows={2}
                    value={lokasiFormData.keterangan}
                    onChange={(e) => setLokasiFormData({ ...lokasiFormData, keterangan: e.target.value })}
                    placeholder="Penjelasan batasan area atau spesifikasi lokasi..."
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsLokasiFormOpen(false)}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-md transition-all"
                  >
                    {editingLokasi ? 'Simpan Lokasi' : 'Tambah Lokasi'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* SUB-MODAL FOR DELETE LOKASI CONFIRMATION */}
        {deletingLokasi && (
          <div className="fixed inset-0 z-60 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl p-6 space-y-4 text-slate-100">
              <div className="flex items-center gap-3 text-rose-400">
                <div className="p-3 bg-rose-500/20 border border-rose-500/30 rounded-full">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Hapus Lokasi / Area</h3>
                  <p className="text-xs text-slate-400">Tindakan ini menghapus lokasi dari master data</p>
                </div>
              </div>

              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 text-xs space-y-1">
                <p className="text-slate-300">
                  Apakah Anda yakin ingin menghapus lokasi <strong className="text-white">{deletingLokasi.namaLokasi}</strong>?
                </p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  onClick={() => setDeletingLokasi(null)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium"
                >
                  Batal
                </button>
                <button
                  onClick={handleConfirmDeleteLokasi}
                  className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl shadow-md transition-all"
                >
                  Hapus Lokasi
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
